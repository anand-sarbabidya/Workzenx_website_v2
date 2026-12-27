import fs from 'node:fs'
import path from 'node:path'
import {
  bodyText, db, dismissWelcome, goto, launch, sleep, startScenario, switchActor, writeJson, PASS2,
} from './harness.mjs'

const inventory = fs.readFileSync(path.join(PASS2, '..', 'workzenx-independent-functional-audit', 'APPLICATION_FUNCTIONAL_INVENTORY.csv'), 'utf8')
const declared = inventory.split('\n').slice(1).filter((line) => line.startsWith('RTE-')).map((line) => line.split(',')[2])

const NAMED = new Set([
  '/organization/people', '/hotel/properties', '/solution', '/company/overview', '/hotel/rate-plans',
  '/hotel/business-date', '/hotel/availability', '/hk/checklists', '/hotel/exceptions', '/hotel/property-policies',
  '/hk/configuration', '/hotel/group-policy', '/hotel/rates', '/attendance/policies', '/hotel/room-types',
  '/hotel/rooms', '/hotel/reservation-policies', '/hk/personnel', '/hotel/amenities', '/folio/charge-types',
  '/hotel/locations', '/hotel/readiness', '/hotel/accommodation',
])

const ACTOR_FOR = {
  '/m/tenants': 'System Super Admin',
  '/platform': 'System Super Admin',
  '/connect': 'Integration Admin / Developer',
  '/security': 'Security / Audit Admin',
  '/m/sessions': 'Security / Audit Admin',
  '/m/devices': 'Security / Audit Admin',
  '/m/auditEvents': 'Security / Audit Admin',
  '/clock': 'Employee',
  '/attendance/correct': 'Employee',
  '/hk/rooms': 'Housekeeping Staff',
  '/hk/inspect': 'Housekeeping Supervisor',
  '/fac/work': 'Facility Technician',
  '/fac/scan': 'Facility Technician',
  '/fac/triage': 'Facility Supervisor',
  '/fac/dispatch': 'Facility Supervisor',
  '/fac/verify': 'Facility Supervisor',
  '/fac/sla': 'Facility Supervisor',
  '/fac/workload': 'Facility Supervisor',
  '/corrections': 'HR / Workforce Admin',
  '/shifts': 'HR / Workforce Admin',
  '/m/attendancePolicies': 'HR / Workforce Admin',
  '/attendance/policies': 'HR / Workforce Admin',
  '/attendance/employees': 'Company Admin',
  '/site/': 'Property / Site Manager',
  '/team-attendance': 'Team Leader / Department Manager',
  '/verification': 'Team Leader / Department Manager',
  '/workload': 'Team Leader / Department Manager',
  '/meetings/new': 'Meeting Organizer',
  '/approvals': 'Approver / Verifier',
  '/hk/handover': 'Housekeeping Supervisor',
  '/hk/board': 'Housekeeping Supervisor',
  '/hk/workload': 'Housekeeping Supervisor',
}

function actorFor(route) {
  if (route.startsWith('/hotel') || route.startsWith('/hk/c') || route.startsWith('/folio') || route === '/solution' || route.startsWith('/organization') || route.startsWith('/company') || route.startsWith('/businesses') || route === '/readiness' || route === '/users/operational' || route === '/m/roles') return 'Company Admin'
  const hit = Object.entries(ACTOR_FOR).find(([prefix]) => route === prefix || route.startsWith(`${prefix}/`) || route.startsWith(prefix))
  return hit ? hit[1] : 'Company Admin'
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

function classify(text, requested, landed, pageError, headings) {
  if (pageError) return 'render-error'
  if (!text || text.length < 8) return 'empty'
  if (text.includes('403 Forbidden') || text.includes('Access denied')) return 'forbidden'
  if (text.includes('Page not found') || text.includes('Record type not found') || text.includes('This page is not available') || headings.some((item) => /not found/i.test(item))) return 'missing'
  if (landed !== requested && !requested.includes(':') && requested !== '/this-route-is-not-declared') return 'redirect'
  if (/Create the property first|No building or floor|Select a business|has no sites|An active property is required|Create a property|property is required/i.test(text)) return 'unavailable-configuration'
  return 'opened'
}

async function capture(page) {
  return page.evaluate(() => ({
    actor: document.querySelector('[aria-label="Actor"]')?.closest('.ant-select')?.textContent?.replace(/\s+/g, ' ').trim() || '',
    headings: [...document.querySelectorAll('h1,h2,h3,.ant-typography')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter((text) => text && text.length < 140).slice(0, 8),
    alerts: [...document.querySelectorAll('.ant-alert')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).slice(0, 4),
    buttons: [...new Set([...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))].slice(0, 40),
  }))
}

const rows = []
const controls = []
const harbor = await launch('route-harborline-recheck')
const pageErrors = []
harbor.page.on('pageerror', (error) => pageErrors.push(String(error)))
try {
  await startScenario(harbor.page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(harbor.page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(harbor.page)
  const store = await db(harbor.page)
  for (const declaredRoute of declared) {
    const concrete = resolve(declaredRoute, store)
    const actor = actorFor(declaredRoute)
    await goto(harbor.page, '/')
    const switched = await switchActor(harbor.page, actor)
    pageErrors.length = 0
    await goto(harbor.page, concrete)
    await sleep(250)
    const landed = await harbor.page.evaluate(() => location.pathname)
    const text = await bodyText(harbor.page)
    const view = await capture(harbor.page)
    const row = {
      declaredRoute,
      scenario: 'harborline',
      prerequisite: 'Harborline demo seed after reset. Configured Harbor fixture was not loaded.',
      namedPath: NAMED.has(declaredRoute),
      route: concrete,
      actor,
      actorShown: view.actor,
      actorSwitchMatched: switched && view.actor.includes(actor),
      landed,
      classification: classify(text, concrete, landed, pageErrors[0] || '', view.headings),
      pageError: pageErrors[0] || null,
      headings: view.headings,
      alerts: view.alerts,
      excerpt: text.slice(Math.max(0, text.indexOf(view.headings[0] || '')), Math.max(0, text.indexOf(view.headings[0] || '')) + 280) || text.slice(-280),
      buttons: view.buttons,
    }
    rows.push(row)
    for (const label of view.buttons) controls.push({ route: concrete, actor, label, scenario: 'harborline' })
    writeJson('route-coverage-recheck.json', { declaredCount: declared.length, partial: true, rows })
    console.log(row.classification, declaredRoute, landed, view.headings[0] || '', row.pageError || '')
  }
} finally {
  await harbor.browser.close()
}

writeJson('route-coverage-recheck.json', { declaredCount: declared.length, rows })
writeJson('control-inventory.json', { count: controls.length, distinctLabels: [...new Set(controls.map((row) => row.label))].length, controls })
console.log('recheck rows', rows.length)
