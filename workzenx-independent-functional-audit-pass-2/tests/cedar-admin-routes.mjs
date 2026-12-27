import fs from 'node:fs'
import { bodyText, db, dismissWelcome, goto, launch, sessionMeta, sleep, writeJson } from './harness.mjs'

const ADMIN_EMAIL = 'farhana.rahman@cedarline.example'
const SECRET = 'Cedarline-audit-credential'

const NAMED = [
  '/organization/people', '/hotel/properties', '/solution', '/company/overview', '/hotel/rate-plans',
  '/hotel/business-date', '/hotel/availability', '/hk/checklists', '/hotel/exceptions', '/hotel/property-policies',
  '/hk/configuration', '/hotel/group-policy', '/hotel/rates', '/attendance/policies', '/hotel/room-types',
  '/hotel/rooms', '/hotel/reservation-policies', '/hk/personnel', '/hotel/amenities', '/folio/charge-types',
  '/hotel/locations', '/hotel/readiness', '/hotel/accommodation',
  '/hotel/room-types/:id/capacity', '/hotel/rooms/:id', '/hotel/rate-plans/:id',
  '/businesses/:id', '/businesses/:id/builder', '/businesses/:id/setup', '/reservations', '/',
  '/m/roles', '/users/operational', '/company', '/clock', '/attendance',
]

function classify(text, requested, landed, pageError) {
  if (pageError) return 'render-error'
  if (!text || text.length < 8) return 'empty'
  if (text.includes('403 Forbidden') || text.includes('Access denied')) return 'forbidden'
  if (text.includes('Page not found') || text.includes('Record type not found')) return 'missing'
  if (landed !== requested && !requested.includes(':')) return 'redirect'
  if (/Create the property first|No building or floor|Select a business|has no sites|An active property is required|Attendance setup needs/i.test(text)) return 'unavailable-configuration'
  return 'opened'
}

async function signIn(page, email) {
  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/sign-in')
  const emailInput = await page.$('[aria-label="Sign-in email"]')
  const secretInput = await page.$('[aria-label="Sign-in credential"]')
  if (!emailInput || !secretInput) return false
  await emailInput.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await emailInput.type(email, { delay: 4 })
  await secretInput.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await secretInput.type(SECRET, { delay: 4 })
  await page.evaluate(() => {
    const button = [...document.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Sign in')
    button?.click()
  })
  await sleep(700)
  return true
}

const previous = JSON.parse(fs.readFileSync(new URL('../evidence/route-coverage.json', import.meta.url), 'utf8'))
const { browser, page } = await launch('clean-journey')
const pageErrors = []
page.on('pageerror', (error) => pageErrors.push(String(error)))
const rows = []
const findings = []
try {
  await goto(page, '/')
  await dismissWelcome(page)
  const signed = await signIn(page, ADMIN_EMAIL)
  const landing = await page.evaluate(() => location.pathname)
  const landingText = await bodyText(page)
  findings.push({
    id: 'F-06',
    classification: landing === '/onboarding/ready' ? 'Confirmed' : 'Not reproducible',
    detail: { returningFirstAdministratorLanding: landing, excerpt: landingText.slice(0, 220), session: await sessionMeta(page), signedIn: signed },
  })
  const store = await db(page)
  const business = store?.collections?.businesses?.find((row) => row.title === 'Cedarline Hotels')
  const roomType = store?.collections?.roomTypes?.find((row) => row.businessId === business?.id)
  const room = store?.collections?.rooms?.find((row) => row.businessId === business?.id)
  const plan = store?.collections?.ratePlans?.find((row) => row.businessId === business?.id)
  const resolve = (route) => route
    .replace('/businesses/:id/setup', `/businesses/${business?.id || 'missing'}/setup`)
    .replace('/businesses/:id/builder', `/businesses/${business?.id || 'missing'}/builder`)
    .replace('/businesses/:id', `/businesses/${business?.id || 'missing'}`)
    .replace('/hotel/room-types/:id/capacity', `/hotel/room-types/${roomType?.id || 'missing'}/capacity`)
    .replace('/hotel/rooms/:id', `/hotel/rooms/${room?.id || 'missing'}`)
    .replace('/hotel/rate-plans/:id', `/hotel/rate-plans/${plan?.id || 'missing'}`)
  for (const declaredRoute of NAMED) {
    const concrete = resolve(declaredRoute)
    pageErrors.length = 0
    await goto(page, concrete)
    await sleep(200)
    const landed = await page.evaluate(() => location.pathname)
    const text = await bodyText(page)
    const view = await page.evaluate(() => ({
      actor: document.body?.innerText?.includes('Farhana Rahman') ? 'Farhana Rahman' : '',
      headings: [...document.querySelectorAll('h1,h2,h3')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 6),
      alerts: [...document.querySelectorAll('.ant-alert')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).slice(0, 3),
      buttons: [...new Set([...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))].slice(0, 30),
      signOut: /sign out|log out/i.test(document.body?.innerText || ''),
    }))
    const row = {
      declaredRoute,
      scenario: 'clean-cedarline',
      prerequisite: 'Completed Cedarline customer-to-hotel journey. Signed in again as the first administrator. Harbor fixture was not used.',
      route: concrete,
      actor: 'First administrator Farhana Rahman',
      actorShown: view.actor,
      landed,
      classification: classify(text, concrete, landed, pageErrors[0] || ''),
      pageError: pageErrors[0] || null,
      headings: view.headings,
      alerts: view.alerts,
      excerpt: text.slice(0, 360),
      buttons: view.buttons,
      identifiers: { businessId: business?.id ?? null, roomTypeId: roomType?.id ?? null, roomId: room?.id ?? null, ratePlanId: plan?.id ?? null },
    }
    rows.push(row)
    console.log(row.classification, declaredRoute, landed, view.headings[0] || '')
  }
  await goto(page, '/')
  const home = await bodyText(page)
  findings.push({ id: 'F-08-admin', classification: /sign out|log out/i.test(home) ? 'Already corrected' : 'Confirmed', detail: { signOutVisible: /sign out|log out/i.test(home), actor: 'first administrator' } })
} finally {
  await browser.close()
}

const harborRows = previous.rows.filter((row) => row.scenario === 'harborline')
writeJson('route-coverage.json', { declaredCount: previous.declaredCount, rows: harborRows.concat(rows), cedarAdministratorVisit: true })
writeJson('cedar-admin-routes.json', { rows, findings })
console.log('cedar admin rows', rows.length)
