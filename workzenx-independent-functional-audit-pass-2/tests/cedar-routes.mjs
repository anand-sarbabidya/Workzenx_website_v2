import fs from 'node:fs'
import { bodyText, db, dismissWelcome, goto, launch, writeJson } from './harness.mjs'

const NAMED = [
  '/organization/people', '/hotel/properties', '/solution', '/company/overview', '/hotel/rate-plans',
  '/hotel/business-date', '/hotel/availability', '/hk/checklists', '/hotel/exceptions', '/hotel/property-policies',
  '/hk/configuration', '/hotel/group-policy', '/hotel/rates', '/attendance/policies', '/hotel/room-types',
  '/hotel/rooms', '/hotel/reservation-policies', '/hk/personnel', '/hotel/amenities', '/folio/charge-types',
  '/hotel/locations', '/hotel/readiness', '/hotel/accommodation',
  '/hotel/room-types/:id/capacity', '/hotel/rooms/:id', '/hotel/rate-plans/:id',
  '/businesses/:id', '/businesses/:id/builder', '/businesses/:id/setup', '/reservations', '/',
]

function classify(text, requested, landed) {
  if (text.includes('403 Forbidden') || text.includes('Access denied') || text.includes('You cannot')) return 'forbidden'
  if (text.includes('Page not found') || text.includes('Record type not found')) return 'missing'
  if (landed !== requested && !requested.includes(':')) return 'redirect'
  if (/Create the property first|No building or floor|Select a business|has no sites|unavailable/i.test(text)) return 'unavailable-configuration'
  return 'opened'
}

const previous = JSON.parse(fs.readFileSync(new URL('../evidence/route-coverage.json', import.meta.url), 'utf8'))
const { browser, page } = await launch('clean-journey')
const rows = []
try {
  await goto(page, '/')
  await dismissWelcome(page)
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
    await goto(page, concrete)
    const landed = await page.evaluate(() => location.pathname)
    const text = await bodyText(page)
    const buttons = await page.evaluate(() => [...new Set([...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))])
    rows.push({
      declaredRoute,
      scenario: 'clean-cedarline',
      prerequisite: 'Completed Cedarline customer-to-hotel journey. Harbor fixture was not used.',
      route: concrete,
      actor: text.includes('Cedarline') ? 'Signed-in Cedarline operational or administrator session' : 'Cedarline profile',
      landed,
      classification: classify(text, concrete, landed),
      excerpt: text.slice(0, 260),
      buttons,
      identifiers: { businessId: business?.id ?? null, roomTypeId: roomType?.id ?? null, roomId: room?.id ?? null, ratePlanId: plan?.id ?? null },
    })
    console.log(rows.at(-1).classification, declaredRoute, landed)
  }
} finally {
  await browser.close()
}
writeJson('route-coverage.json', { declaredCount: previous.declaredCount, rows: previous.rows.filter((row) => row.scenario === 'harborline').concat(rows) })
