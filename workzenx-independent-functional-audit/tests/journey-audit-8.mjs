import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit-8.json'
const BASE = 'http://127.0.0.1:4317'
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const out = { startedAt: new Date().toISOString(), journeys: [], viewports: [], notes: [] }
const save = () => fs.writeFileSync(OUT, JSON.stringify(out, null, 2))
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox'], userDataDir: '/tmp/workzenx-audit-8' })
const page = await browser.newPage()
page.setDefaultTimeout(20000)
await page.setViewport({ width: 1440, height: 900 })
const text = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
const rec = (id, title, status, evidence) => { out.journeys.push({ id, title, status, evidence }); save(); console.log(status, id) }

async function boot(actor) {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await page.evaluate((id) => {
    localStorage.clear(); sessionStorage.clear(); localStorage.setItem('workzenx.ui.welcome', 'seen')
    if (id) localStorage.setItem('workzenx.demo.actor', id)
  }, actor || null)
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await sleep(600)
}
async function open(path) { await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' }); await sleep(700) }
async function clickText(label) {
  return page.evaluate((wanted) => {
    const node = [...document.querySelectorAll('button, a')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click(); return true
  }, label)
}
async function formItem(label) {
  return page.evaluateHandle((wanted) => [...document.querySelectorAll('.ant-form-item')].find((item) => (item.querySelector('label')?.textContent || '').includes(wanted)) || null, label)
}
async function typeIn(label, value) {
  const item = await formItem(label)
  const input = await item.asElement()?.$('textarea, input:not([type="hidden"])')
  if (!input) return false
  await input.click({ clickCount: 3 })
  await input.type(String(value), { delay: 8 })
  return true
}
async function choose(label, typed) {
  const item = await formItem(label)
  const el = item.asElement()
  const clickable = await el?.$('.ant-select-selector, .ant-select, input')
  if (!clickable) return { opened: false, options: [] }
  await clickable.click()
  await sleep(400)
  if (typed) await page.keyboard.type(typed, { delay: 20 })
  await sleep(300)
  const options = await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option-content, .ant-select-tree-title')].filter((node) => node.getClientRects().length).map((node) => node.textContent.trim()))
  await page.keyboard.press('Enter')
  await sleep(200)
  const shown = await page.evaluate((wanted) => {
    const item = [...document.querySelectorAll('.ant-form-item')].find((node) => (node.querySelector('label')?.textContent || '').includes(wanted))
    return item?.innerText.replace(/\s+/g, ' ').slice(0, 120) || ''
  }, label)
  return { opened: true, options: options.slice(0, 12), shown }
}

try {
  await boot('employee')
  await open('/m/serviceRequests/new')
  const category = await choose('Category', 'HVAC')
  await typeIn('Issue', 'Audit lobby air handler noise')
  await typeIn('Details', 'The lobby unit is rattling during the evening shift.')
  const location = await choose('Location', 'Lobby')
  await clickText('Create')
  await sleep(800)
  const request = (await db()).collections.serviceRequests.find((row) => String(row.title).includes('Audit lobby'))
  rec('WF-FAC-REQUEST', 'Employee creates a service request', request ? 'Pass' : 'Fail', {
    category, location, request: request && { ref: request.ref, status: request.status, locationId: request.locationId },
    errors: await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error')].map((el) => el.textContent.trim())),
    page: (await text()).slice(-180),
  })

  await boot('facility_technician')
  await open('/fac/work/wo-2')
  const before = await text()
  await typeIn('Hold reason', 'Waiting for a replacement filter')
  await clickText('Save progress')
  await sleep(300)
  await clickText('Hold')
  await sleep(450)
  const held = (await db()).collections.workOrders.find((row) => row.id === 'wo-2')
  await open('/fac/work/wo-2')
  await clickText('Resume')
  await sleep(400)
  const resumed = (await db()).collections.workOrders.find((row) => row.id === 'wo-2')
  await open('/fac/work/wo-2')
  await page.evaluate(() => { for (const box of document.querySelectorAll('input[type="checkbox"]')) if (!box.checked) box.click() })
  await typeIn('Resolution', 'Cleaned the filter and restored cooling.')
  await clickText('Save progress')
  await sleep(300)
  await clickText('Submit complete')
  await sleep(600)
  const submitted = (await db()).collections.workOrders.find((row) => row.id === 'wo-2')
  rec('WF-FAC-EXECUTE', 'Tanvir holds, resumes, and submits WO-5522', held.status === 'ON_HOLD' && submitted.status === 'PENDING_VERIFICATION' ? 'Pass' : 'Fail', {
    before: before.slice(-140), held: held.status, resumed: resumed.status, submitted: submitted.status, page: (await text()).slice(-160),
  })
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
  await open('/fac/verify/wo-2')
  const verifyPage = await text()
  await clickText('Save verification')
  await sleep(600)
  const closed = (await db()).collections.workOrders.find((row) => row.id === 'wo-2')
  const source = (await db()).collections.serviceRequests.find((row) => row.id === 'sr-2')
  rec('WF-FAC-CLOSE', 'Supervisor passes WO-5522 and the source request updates', closed.status === 'CLOSED' ? 'Pass' : 'Fail', {
    verifyPage: verifyPage.slice(-180), closed: closed.status, request: source.status, page: (await text()).slice(-160),
  })

  await boot('facility_supervisor')
  await open('/fac/verify/wo-4')
  await clickText('Save verification')
  await sleep(600)
  const seededClose = (await db()).collections.workOrders.find((row) => row.id === 'wo-4')
  rec('WF-FAC-VERIFY-SEEDED', 'Supervisor verifies seeded WO-5510', seededClose.status === 'CLOSED' ? 'Pass' : 'Fail', { status: seededClose.status, page: (await text()).slice(-140) })

  await boot('meeting_organizer')
  await open('/meetings/new')
  const titleTyped = await typeIn('Meeting title', 'Audit board booking')
  const startItem = await formItem('Start')
  const startInput = await startItem.asElement()?.$('.ant-picker input')
  if (startInput) { await startInput.click(); await startInput.type('2027-01-12 10:00'); await page.keyboard.press('Enter') }
  const endItem = await formItem('End')
  const endInput = await endItem.asElement()?.$('.ant-picker input')
  if (endInput) { await endInput.click(); await endInput.type('2027-01-12 11:00'); await page.keyboard.press('Enter') }
  const room = await choose('Meeting room', 'Boardroom')
  const values = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item')].slice(0, 7).map((item) => ({ label: item.querySelector('label')?.childNodes[0]?.textContent?.trim(), value: item.querySelector('input')?.value || '' })))
  await clickText('Create meeting')
  await sleep(800)
  const meeting = (await db()).collections.meetings.find((row) => String(row.title).includes('Audit board booking'))
  rec('WF-MEET-CREATE-ROOM', 'Meeting saves with the Boardroom', meeting?.locationId ? 'Pass' : 'Fail', {
    titleTyped, room, values, errors: await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error')].map((el) => el.textContent.trim())),
    meeting: meeting && { ref: meeting.ref, locationId: meeting.locationId, startsAt: meeting.startsAt }, page: (await text()).slice(-160),
  })

  await open('/meetings/mt-1')
  const detail = await text()
  const minutes = await page.$('textarea')
  if (minutes) { await minutes.click(); await minutes.type('Audit minutes for the morning huddle.', { delay: 5 }) }
  await clickText('Save minutes')
  await sleep(400)
  const actionTitle = await page.$('input[placeholder="Action item title"]')
  if (actionTitle) await actionTitle.type('Send revised rate note')
  const assignee = await page.evaluateHandle(() => [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Assignee')) || null)
  const assigneeEl = assignee.asElement()
  if (assigneeEl) {
    await assigneeEl.click()
    await sleep(300)
    await page.keyboard.type('Rafiul')
    await page.keyboard.press('Enter')
  }
  const due = await page.$$('.ant-picker input')
  if (due.length) { await due[due.length - 1].click(); await due[due.length - 1].type('2027-01-15 17:00'); await page.keyboard.press('Enter') }
  await clickText('Add action item')
  await sleep(500)
  await open('/meetings/mt-1')
  const converted = await page.evaluate(() => {
    const button = [...document.querySelectorAll('button')].find((el) => (el.textContent || '').includes('Convert to Task'))
    if (!button) return false
    button.click(); return true
  })
  await sleep(600)
  const saved = (await db()).collections.meetings.find((row) => row.id === 'mt-1')
  const task = (await db()).collections.tasks.find((row) => String(row.title).includes('Send revised rate note'))
  rec('WF-MEET-TASK', 'Organizer saves minutes and converts an action item on MTG-301', task ? 'Pass' : 'Fail', {
    detail: detail.slice(-150), converted, minutes: saved?.minutes, actions: saved?.actionItems, task: task && { ref: task.ref, status: task.status, assignees: task.assigneeEmployeeIds }, page: (await text()).slice(-160),
  })
  if (task) {
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'employee'))
    await open(`/m/tasks/${task.id}`)
    const seen = (await text()).includes(String(task.ref))
    await clickText('Start')
    await sleep(250)
    await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].find((el) => el.textContent.trim() === 'OK')?.click())
    await sleep(400)
    const started = (await db()).collections.tasks.find((row) => row.id === task.id)
    rec('WF-TASK-START', 'Rafiul opens and starts the converted task', seen && ['IN_PROGRESS', 'OPEN'].includes(started.status) && started.status === 'IN_PROGRESS' ? 'Pass' : 'Fail', { seen, status: started.status, page: (await text()).slice(-140) })
  }

  if (meeting?.locationId) {
    await open('/meetings/new')
    await typeIn('Meeting title', 'Audit board conflict')
    const s2 = await (await formItem('Start')).asElement()?.$('.ant-picker input')
    const e2 = await (await formItem('End')).asElement()?.$('.ant-picker input')
    if (s2) { await s2.click(); await s2.type('2027-01-12 10:30'); await page.keyboard.press('Enter') }
    if (e2) { await e2.click(); await e2.type('2027-01-12 11:15'); await page.keyboard.press('Enter') }
    await choose('Meeting room', 'Boardroom')
    const live = await text()
    const beforeCount = (await db()).collections.meetings.length
    await clickText('Create meeting')
    await sleep(500)
    const afterCount = (await db()).collections.meetings.length
    rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', afterCount === beforeCount ? 'Pass' : 'Fail', { beforeCount, afterCount, live: live.slice(-180) })
  } else {
    rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', 'Not tested', 'Boardroom meeting was not created in this run.')
  }

  await boot('company_admin')
  const toolsButton = await page.evaluateHandle(() => [...document.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Demo tools') || null)
  await toolsButton.asElement()?.click()
  await sleep(300)
  const menu = await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item, [role="menuitem"]')].map((el) => el.textContent.trim()))
  await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item, [role="menuitem"]')].find((el) => el.textContent.includes('Start clean'))?.click())
  await sleep(300)
  const confirms = await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].map((el) => el.textContent.trim()))
  await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].find((el) => el.textContent.includes('Start clean'))?.click())
  await sleep(900)
  let data = await db()
  rec('WF-CLEAN-START', 'Clean onboarding starts with zero tenants', data?.scenario === 'clean' && data.collections.tenants.length === 0 ? 'Pass' : 'Fail', { menu, confirms, scenario: data?.scenario, tenants: data?.collections.tenants.length, catalog: data?.collections.catalogModules.length })

  if (data?.scenario === 'clean') {
    for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
      await open('/m/catalogModules')
      await page.evaluate((wanted) => [...document.querySelectorAll('tr')].find((row) => row.textContent.includes(wanted))?.querySelector('button')?.click(), ref)
      await sleep(300)
      await clickText('Publish')
      await sleep(250)
      await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].find((el) => el.textContent.trim() === 'Publish')?.click())
      await sleep(400)
    }
    const published = (await db()).collections.catalogModules.filter((row) => row.status === 'PUBLISHED').map((row) => row.ref)
    rec('WF-CATALOG-PUBLISH', 'Required clean modules are published', ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057'].every((ref) => published.includes(ref)) ? 'Pass' : 'Fail', { published })
    await open('/m/tenants/register')
    await typeIn('Customer name', 'Northline Audit Hotels')
    await typeIn('Primary contact', 'Amina Audit')
    await typeIn('First administrator email', 'amina.audit@northline.example')
    await clickText('Continue')
    await sleep(500)
    const modules = await page.$('[aria-label="Published modules"]')
    await modules?.click()
    await sleep(300)
    for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
      await page.keyboard.type(ref)
      await sleep(150)
      await page.keyboard.press('Enter')
      await sleep(100)
    }
    await page.keyboard.press('Escape')
    const entitle = await text()
    await clickText('Continue')
    await sleep(300)
    await clickText('Register customer')
    await sleep(800)
    data = await db()
    const created = data.collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
    const invitation = created ? data.collections.invitations.find((row) => row.tenantId === created.id) : null
    rec('WF-REGISTER', 'Clean registration creates a tenant and invitation', created && invitation?.status === 'INVITED' ? 'Pass' : 'Fail', { entitle: entitle.slice(-200), tenant: created && { ref: created.ref, status: created.status }, invitation: invitation && invitation.status, page: (await text()).slice(-180) })
    if (invitation?.token) {
      await open(`/invite/${invitation.token}`)
      await typeIn('Display name', 'Amina Audit')
      await page.type('[aria-label="Demo credential"]', 'AuditPass1')
      await page.type('[aria-label="Confirm demo credential"]', 'AuditPass1')
      await clickText('Accept invitation')
      await sleep(700)
      const admin = (await db()).collections.tenantAdmins.find((row) => row.tenantId === created.id)
      rec('WF-INVITE-ACCEPT', 'First administrator accepts the invitation', admin?.status === 'ACTIVE' ? 'Pass' : 'Fail', { admin: admin?.status, page: (await text()).slice(-140) })
      await open('/sign-in')
      await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
      await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
      await clickText('Sign in')
      await sleep(700)
      rec('WF-SIGNIN', 'First administrator signs in', page.url().includes('sign-in') ? 'Fail' : 'Pass', { url: page.url(), page: (await text()).slice(-160) })
      rec('WF-SIGNOUT-FIRST-ADMIN', 'Signed-in first administrator can sign out', /sign out|log out/i.test(await text()) ? 'Pass' : 'Fail', (await text()).slice(-160))
      await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'system_super_admin'))
      await open(`/m/tenants/${created.id}`)
      await clickText('Activate tenant')
      await sleep(250)
      await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].find((el) => el.textContent.trim() === 'Activate tenant')?.click())
      await sleep(500)
      rec('WF-TENANT-ACTIVATE', 'Platform admin activates the new tenant', (await db()).collections.tenants.find((row) => row.id === created.id).status === 'ACTIVE' ? 'Pass' : 'Fail', { status: (await db()).collections.tenants.find((row) => row.id === created.id).status, page: (await text()).slice(-140) })
    }
  }

  for (const width of [1440, 1280, 768, 390]) {
    await page.setViewport({ width, height: 844 })
    await boot('employee')
    await open('/schedule')
    const metrics = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, leave: document.body.innerText.includes('Request leave') }))
    out.viewports.push({ actor: 'employee', path: '/schedule', width, ...metrics, overflow: metrics.scroll > metrics.client + 2 })
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'company_admin'))
    await open('/m/employees')
    const table = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
    out.viewports.push({ actor: 'company_admin', path: '/m/employees', width, ...table, overflow: table.scroll > table.client + 2 })
  }
  save()
} catch (error) {
  out.fatal = String(error.stack || error)
  console.error(error)
} finally {
  out.finishedAt = new Date().toISOString()
  save()
  await browser.close()
}
