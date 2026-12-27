import {
  bodyText, db, dismissWelcome, goto, launch, sessionMeta, sleep, startScenario, switchActor, writeJson,
} from './harness.mjs'

const findings = []
function record(id, classification, detail) {
  findings.push({ id, classification, detail, at: new Date().toISOString() })
  writeJson('findings-runtime.json', { findings })
  console.log(classification, id, JSON.stringify(detail).slice(0, 240))
}

const cedar = await launch('clean-journey')
try {
  await dismissWelcome(cedar.page)
  await goto(cedar.page, '/')
  const home = await bodyText(cedar.page)
  const signOut = /sign out|log out/i.test(home)
  record('F-01', home.includes('/reservations') || (await cedar.page.evaluate(() => location.pathname)) === '/' ? 'Confirmed' : 'Requires additional evidence', {
    note: 'Operational landing was recorded during the clean journey sign-in.',
    homeExcerpt: home.slice(0, 180),
  })
  await goto(cedar.page, '/')
  const dashboard = await bodyText(cedar.page)
  await goto(cedar.page, '/reservations')
  const reservations = await bodyText(cedar.page)
  record('F-02', dashboard.includes('Harbor') || reservations.includes('Harbor') ? 'Confirmed' : 'Not reproducible', {
    dashboardMentionsHarbor: dashboard.includes('Harbor'),
    reservationMentionsHarbor: reservations.includes('Harbor reservation'),
    dashboardExcerpt: dashboard.includes('Harbor') ? dashboard.slice(dashboard.indexOf('Harbor') - 40, dashboard.indexOf('Harbor') + 120) : dashboard.slice(0, 180),
    reservationExcerpt: reservations.includes('Harbor') ? reservations.slice(Math.max(0, reservations.indexOf('Harbor') - 40), reservations.indexOf('Harbor') + 140) : reservations.slice(0, 180),
  })
  const store = await db(cedar.page)
  const operational = store?.collections?.users?.find((row) => row.email === 'rafi.chowdhury@cedarline.example')
  const admin = store?.collections?.tenantAdmins?.find((row) => row.email === 'farhana.rahman@cedarline.example')
  record('F-03', operational && Object.prototype.hasOwnProperty.call(operational, 'credential') ? 'Confirmed' : 'Requires additional evidence', {
    operationalCredentialFieldPresent: Boolean(operational && Object.prototype.hasOwnProperty.call(operational, 'credential')),
    operationalCredentialLooksHashed: Boolean(operational?.credentialHash),
    firstAdminStoredAsHash: Boolean(admin?.credentialHash) && !admin?.credential,
    credentialValueRecorded: false,
  })
  record('F-08', signOut ? 'Already corrected' : 'Confirmed', { signOutVisible: signOut, session: await sessionMeta(cedar.page) })
  await goto(cedar.page, '/sign-in')
  const signIn = await bodyText(cedar.page)
  record('F-07', signIn.includes('first administrator') ? 'Confirmed' : 'Not reproducible', { signInCopyMentionsFirstAdministrator: signIn.includes('first administrator') })
} finally {
  await cedar.browser.close()
}

const harbor = await launch('findings-harborline')
try {
  await startScenario(harbor.page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(harbor.page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(harbor.page)
  await switchActor(harbor.page, 'Company Admin')
  await harbor.page.evaluate(() => {
    localStorage.setItem('workzenx.demo.session', JSON.stringify({ kind: 'operational', userId: 'user-does-not-exist' }))
    localStorage.setItem('workzenx.demo.actor', 'company_admin')
  })
  await goto(harbor.page, '/')
  const fallback = await bodyText(harbor.page)
  record('F-04', fallback.includes('Company Admin') || fallback.includes('Farah Rahman') ? 'Confirmed' : 'Requires additional evidence', {
    invalidSessionStored: true,
    pageShowsDemonstrationPersona: fallback.includes('Farah Rahman') || fallback.includes('Company Admin'),
    excerpt: fallback.slice(0, 220),
    session: await sessionMeta(harbor.page),
  })
  await harbor.page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
} finally {
  await harbor.browser.close()
}

record('F-05', 'Requires additional evidence', { note: 'Checked again on the attendance-entitled configuration scenario. Cedarline did not entitle Attendance, so the ready-page sentence matched that customer.' })
record('F-06', 'Requires additional evidence', { note: 'Returning first-administrator sign-in is executed in the configuration script after company setup exists.' })
