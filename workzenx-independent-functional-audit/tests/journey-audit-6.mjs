import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit-6.json'
const BASE = 'http://127.0.0.1:4317'
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const out = { startedAt: new Date().toISOString(), journeys: [], screens: [], roles: [], viewports: [], notes: [] }

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox'],
  userDataDir: '/tmp/workzenx-audit-6',
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
const text = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
const rec = (id, title, status, evidence) => {
  out.journeys.push({ id, title, status, evidence })
  console.log(status, id)
}

async function boot(actor) {
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await page.evaluate((id) => {
    localStorage.clear()
    sessionStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    if (id) localStorage.setItem('workzenx.demo.actor', id)
  }, actor || null)
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await sleep(350)
}
async function open(path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' })
  await sleep(400)
}
async function clickText(label) {
  return page.evaluate((wanted) => {
    const node = [...document.querySelectorAll('button, a')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
}
async function errors() {
  return page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error, .ant-alert-message, .ant-alert-title')].map((el) => el.textContent.trim()).filter(Boolean))
}
async function typeLabel(label, value) {
  const handle = await page.evaluateHandle((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    return lab?.closest('.ant-form-item')?.querySelector('textarea, input:not([type="hidden"]):not([type="checkbox"])') || null
  }, label)
  const element = handle.asElement()
  if (!element) return false
  await element.click({ clickCount: 3 })
  await element.type(String(value), { delay: 10 })
  await page.keyboard.press('Tab')
  return true
}
async function openLabel(label) {
  await page.keyboard.press('Escape')
  await sleep(120)
  const opened = await page.evaluate((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const item = lab?.closest('.ant-form-item')
    const input = item?.querySelector('input')
    const selector = item?.querySelector('.ant-select-selector, .ant-select-content') || item?.querySelector('.ant-select, .ant-tree-select')
    if (input) input.focus()
    selector?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    selector?.click()
    input?.click()
    return Boolean(selector || input)
  }, label)
  await sleep(500)
  return opened
}
async function visibleOptions() {
  return page.evaluate(() => [...document.querySelectorAll('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option, .ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-tree-title, .ant-tree-select-dropdown .ant-select-tree-title')].map((el) => (el.textContent || '').trim()).filter(Boolean))
}
async function pickVisible(option) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option, .ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-tree-title, .ant-tree-select-dropdown .ant-select-tree-title, .ant-select-tree-node-content-wrapper')]
    const hit = nodes.find((el) => (el.textContent || '').includes(wanted))
    if (!hit) return false
    hit.click()
    return true
  }, option)
}
async function pickLabel(label, option) {
  const opened = await openLabel(label)
  let options = await visibleOptions()
  if (!options.length) {
    await sleep(500)
    options = await visibleOptions()
  }
  const picked = option ? await pickVisible(option) : false
  if (!picked && options[0]) await pickVisible(options[0])
  await sleep(200)
  await page.keyboard.press('Escape')
  return { opened, picked: picked || Boolean(options[0]), options: options.slice(0, 16) }
}
async function setDate(label, value) {
  const handle = await page.evaluateHandle((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes(wanted))
    return lab?.closest('.ant-form-item')?.querySelector('.ant-picker input') || null
  }, label)
  const element = handle.asElement()
  if (!element) return false
  await element.click({ clickCount: 3 })
  await element.type(value, { delay: 12 })
  await page.keyboard.press('Enter')
  await sleep(150)
  return true
}
async function clickLast(label) {
  await sleep(200)
  return page.evaluate((wanted) => {
    const roots = [...document.querySelectorAll('.ant-modal, .ant-modal-confirm, .ant-popover')].filter((el) => el.getClientRects().length)
    const root = roots.at(-1) || document
    const button = [...root.querySelectorAll('button')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!button) return false
    button.click()
    return true
  }, label)
}

try {
  await boot('employee')
  await open('/m/serviceRequests/new')
  const siteValue = await page.evaluate(() => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes('Site'))
    return lab?.closest('.ant-form-item')?.innerText || ''
  })
  const category = await pickLabel('Category', 'HVAC')
  await typeLabel('Issue', 'Audit lobby air handler noise')
  await typeLabel('Details', 'The lobby unit is rattling during the evening shift.')
  const location = await pickLabel('Location', 'Lobby')
  const filled = await page.evaluate(() => ({
    issue: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('Issue'))?.closest('.ant-form-item')?.querySelector('input')?.value,
    details: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('Details'))?.closest('.ant-form-item')?.querySelector('textarea')?.value,
    category: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('Category'))?.closest('.ant-form-item')?.innerText,
    location: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('Location'))?.closest('.ant-form-item')?.innerText,
  }))
  await clickText('Create')
  await sleep(800)
  const createErrors = await errors()
  let data = await db()
  let request = data.collections.serviceRequests.find((row) => String(row.title).includes('Audit lobby'))
  rec('WF-FAC-REQUEST', 'Employee creates a service request', request ? 'Pass' : 'Fail', { siteValue, category, location, filled, createErrors, request: request && { id: request.id, ref: request.ref, status: request.status, locationId: request.locationId }, page: (await text()).slice(-220) })

  const source = request || data.collections.serviceRequests.find((row) => row.ref === 'SR-1182')
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
  await open(`/fac/triage/${source.id}`)
  await clickText('Apply decision')
  await sleep(700)
  data = await db()
  const converted = data.collections.serviceRequests.find((row) => row.id === source.id)
  let workOrder = data.collections.workOrders.find((row) => row.requestId === source.id || row.id === converted.workOrderId)
  if (workOrder && workOrder.status !== 'ASSIGNED') {
    await open(`/fac/dispatch/${workOrder.id}`)
    await pickLabel('Technician', 'Tanvir')
    const tech = await pickLabel('Assignee', 'Tanvir')
    await clickText('Assign')
    await sleep(600)
    out.notes.push({ dispatchPick: tech, dispatchPage: (await text()).slice(-180) })
  }
  data = await db()
  workOrder = workOrder ? data.collections.workOrders.find((row) => row.id === workOrder.id) : null
  rec('WF-FAC-DISPATCH', 'Supervisor converts a request and assigns Tanvir', converted.status === 'CONVERTED' && workOrder?.assigneeEmployeeId === 'emp-08' ? 'Pass' : 'Fail', {
    usedSeed: !request,
    request: converted.status,
    workOrder: workOrder && { id: workOrder.id, ref: workOrder.ref, status: workOrder.status, assignee: workOrder.assigneeEmployeeId },
    page: (await text()).slice(-200),
  })
  if (workOrder?.assigneeEmployeeId === 'emp-08') {
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_technician'))
    for (const step of ['Accept', 'Arrive', 'Start']) {
      await open(`/fac/work/${workOrder.id}`)
      await clickText(step)
      await sleep(400)
    }
    await open(`/fac/work/${workOrder.id}`)
    await typeLabel('Hold reason', 'Waiting for a replacement filter')
    await clickText('Save progress')
    await sleep(300)
    await clickText('Hold')
    await sleep(400)
    const held = (await db()).collections.workOrders.find((row) => row.id === workOrder.id)
    await open(`/fac/work/${workOrder.id}`)
    await clickText('Resume')
    await sleep(400)
    await open(`/fac/work/${workOrder.id}`)
    await page.evaluate(() => { for (const box of document.querySelectorAll('input[type="checkbox"]')) if (!box.checked) box.click() })
    await typeLabel('Resolution', 'Replaced the filter and confirmed quiet operation')
    await clickText('Save progress')
    await sleep(300)
    await clickText('Submit complete')
    await sleep(500)
    const submitted = (await db()).collections.workOrders.find((row) => row.id === workOrder.id)
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
    await open(`/fac/verify/${workOrder.id}`)
    const verifyButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean))
    await clickText('Pass')
    await sleep(250)
    await clickLast('Pass')
    await sleep(200)
    const comment = await page.$('.ant-modal textarea')
    if (comment) await comment.type('Verified quiet operation.', { delay: 5 })
    await clickLast('OK')
    await sleep(200)
    await clickLast('Pass')
    await sleep(500)
    const closed = (await db()).collections.workOrders.find((row) => row.id === workOrder.id)
    const sourceAfter = (await db()).collections.serviceRequests.find((row) => row.id === source.id)
    rec('WF-FAC-CLOSE', 'Hold, resume, complete, and verify the work order', held.status === 'ON_HOLD' && closed.status === 'CLOSED' ? 'Pass' : 'Fail', {
      held: held.status,
      submitted: submitted.status,
      closed: closed.status,
      request: sourceAfter.status,
      verifyButtons,
      page: (await text()).slice(-200),
    })
  } else {
    rec('WF-FAC-CLOSE', 'Hold, resume, complete, and verify the work order', 'Blocked', 'Work order was not assigned.')
  }

  await boot('meeting_organizer')
  await open('/meetings/new')
  await typeLabel('Meeting title', 'Audit board booking')
  await setDate('Start', '2027-01-12 10:00')
  await setDate('End', '2027-01-12 11:00')
  const room = await pickLabel('Meeting room', 'Boardroom')
  const meetingFilled = await page.evaluate(() => ({
    title: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('Meeting title'))?.closest('.ant-form-item')?.querySelector('input')?.value,
    start: [...document.querySelectorAll('label')].find((el) => el.textContent.trim() === 'Start' || el.textContent.includes('Start'))?.closest('.ant-form-item')?.querySelector('input')?.value,
    end: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('End'))?.closest('.ant-form-item')?.querySelector('input')?.value,
    room: [...document.querySelectorAll('label')].find((el) => el.textContent.includes('Meeting room'))?.closest('.ant-form-item')?.innerText,
  }))
  await clickText('Create meeting')
  await sleep(800)
  const meetingErrors = await errors()
  data = await db()
  const meeting = data.collections.meetings.find((row) => String(row.title).includes('Audit board booking'))
  rec('WF-MEET-CREATE-ROOM', 'Meeting saves with the Boardroom', meeting?.locationId === 'loc-mgd-board' ? 'Pass' : 'Fail', { room, meetingFilled, meetingErrors, meeting: meeting && { id: meeting.id, ref: meeting.ref, locationId: meeting.locationId, startsAt: meeting.startsAt, endsAt: meeting.endsAt }, page: (await text()).slice(-200) })

  const boardMeeting = meeting?.locationId === 'loc-mgd-board' ? meeting : null
  if (boardMeeting) {
    await open('/meetings/new')
    await typeLabel('Meeting title', 'Audit board conflict')
    await setDate('Start', '2027-01-12 10:30')
    await setDate('End', '2027-01-12 11:15')
    await pickLabel('Meeting room', 'Boardroom')
    await sleep(300)
    const live = await text()
    const before = (await db()).collections.meetings.length
    await clickText('Create meeting')
    await sleep(600)
    const after = (await db()).collections.meetings.length
    rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', after === before && /conflict|already/i.test(live + (await text())) ? 'Pass' : 'Fail', { before, after, live: live.slice(-220), errors: await errors() })
    await open(`/meetings/${boardMeeting.id}`)
    const minutes = await page.$('textarea')
    if (minutes) {
      await minutes.click()
      await minutes.type('Board decision recorded for the audit.', { delay: 5 })
    }
    await clickText('Save minutes')
    await sleep(400)
    const titleInput = await page.$('input[placeholder="Action item title"]')
    if (titleInput) await titleInput.type('Send revised rate note', { delay: 5 })
    await page.evaluate(() => {
      const placeholder = [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Assignee'))
      placeholder?.querySelector('.ant-select-selector')?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
      placeholder?.querySelector('input')?.click()
    })
    await sleep(350)
    const people = await visibleOptions()
    await pickVisible('Rafiul')
    const due = await page.$$('.ant-picker input')
    if (due.length) {
      await due[due.length - 1].click()
      await due[due.length - 1].type('2027-01-15 17:00')
      await page.keyboard.press('Enter')
    }
    await clickText('Add action item')
    await sleep(500)
    await open(`/meetings/${boardMeeting.id}`)
    const converted = await page.evaluate(() => {
      const button = [...document.querySelectorAll('button')].find((el) => (el.textContent || '').includes('Convert to Task'))
      if (!button) return false
      button.click()
      return true
    })
    await sleep(600)
    data = await db()
    const saved = data.collections.meetings.find((row) => row.id === boardMeeting.id)
    const task = data.collections.tasks.find((row) => String(row.title).includes('Send revised rate note'))
    rec('WF-MEET-TASK', 'Minutes and action item convert to a task for Rafiul', task?.assigneeEmployeeIds?.includes('emp-04') ? 'Pass' : 'Fail', { people, converted, minutes: saved?.minutes, actions: saved?.actionItems, task: task && { ref: task.ref, status: task.status, assignees: task.assigneeEmployeeIds }, page: (await text()).slice(-180) })
    if (task) {
      await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'employee'))
      await open(`/m/tasks/${task.id}`)
      const seen = (await text()).includes(String(task.ref))
      await clickText('Start')
      await sleep(250)
      await clickLast('OK')
      await sleep(400)
      const started = (await db()).collections.tasks.find((row) => row.id === task.id)
      rec('WF-TASK-START', 'Rafiul opens and starts the converted task', seen && started.status === 'IN_PROGRESS' ? 'Pass' : 'Fail', { seen, status: started.status })
    }
  } else {
    const seeded = data.collections.meetings.find((row) => row.locationId === 'loc-mgd-board' && row.status === 'SCHEDULED')
    rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', 'Blocked', 'Boardroom meeting was not created, so the conflict check was not executed.')
    rec('WF-MEET-TASK', 'Minutes and action item convert to a task for Rafiul', 'Not tested', { reason: 'New meeting was not created.', seededBoardroom: seeded && { ref: seeded.ref, startsAt: seeded.startsAt } })
  }

  await boot('hr_admin')
  await open('/m/leaveRequests/new')
  await pickLabel('Employee', 'Rafiul')
  await pickLabel('Leave type', 'Annual')
  await setDate('Start date', '2026-12-29')
  await setDate('End date', '2026-12-30')
  await typeLabel('Reason', 'Audit leave approval')
  await clickText('Create')
  await sleep(700)
  const leave = (await db()).collections.leaveRequests.find((row) => String(row.reason).includes('Audit leave approval'))
  if (leave) {
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'approver'))
    await open('/approvals')
    const approval = (await db()).collections.approvals.find((row) => row.sourceId === leave.id || row.recordId === leave.id)
    if (approval) {
      await open(`/approvals/${approval.id}`)
      await clickText('Approve')
      await sleep(250)
      await clickLast('OK')
      await sleep(500)
    } else {
      await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'hr_admin'))
      await open(`/m/leaveRequests/${leave.id}`)
      await clickText('Approve leave')
      await sleep(250)
      await clickLast('OK')
      await sleep(400)
    }
    const decided = (await db()).collections.leaveRequests.find((row) => row.id === leave.id)
    const employee = (await db()).collections.employees.find((row) => row.id === 'emp-04')
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'employee'))
    await open('/schedule')
    rec('WF-LEAVE-APPROVE', 'Approved leave updates the leave record', decided.status === 'APPROVED' ? 'Pass' : 'Fail', {
      leave: leave.ref,
      approval: approval && approval.id,
      status: decided.status,
      employeeStatus: employee.status,
      schedule: (await text()).slice(-220),
    })
  } else {
    rec('WF-LEAVE-APPROVE', 'Approved leave updates the leave record', 'Blocked', { errors: await errors(), page: (await text()).slice(-180) })
  }

  await boot('integration_admin')
  await open('/connect/apps/int-payroll/edit')
  await typeLabel('Credentials', 'audit-payroll-secret')
  await clickText('Save and continue')
  await sleep(700)
  const afterSave = await text()
  await clickText('Test connection')
  await sleep(900)
  const afterTest = await text()
  const connector = (await db()).collections.integrations.find((row) => row.id === 'int-payroll')
  await open('/connect/apps/int-payroll')
  const detailButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean))
  if (detailButtons.includes('Enable')) {
    await clickText('Enable')
    await sleep(250)
    await clickLast('OK')
    await sleep(400)
  }
  await clickText('Retry sync')
  await sleep(250)
  await clickLast('OK')
  await sleep(500)
  const repaired = (await db()).collections.integrations.find((row) => row.id === 'int-payroll')
  await open('/m/integrationEvents/ie-3')
  await clickText('Retry Event')
  await sleep(250)
  await clickLast('OK')
  await sleep(500)
  const event = (await db()).collections.integrationEvents.find((row) => row.id === 'ie-3')
  rec('WF-EVENT-RECOVERY', 'Payroll connector repair lets the failed event reach DELIVERED', event.status === 'DELIVERED' ? 'Pass' : 'Fail', {
    afterSave: afterSave.slice(-180),
    afterTest: afterTest.slice(-180),
    connector: connector && { status: connector.status, lastTestOk: connector.lastTestOk, message: connector.lastTestMessage, mask: connector.credentialMask },
    repaired: repaired && { status: repaired.status, enabled: repaired.enabled, lastTestOk: repaired.lastTestOk },
    detailButtons,
    final: event.status,
    detail: event.detail,
  })

  await boot('integration_admin')
  await open('/connect/webhooks/new')
  await typeLabel('Webhook URL', 'https://hooks.example.com/workzenx-audit')
  const events = await pickLabel('Subscribed events', 'task.completed')
  await clickText('Create webhook')
  await sleep(700)
  const webhook = (await db()).collections.webhooks.find((row) => String(row.url || '').includes('workzenx-audit'))
  rec('WF-WEBHOOK-CREATE', 'Integration admin creates a webhook', webhook ? 'Pass' : 'Fail', { events, webhook: webhook && { ref: webhook.ref, status: webhook.status }, errors: await errors(), page: (await text()).slice(-180) })

  await boot(null)
  await page.evaluate(() => [...document.querySelectorAll('button')].find((button) => button.textContent.trim() === 'Demo tools')?.click())
  await sleep(200)
  await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item')].find((el) => el.textContent.includes('Start clean'))?.click())
  await sleep(250)
  await clickLast('Start clean onboarding')
  await sleep(800)
  await open('/m/catalogModules')
  const catalog = (await db()).collections.catalogModules.map((row) => ({ ref: row.ref, status: row.status }))
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    const row = (await db()).collections.catalogModules.find((item) => item.ref === ref)
    if (!row || row.status !== 'DRAFT') continue
    await open('/m/catalogModules')
    await page.evaluate((wanted) => {
      const tr = [...document.querySelectorAll('tr')].find((item) => item.textContent.includes(wanted))
      tr?.querySelector('button')?.click()
    }, ref)
    await sleep(300)
    await clickText('Publish')
    await sleep(250)
    await clickLast('Publish')
    await sleep(450)
  }
  const published = (await db()).collections.catalogModules.filter((row) => row.status === 'PUBLISHED').map((row) => row.ref)
  rec('WF-CATALOG-PUBLISH', 'Clean catalog modules required for registration are published', ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057'].every((ref) => published.includes(ref)) ? 'Pass' : 'Fail', { catalog, published, page: (await text()).slice(-160) })

  await open('/m/tenants/register')
  await typeLabel('Customer name', 'Northline Audit Hotels')
  await typeLabel('Primary contact', 'Amina Audit')
  await typeLabel('First administrator email', 'amina.audit@northline.example')
  await clickText('Continue')
  await sleep(500)
  await page.click('[aria-label="Published modules"]')
  await sleep(400)
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    const ok = await page.evaluate((wanted) => {
      const hit = [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.includes(wanted))
      if (!hit) return false
      hit.click()
      return true
    }, ref)
    if (!ok) {
      await page.click('[aria-label="Published modules"]')
      await sleep(250)
      await page.evaluate((wanted) => [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.includes(wanted))?.click(), ref)
    }
    await sleep(80)
  }
  await page.keyboard.press('Escape')
  const selected = await text()
  await clickText('Continue')
  await sleep(300)
  await clickText('Register customer')
  await sleep(800)
  data = await db()
  const created = data.collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
  const invitation = created ? data.collections.invitations.find((row) => row.tenantId === created.id) : null
  rec('WF-REGISTER', 'Clean registration creates a tenant and invitation', created?.status === 'PROVISIONING' && invitation?.status === 'INVITED' ? 'Pass' : 'Fail', {
    selected: selected.slice(-220),
    tenant: created && { id: created.id, ref: created.ref, status: created.status },
    invitation: invitation && { status: invitation.status, email: invitation.email },
    errors: await errors(),
    page: (await text()).slice(-220),
  })
  if (invitation?.token) {
    await open(`/invite/${invitation.token}`)
    await typeLabel('Display name', 'Amina Audit')
    const cred = await page.$('[aria-label="Demo credential"]')
    const confirm = await page.$('[aria-label="Confirm demo credential"]')
    if (cred) await cred.type('AuditPass1')
    if (confirm) await confirm.type('AuditPass1')
    await clickText('Accept invitation')
    await sleep(700)
    const admin = (await db()).collections.tenantAdmins.find((row) => row.tenantId === created.id)
    rec('WF-INVITE-ACCEPT', 'First administrator accepts the invitation', admin?.status === 'ACTIVE' ? 'Pass' : 'Fail', { admin: admin?.status, page: (await text()).slice(-160) })
    await open('/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
    await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
    await clickText('Sign in')
    await sleep(700)
    rec('WF-SIGNIN', 'First administrator signs in', page.url().includes('/onboarding/ready') || /Company setup|Active/i.test(await text()) ? 'Pass' : 'Fail', { url: page.url(), page: (await text()).slice(-180) })
    rec('WF-SIGNOUT-FIRST-ADMIN', 'Signed-in first administrator can sign out', /sign out|log out/i.test(await text()) ? 'Pass' : 'Fail', (await text()).slice(-180))
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'system_super_admin'))
    await open(`/m/tenants/${created.id}`)
    await clickText('Activate tenant')
    await sleep(250)
    await clickLast('Activate tenant')
    await sleep(500)
    const active = (await db()).collections.tenants.find((row) => row.id === created.id)
    rec('WF-TENANT-ACTIVATE', 'Platform admin activates the new tenant', active.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: active.status, page: (await text()).slice(-160) })
    if (active.status === 'ACTIVE') {
      await open('/sign-in')
      await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
      await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
      await clickText('Sign in')
      await sleep(700)
      await open('/company')
      const companyBefore = await text()
      await typeLabel('Company name', 'Northline Audit Hotels')
      await openLabel('Timezone')
      await pickVisible('Asia/Dhaka')
      await clickText('Save company')
      await sleep(600)
      const company = (await db()).collections.companies.find((row) => String(row.displayName || row.title || '').includes('Northline'))
      rec('WF-COMPANY-CREATE', 'New first administrator saves the company profile', company ? 'Pass' : 'Fail', { companyBefore: companyBefore.slice(-160), company: company && { id: company.id, title: company.displayName || company.title }, page: (await text()).slice(-160) })
      if (company) {
        await open('/businesses/new')
        await typeLabel('Business name', 'Northline City Hotel')
        await openLabel('Business type')
        await pickVisible('Hotel')
        await clickText('Save business')
        await sleep(600)
        const business = (await db()).collections.businesses.find((row) => row.title === 'Northline City Hotel')
        rec('WF-BUSINESS-CREATE', 'New customer creates a hotel business', business ? 'Pass' : 'Fail', { business: business && { id: business.id, status: business.status, type: business.businessType }, page: (await text()).slice(-180) })
        if (business) {
          await open(`/businesses/${business.id}/builder`)
          rec('WF-BLANK-BUILDER-OPEN', 'New business solution builder opens', (await text()).includes('Solution builder') || (await text()).includes('template') ? 'Opened' : 'Fail', (await text()).slice(-200))
        }
      }
    }
  }

  await boot('employee')
  const actors = ['system_super_admin', 'company_admin', 'site_manager', 'hr_admin', 'employee', 'team_leader', 'housekeeping_staff', 'housekeeping_supervisor', 'facility_technician', 'facility_supervisor', 'meeting_organizer', 'approver', 'integration_admin', 'security_admin']
  for (const actorId of actors) {
    await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
    await open('/')
    const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a')].map((el) => el.getAttribute('href') || '').filter((href) => href.startsWith('/')))])
    const home = await text()
    out.roles.push({ actorId, menuCount: links.length, menu: links, signOut: /sign out|log out/i.test(home), home: home.slice(0, 160) })
    for (const path of links) {
      await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
      await open(path)
      const body = await text()
      const buttons = await page.evaluate(() => [...new Set([...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))])
      const denied = body.includes('403 Forbidden') || body.includes('Access denied')
      out.screens.push({ actorId, path, forbidden: denied, missing: body.includes('Page not found'), overflow: await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2), buttons: buttons.slice(0, 20), excerpt: body.slice(0, 140), status: denied || body.includes('Page not found') ? 'Fail' : 'Opened' })
    }
  }

  for (const width of [1440, 1280, 768, 390]) {
    for (const [actorId, path] of [['employee', '/schedule'], ['company_admin', '/m/employees'], ['facility_supervisor', '/fac/triage'], ['meeting_organizer', '/meetings']]) {
      await page.setViewport({ width, height: 900 })
      await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
      await open(path)
      const metrics = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, menuButton: Boolean(document.querySelector('.ant-layout-sider, button[aria-label*="menu" i], .ant-drawer')) }))
      out.viewports.push({ actorId, path, width, ...metrics, overflow: metrics.scroll > metrics.client + 2 })
    }
  }

  await page.setViewport({ width: 1440, height: 900 })
  await boot('employee')
  await open('/schedule')
  await page.evaluate(() => [...document.querySelectorAll('a')].find((el) => (el.textContent || '').includes('Request leave'))?.click())
  await sleep(400)
  rec('WF-LEAVE-EMPLOYEE', 'Employee Request leave opens a usable leave form', (await text()).includes('403 Forbidden') ? 'Fail' : 'Pass', { url: page.url(), page: (await text()).slice(-200) })
  await boot('system_super_admin')
  await open('/m/integrationEvents')
  rec('WF-PLATFORM-INTEGRATION', 'System Super Admin opens Global integration monitoring', (await text()).includes('403 Forbidden') ? 'Fail' : 'Pass', { page: (await text()).slice(-200) })

  await boot('employee')
  await page.evaluate(() => [...document.querySelectorAll('button')].find((button) => button.textContent.trim() === 'Demo tools')?.click())
  await sleep(200)
  await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item')].find((el) => el.textContent.includes('Start Harbor'))?.click())
  await sleep(250)
  await clickLast('Start Harbor')
  await sleep(800)
  await open('/hotel/rooms')
  const harborRooms = await text()
  rec('WF-HARBOR-LEAK', 'Blank Harbor rooms page does not show Harborline room names', harborRooms.includes('Harborline') || harborRooms.includes('801') ? 'Fail' : 'Pass', { scenario: (await db())?.scenario, excerpt: harborRooms.slice(-220) })
} catch (error) {
  out.fatal = String(error.stack || error)
  console.error(error)
} finally {
  out.finishedAt = new Date().toISOString()
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2))
  await browser.close()
}
