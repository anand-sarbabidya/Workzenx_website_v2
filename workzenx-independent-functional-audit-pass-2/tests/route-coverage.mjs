import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  bodyText, db, dismissWelcome, goto, launch, sleep, startScenario, switchActor, writeJson, PASS2,
} from './harness.mjs'

const inventory = fs.readFileSync(path.join(PASS2, '..', 'workzenx-independent-functional-audit', 'APPLICATION_FUNCTIONAL_INVENTORY.csv'), 'utf8')
const declared = inventory.split('\n').slice(1).filter((line) => line.startsWith('RTE-')).map((line) => line.split(',')[2])

const NAMED = [
  '/organization/people', '/hotel/properties', '/solution', '/company/overview', '/hotel/rate-plans',
  '/hotel/business-date', '/hotel/availability', '/hk/checklists', '/hotel/exceptions', '/hotel/property-policies',
  '/hk/configuration', '/hotel/group-policy', '/hotel/rates', '/attendance/policies', '/hotel/room-types',
  '/hotel/rooms', '/hotel/reservation-policies', '/hk/personnel', '/hotel/amenities', '/folio/charge-types',
  '/hotel/locations', '/hotel/readiness', '/hotel/accommodation',
]

const ACTOR_FOR = {
  '/m/tenants': 'System Super Admin',
  '/platform': 'System Super Admin',
  '/connect': 'Integration Admin / Developer',
  '/security': 'Security / Audit Admin',
  '/m/sessions': 'Security / Audit Admin',
  '/m/devices': 'Security / Audit Admin',
  '/clock': 'Employee',
  '/attendance/correct': 'Employee',
  '/hk/rooms': 'Housekeeping Staff',
  '/hk/inspect': 'Housekeeping Supervisor',
  '/fac/work': 'Facility Technician',
  '/fac/triage': 'Facility Supervisor',
  '/fac/dispatch': 'Facility Supervisor',
  '/corrections': 'HR / Workforce Admin',
  '/shifts': 'HR / Workforce Admin',
}

function actorFor(route) {
  const hit = Object.entries(ACTOR_FOR).find(([prefix]) => route === prefix || route.startsWith(prefix))
  return hit ? hit[1] : 'Company Admin'
}

function classify(text, requested, landed) {
  if (text.includes('403 Forbidden') || text.includes('Access denied') || text.includes('You cannot')) return 'forbidden'
  if (text.includes('Page not found') || text.includes('Record type not found') || text.includes('This page is not available')) return 'missing'
  if (landed !== requested && !requested.includes(':')) return 'redirect'
  if (/Create the property first|No building or floor|Select a business|has no sites|not Active|unavailable/i.test(text)) return 'unavailable-configuration'
  return 'opened'
}

function resolve(route, store) {
  const first = (collection) => store?.collections?.[collection]?.[0]?.id
  return route
    .replace('/invite/:token', '/invite/audit-missing-token')
    .replace('/businesses/:id/setup', `/businesses/${first('businesses') || 'missing'}/setup`)
    .replace('/businesses/:id/builder', `/businesses/${first('businesses') || 'missing'}/builder`)
    .replace('/businesses/:id', `/businesses/${first('businesses') || 'missing'}`)
    .replace('/hotel/room-types/:id/capacity', `/hotel/room-types/${first('roomTypes') || 'missing'}/capacity`)
    .replace('/hotel/rooms/:id', `/hotel/rooms/${first('rooms') || 'missing'}`)
    .replace('/hotel/rate-plans/:id', `/hotel/rate-plans/${first('ratePlans') || 'missing'}`)
    .replace('/corrections/:id', `/corrections/${first('attendanceCorrections') || 'missing'}`)
    .replace('/hk/rooms/:id', `/hk/rooms/${first('housekeepingAssignments') || 'missing'}`)
    .replace('/hk/inspect/:id', `/hk/inspect/${first('housekeepingAssignments') || 'missing'}`)
    .replace('/fac/work/:id', `/fac/work/${first('workOrders') || 'missing'}`)
    .replace('/fac/triage/:id', `/fac/triage/${first('serviceRequests') || 'missing'}`)
    .replace('/fac/dispatch/:id', `/fac/dispatch/${first('workOrders') || 'missing'}`)
    .replace('/fac/verify/:id', `/fac/verify/${first('workOrders') || 'missing'}`)
    .replace('/meetings/:id', `/meetings/${first('meetings') || 'missing'}`)
    .replace('/approvals/:id', `/approvals/${first('approvals') || 'missing'}`)
    .replace('/connect/apps/:id/edit', `/connect/apps/${first('integrations') || 'missing'}/edit`)
    .replace('/connect/apps/:id', `/connect/apps/${first('integrations') || 'missing'}`)
    .replace('/connect/webhooks/:id/edit', `/connect/webhooks/${first('webhooks') || 'missing'}/edit`)
    .replace('/connect/webhooks/:id', `/connect/webhooks/${first('webhooks') || 'missing'}`)
    .replace('/m/:moduleKey/new', '/m/employees/new')
    .replace('/m/:moduleKey/:id/edit', `/m/employees/${first('employees') || 'missing'}/edit`)
    .replace('/m/:moduleKey/:id', `/m/employees/${first('employees') || 'missing'}`)
    .replace('/m/:moduleKey', '/m/employees')
    .replace('*', '/this-route-is-not-declared')
}

async function visit(page, route, actor) {
  await switchActor(page, actor)
  await goto(page, route)
  const landed = await page.evaluate(() => location.pathname)
  const text = await bodyText(page)
  const buttons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))
  return {
    route,
    actor,
    landed,
    classification: classify(text, route, landed),
    excerpt: text.slice(0, 220),
    buttons: [...new Set(buttons)].slice(0, 40),
  }
}

const rows = []
const controls = []
const harbor = await launch('route-harborline')
try {
  await startScenario(harbor.page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(harbor.page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(harbor.page)
  const store = await db(harbor.page)
  for (const declaredRoute of declared) {
    const concrete = resolve(declaredRoute, store)
    const actor = declaredRoute.startsWith('/hotel') || declaredRoute.startsWith('/hk/c') || declaredRoute.startsWith('/folio') || declaredRoute === '/solution' || declaredRoute.startsWith('/organization') || declaredRoute.startsWith('/company') || declaredRoute.startsWith('/attendance/policies')
      ? 'Company Admin'
      : actorFor(declaredRoute)
    const result = await visit(harbor.page, concrete, actor)
    rows.push({ declaredRoute, scenario: 'harborline', prerequisite: 'Harborline demo seed', ...result })
    for (const label of result.buttons) controls.push({ route: concrete, actor, label, scenario: 'harborline' })
    writeJson('route-coverage.json', { declaredCount: declared.length, partial: true, rows })
    console.log(result.classification, declaredRoute, result.landed)
  }
} finally {
  await harbor.browser.close()
}

const cedar = await launch('clean-journey')
try {
  await dismissWelcome(cedar.page)
  const store = await db(cedar.page)
  const session = await cedar.page.evaluate(() => localStorage.getItem('workzenx.demo.session') ? 'present' : 'absent')
  for (const route of NAMED) {
    const concrete = resolve(route, store)
    await goto(cedar.page, concrete)
    const landed = await cedar.page.evaluate(() => location.pathname)
    const text = await bodyText(cedar.page)
    const actor = text.includes('Farhana Rahman') || text.includes('Cedarline') ? 'First administrator session' : 'Stored Cedarline session or fallback actor'
    rows.push({
      declaredRoute: route,
      scenario: 'clean-cedarline',
      prerequisite: 'Completed Cedarline customer journey',
      route: concrete,
      actor,
      landed,
      classification: classify(text, concrete, landed),
      excerpt: text.slice(0, 240),
      session,
      buttons: await cedar.page.evaluate(() => [...new Set([...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))].slice(0, 30)),
    })
    console.log('cedar', route, landed, text.slice(0, 80))
  }
  for (const declaredRoute of ['/hotel/room-types/:id/capacity', '/hotel/rooms/:id', '/hotel/rate-plans/:id', '/businesses/:id', '/businesses/:id/builder', '/businesses/:id/setup']) {
    const concrete = resolve(declaredRoute, store)
    await goto(cedar.page, concrete)
    const landed = await cedar.page.evaluate(() => location.pathname)
    const text = await bodyText(cedar.page)
    rows.push({
      declaredRoute,
      scenario: 'clean-cedarline',
      prerequisite: 'Completed Cedarline customer journey',
      route: concrete,
      actor: 'First administrator session',
      landed,
      classification: classify(text, concrete, landed),
      excerpt: text.slice(0, 240),
    })
  }
} finally {
  await cedar.browser.close()
}

writeJson('route-coverage.json', { declaredCount: declared.length, rows })
writeJson('control-inventory.json', { count: controls.length, controls })
console.log('routes recorded', rows.length, 'declared', declared.length)
