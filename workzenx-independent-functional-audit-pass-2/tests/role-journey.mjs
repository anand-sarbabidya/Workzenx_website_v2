import {
  bodyText, chooseAria, clickText, confirm, db, dismissWelcome, fillLabel, goto, launch, sleep, startScenario, switchActor, writeJson,
} from './harness.mjs'

const SECRET = 'Role-audit-credential'
const results = []
function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString() })
  writeJson('role-journey.json', { timezone: 'Asia/Dhaka', results })
  console.log(status, id, JSON.stringify(detail).slice(0, 240))
}

const { browser, page } = await launch('role-journey')
try {
  await startScenario(page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(page)
  await switchActor(page, 'Company Admin')
  await goto(page, '/m/roles')
  await page.evaluate(() => {
    const input = document.querySelector('[aria-label="Role name"]')
    if (input) {
      input.focus()
      input.select()
    }
  })
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyA')
  await page.keyboard.up('Control')
  await page.keyboard.type('Audit reservation clerk', { delay: 6 })
  await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.ant-checkbox-wrapper')]
    for (const box of boxes) {
      const text = box.textContent || ''
      const want = text.includes('reservations.manage')
      const checked = box.classList.contains('ant-checkbox-wrapper-checked')
      if (want !== checked && (want || text.includes('attendance.clock.execute'))) box.click()
    }
  })
  await clickText(page, 'Save role')
  await sleep(200)
  await confirm(page, 'Save')
  await sleep(400)
  let store = await db(page)
  const role = store.collections.roles.find((row) => row.title === 'Audit reservation clerk')
  record('ROLE-SAVE', role ? 'Pass' : 'Fail', { role: role && { id: role.id, permissions: role.permissions, businessId: role.businessId } })

  await goto(page, '/users/operational')
  await fillLabel(page, 'Display name', 'Audit Clerk')
  const email = await page.$('[aria-label="User email"]')
  if (email) {
    await email.click({ clickCount: 3 })
    await page.keyboard.press('Backspace')
    await email.type('audit.clerk@harborline.example', { delay: 4 })
  }
  await chooseAria(page, 'Linked employee', 'HL-016')
  await clickText(page, 'Create user')
  await sleep(400)
  await chooseAria(page, 'Intended role', 'Audit reservation clerk')
  store = await db(page)
  const user = store.collections.users.find((row) => row.email === 'audit.clerk@harborline.example')
  if (user) {
    await page.evaluate((userId) => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('Audit Clerk') || (el.textContent || '').includes(userId))
      const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Send invitation')
      button?.click()
    }, user.id)
    await sleep(400)
  }
  store = await db(page)
  const invited = store.collections.users.find((row) => row.email === 'audit.clerk@harborline.example')
  const token = invited?.inviteToken
  if (token) {
    await goto(page, `/invite/${token}`)
    await fillLabel(page, 'Display name', 'Audit Clerk')
    await page.type('[aria-label="Demo credential"]', SECRET, { delay: 4 })
    await page.type('[aria-label="Confirm demo credential"]', SECRET, { delay: 4 })
    await clickText(page, 'Accept invitation')
    await sleep(400)
  }
  await switchActor(page, 'Company Admin')
  await goto(page, '/users/operational')
  await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('Audit Clerk'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Assign role')
    button?.click()
  })
  await sleep(200)
  await confirm(page, 'Confirm')
  await sleep(400)
  store = await db(page)
  const assigned = store.collections.users.find((row) => row.email === 'audit.clerk@harborline.example')
  const removalControls = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => (el.textContent || '').trim()).filter((label) => /remove|revoke grant|unassign/i.test(label)))
  record('ROLE-X06', assigned?.grantEffective === true && Array.isArray(assigned.roles) && assigned.roles.includes(role?.id) ? 'Pass' : 'Fail', {
    user: assigned && { id: assigned.id, status: assigned.status, grantEffective: assigned.grantEffective, roles: assigned.roles, intendedRoleId: assigned.intendedRoleId },
    roleId: role?.id ?? null,
    invitationAccepted: assigned?.status === 'ACTIVE',
    credentialFieldPresent: Boolean(assigned && Object.prototype.hasOwnProperty.call(assigned, 'credential')),
    credentialValueRecorded: false,
    tokenRecorded: false,
  })

  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', 'audit.clerk@harborline.example', { delay: 4 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
  await clickText(page, 'Sign in')
  await sleep(600)
  const landing = await page.evaluate(() => location.pathname)
  await goto(page, '/reservations')
  const reservations = await bodyText(page)
  await goto(page, '/clock')
  const clock = await bodyText(page)
  record('ROLE-ACCESS', landing === '/reservations' && !reservations.includes('403') ? 'Pass' : 'Fail', {
    landing,
    reservationsForbidden: reservations.includes('403') || reservations.includes('Access denied'),
    clockForbidden: clock.includes('403') || clock.includes('Access denied') || clock.includes('Clock actions'),
    harborCopy: reservations.includes('Harbor'),
  })

  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/')
  await switchActor(page, 'Company Admin')
  await goto(page, '/users/operational')
  const beforeRemoval = (await db(page)).collections.users.find((row) => row.email === 'audit.clerk@harborline.example')
  record('J', removalControls.length ? 'Requires additional evidence' : 'Fail', {
    removalControls,
    grantStillEffective: beforeRemoval?.grantEffective === true,
    note: removalControls.length ? 'A removal control was visible and still needs an outcome check.' : 'Operational users page offers Assign role, Suspend, and Restore. No control removes an effective custom-role grant.',
  })
} catch (error) {
  record('ROLE-RUN', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
