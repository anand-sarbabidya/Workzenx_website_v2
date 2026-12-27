import {
  bodyText, chooseAria, clickText, confirm, db, fillLabel, goto, launch, sleep, switchActor, writeJson,
} from './harness.mjs'

const SECRET = 'Role-audit-credential'
const { browser, page } = await launch('role-journey')
const out = {}
try {
  await goto(page, '/')
  await switchActor(page, 'Company Admin')
  await goto(page, '/users/operational')
  const rolePicked = await chooseAria(page, 'Intended role', 'Audit reservation clerk')
  const sent = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('Audit Clerk'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Send invitation')
    button?.click()
    return Boolean(button)
  })
  await sleep(500)
  let store = await db(page)
  let user = store.collections.users.find((row) => row.email === 'audit.clerk@harborline.example')
  out.afterSend = { rolePicked, sent, status: user?.status ?? null, intendedRoleId: user?.intendedRoleId ?? null, messages: await page.evaluate(() => [...document.querySelectorAll('.ant-message-notice, .ant-alert')].map((el) => el.textContent.trim()).slice(0, 4)) }
  if (user?.inviteToken) {
    await goto(page, `/invite/${user.inviteToken}`)
    await fillLabel(page, 'Display name', 'Audit Clerk')
    if (await page.$('[aria-label="Demo credential"]')) {
      await page.type('[aria-label="Demo credential"]', SECRET, { delay: 4 })
      await page.type('[aria-label="Confirm demo credential"]', SECRET, { delay: 4 })
      await clickText(page, 'Accept invitation')
      await sleep(500)
    }
  }
  await goto(page, '/')
  await switchActor(page, 'Company Admin')
  await goto(page, '/users/operational')
  await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('Audit Clerk'))
    ;[...(card?.querySelectorAll('button') || [])].find((el) => (el.textContent || '').trim() === 'Assign role')?.click()
  })
  await sleep(200)
  await confirm(page, 'Confirm')
  await sleep(400)
  store = await db(page)
  user = store.collections.users.find((row) => row.email === 'audit.clerk@harborline.example')
  const role = store.collections.roles.find((row) => row.title === 'Audit reservation clerk')
  out.assigned = user && { id: user.id, status: user.status, grantEffective: user.grantEffective, roles: user.roles, intendedRoleId: user.intendedRoleId }
  out.roleId = role?.id ?? null
  out.removalControls = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => (el.textContent || '').trim()).filter((label) => /remove|unassign|revoke grant/i.test(label)))
  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', 'audit.clerk@harborline.example', { delay: 4 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
  await clickText(page, 'Sign in')
  await sleep(600)
  out.landing = await page.evaluate(() => location.pathname)
  await goto(page, '/reservations')
  const reservations = await bodyText(page)
  out.reservationsForbidden = reservations.includes('403 Forbidden') || reservations.includes('Access denied')
  out.reservationExcerpt = reservations.includes('Harbor') ? reservations.slice(Math.max(0, reservations.indexOf('Harbor') - 30), reservations.indexOf('Harbor') + 80) : reservations.slice(0, 120)
  await goto(page, '/clock')
  const clock = await bodyText(page)
  out.clockForbidden = clock.includes('403') || clock.includes('Access denied') || clock.includes('Clock actions are available')
  out.credentialValueRecorded = false
  out.tokenRecorded = false
} finally {
  await browser.close()
}
writeJson('role-retry.json', out)
console.log(JSON.stringify(out))
