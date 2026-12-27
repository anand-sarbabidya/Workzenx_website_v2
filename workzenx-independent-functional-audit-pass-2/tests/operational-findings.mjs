import { bodyText, db, goto, launch, sessionMeta, sleep, writeJson } from './harness.mjs'

const SECRET = 'Cedarline-audit-credential'

async function signIn(page, email) {
  await goto(page, '/')
  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/sign-in')
  const emailInput = await page.$('[aria-label="Sign-in email"]')
  const secretInput = await page.$('[aria-label="Sign-in credential"]')
  await emailInput.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await emailInput.type(email, { delay: 4 })
  await secretInput.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await secretInput.type(SECRET, { delay: 4 })
  await page.evaluate(() => [...document.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Sign in')?.click())
  await sleep(700)
}

const { browser, page } = await launch('clean-journey')
const out = {}
try {
  await signIn(page, 'rafi.chowdhury@cedarline.example')
  out.operationalLanding = await page.evaluate(() => location.pathname)
  out.session = await sessionMeta(page)
  await goto(page, '/')
  const dashboard = await bodyText(page)
  await goto(page, '/reservations')
  const reservations = await bodyText(page)
  const store = await db(page)
  const user = store.collections.users.find((row) => row.email === 'rafi.chowdhury@cedarline.example')
  out.F01 = {
    classification: out.operationalLanding === '/reservations' ? 'Confirmed' : 'Not reproducible',
    landing: out.operationalLanding,
    source: 'src/pages/OnboardingPages.tsx navigates an effective operational grant to /reservations',
  }
  out.F02 = {
    classification: dashboard.includes('Harbor') || reservations.includes('Harbor') ? 'Confirmed' : 'Not reproducible',
    dashboardHarbor: dashboard.includes('Harbor'),
    reservationHarbor: reservations.includes('Harbor'),
    dashboardExcerpt: dashboard.includes('Harbor') ? dashboard.slice(Math.max(0, dashboard.indexOf('Harbor') - 50), dashboard.indexOf('Harbor') + 140) : dashboard.slice(0, 180),
    reservationExcerpt: reservations.includes('Harbor') ? reservations.slice(Math.max(0, reservations.indexOf('Harbor') - 40), reservations.indexOf('Harbor') + 160) : reservations.slice(0, 180),
    customer: 'Cedarline Hospitality',
    property: store.collections.properties.find((row) => row.businessId === 'bus-sy0q5hz98y')?.title ?? null,
  }
  out.F03 = {
    classification: user && Object.prototype.hasOwnProperty.call(user, 'credential') ? 'Confirmed' : 'Requires additional evidence',
    credentialFieldPresent: Boolean(user && Object.prototype.hasOwnProperty.call(user, 'credential')),
    credentialValueRecorded: false,
    source: 'src/store/invitations.ts stores user.credential and compares it directly at sign-in',
  }
  out.signOutVisible = /sign out|log out/i.test(dashboard)
  out.scopeMeaning = 'Harbor Court reservations is source copy on the operational actor, recorded here only as presence of Harbor wording.'
} finally {
  await browser.close()
}
writeJson('operational-findings.json', out)
console.log(JSON.stringify({ landing: out.operationalLanding, F01: out.F01.classification, F02: out.F02.classification, harborDash: out.F02.dashboardHarbor, harborRes: out.F02.reservationHarbor, F03: out.F03.classification, signOut: out.signOutVisible }))
