import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit-3.json'
const BASE = 'http://127.0.0.1:4317'
const results = { startedAt: new Date().toISOString(), journeys: [], screens: [], roles: [], viewports: [], notes: [] }
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const record = (id, title, status, evidence) => {
  results.journeys.push({ id, title, status, evidence })
  console.log(status, id, JSON.stringify(evidence).slice(0, 240))
}
const db = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
const text = (page) => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
async function waitReady(page) {
  await page.waitForFunction(() => (document.body?.innerText || '').length > 20, { timeout: 20000 })
  await sleep(350)
}
async function goto(page, path) {
  await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 30000 })
  await waitReady(page)
}
async function reset(page) {
  await goto(page, '/')
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('workzenx.ui.welcome', 'seen') })
  await goto(page, '/')
}
async function setActor(page, id) {
  await page.evaluate((actorId) => localStorage.setItem('workzenx.demo.actor', actorId), id)
  await goto(page, '/')
}
async function clickExact(page, label) {
  return page.evaluate((wanted) => {
    const node = [...document.querySelectorAll('button, a, [role="button"]')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
}
async function clickIncludes(page, label) {
  return page.evaluate((wanted) => {
    const node = [...document.querySelectorAll('button, a, [role="button"], .ant-select-item-option, .ant-dropdown-menu-item')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    if (!node) return false
    node.click()
    return true
  }, label)
}
async function modalOk(page, label) {
  await sleep(250)
  return page.evaluate((wanted) => {
    const buttons = [...document.querySelectorAll('.ant-modal button, .ant-popconfirm button')]
    const node = buttons.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted) || buttons.find((el) => (el.textContent || '').trim() === 'OK')
    if (!node) return false
    node.click()
    return true
  }, label)
}
async function fillLabel(page, label, value) {
  const ok = await page.evaluate((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes(wanted))
    const input = (lab?.htmlFor && document.getElementById(lab.htmlFor)) || lab?.closest('.ant-form-item')?.querySelector('input, textarea')
    if (!input) return false
    input.focus(); input.click(); return true
  }, label)
  if (!ok) return false
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.keyboard.type(String(value), { delay: 4 })
  await page.keyboard.press('Enter')
  return true
}
async function chooseLabel(page, label, option) {
  const opened = await page.evaluate((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes(wanted))
    const select = lab?.closest('.ant-form-item')?.querySelector('.ant-select-selector, .ant-select')
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    return true
  }, label)
  if (!opened) return false
  await sleep(250)
  return clickIncludes(page, option)
}
async function demo(page, label, ok) {
  await clickExact(page, 'Demo tools')
  await sleep(200)
  if (!await clickIncludes(page, label)) return false
  if (ok) { await sleep(250); await modalOk(page, ok) }
  await sleep(800)
  await waitReady(page)
  return true
}

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu'], userDataDir: '/tmp/workzenx-audit-journeys5' })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })

try {
  await reset(page)

  await setActor(page, 'employee')
  await goto(page, '/m/serviceRequests/new')
  const reqPage = await text(page)
  await clickExact(page, 'Create')
  await sleep(300)
  const reqInvalid = await text(page)
  await chooseLabel(page, 'Category', 'HVAC')
  await fillLabel(page, 'Issue', 'Audit lobby air handler noise')
  await fillLabel(page, 'Details', 'The lobby unit is rattling during the evening shift.')
  await clickExact(page, 'Create')
  await sleep(800)
  const createdReq = (await db(page)).collections.serviceRequests.find((row) => String(row.title).includes('Audit lobby'))
  record('WF-FAC-REQUEST', 'Employee creates a service request', createdReq?.status === 'NEW' ? 'Pass' : 'Fail', { open: reqPage.slice(0, 400), invalid: reqInvalid.slice(Math.max(0, reqInvalid.length - 280)), created: createdReq && { ref: createdReq.ref, status: createdReq.status }, after: (await text(page)).slice(0, 280) })

  if (createdReq) {
    await setActor(page, 'facility_supervisor')
    await goto(page, `/fac/triage/${createdReq.id}`)
    await clickExact(page, 'Apply decision')
    await sleep(700)
    const converted = (await db(page)).collections.serviceRequests.find((row) => row.id === createdReq.id)
    const wo = (await db(page)).collections.workOrders.find((row) => row.requestId === createdReq.id || row.id === converted?.workOrderId)
    if (wo && wo.status === 'OPEN') {
      await goto(page, `/fac/dispatch/${wo.id}`)
      await clickExact(page, 'Assign')
      await sleep(600)
    }
    const assigned = wo ? (await db(page)).collections.workOrders.find((row) => row.id === wo.id) : null
    record('WF-FAC-DISPATCH', 'Convert and assign the new request', converted?.status === 'CONVERTED' && assigned?.assigneeEmployeeId === 'emp-08' ? 'Pass' : 'Fail', { request: converted?.status, wo: assigned && { ref: assigned.ref, status: assigned.status, assignee: assigned.assigneeEmployeeId }, triage: (await text(page)).slice(0, 200) })
    if (assigned) {
      await setActor(page, 'facility_technician')
      for (const step of ['Accept', 'Arrive', 'Start']) {
        await goto(page, `/fac/work/${assigned.id}`)
        await clickExact(page, step)
        await sleep(350)
      }
      await goto(page, `/fac/work/${assigned.id}`)
      await fillLabel(page, 'Hold reason', 'Waiting for a replacement filter')
      await clickExact(page, 'Save progress')
      await sleep(300)
      await clickExact(page, 'Hold')
      await sleep(400)
      const held = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
      await goto(page, `/fac/work/${assigned.id}`)
      await clickExact(page, 'Resume')
      await sleep(300)
      await goto(page, `/fac/work/${assigned.id}`)
      await page.evaluate(() => { for (const box of document.querySelectorAll('.ant-checkbox-wrapper')) if (!String(box.className).includes('checked')) box.click() })
      await fillLabel(page, 'Resolution', 'Replaced the filter and confirmed quiet operation')
      await clickExact(page, 'Save progress')
      await sleep(400)
      await clickExact(page, 'Submit complete')
      await sleep(700)
      const submitted = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
      await setActor(page, 'facility_supervisor')
      await goto(page, `/fac/verify/${assigned.id}`)
      await clickExact(page, 'Save verification')
      await sleep(600)
      const closed = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
      const source = (await db(page)).collections.serviceRequests.find((row) => row.id === createdReq.id)
      record('WF-FAC-CLOSE', 'Facility hold, complete, and verification', held?.status === 'ON_HOLD' && closed?.status === 'CLOSED' ? 'Pass' : 'Fail', { held: held?.status, submitted: submitted?.status, closed: closed?.status, request: source?.status, page: (await text(page)).slice(0, 220) })
    }
  }

  await reset(page)
  await setActor(page, 'employee')
  await goto(page, '/schedule')
  const schedule = await text(page)
  await goto(page, '/m/leaveRequests/new')
  const leavePage = await text(page)
  results.notes.push({ scheduleHasLeaveLink: schedule.includes('Request leave'), leavePage: leavePage.slice(0, 500) })
  if (!leavePage.includes('403') && !leavePage.includes('Access denied')) {
    await chooseLabel(page, 'Leave type', 'Casual')
    await fillLabel(page, 'Start date', '2027-01-20')
    await fillLabel(page, 'End date', '2027-01-21')
    await fillLabel(page, 'Reason', 'Audit casual leave')
    await clickExact(page, 'Create')
    await sleep(700)
  }
  const leave = (await db(page)).collections.leaveRequests.find((row) => String(row.reason || '').includes('Audit casual'))
  record('WF-LEAVE-CREATE', 'Employee submits leave', leave?.status === 'PENDING' && leave.employeeId === 'emp-04' ? 'Pass' : 'Fail', { leave: leave && { ref: leave.ref, status: leave.status }, page: leavePage.slice(0, 300), after: (await text(page)).slice(0, 220) })
  if (leave) {
    await setActor(page, 'hr_admin')
    await goto(page, `/m/leaveRequests/${leave.id}`)
    const detail = await text(page)
    const approvedClick = await clickExact(page, 'Approve leave')
    await modalOk(page, 'Approve leave')
    await sleep(500)
    const approved = (await db(page)).collections.leaveRequests.find((row) => row.id === leave.id)
    await setActor(page, 'employee')
    await goto(page, '/schedule')
    const afterSchedule = await text(page)
    record('WF-LEAVE-APPROVE', 'HR approval updates leave and the employee schedule', approved?.status === 'APPROVED' ? 'Pass' : 'Fail', { clicked: approvedClick, status: approved?.status, detail: detail.slice(0, 180), schedule: afterSchedule.slice(0, 260) })
  }

  await reset(page)
  await setActor(page, 'meeting_organizer')
  await goto(page, '/meetings/new')
  await fillLabel(page, 'Meeting title', 'Audit board booking')
  await fillLabel(page, 'Start', '2027-01-12 10:00:00')
  await fillLabel(page, 'End', '2027-01-12 11:00:00')
  const roomPicked = await chooseLabel(page, 'Meeting room', 'Boardroom')
  await clickExact(page, 'Create meeting')
  await sleep(800)
  const meeting = (await db(page)).collections.meetings.find((row) => String(row.title).includes('Audit board'))
  record('WF-MEET-CREATE-ROOM', 'Meeting saves with the Boardroom', meeting?.locationId ? 'Pass' : 'Fail', { roomPicked, meeting: meeting && { ref: meeting.ref, locationId: meeting.locationId, status: meeting.status }, page: (await text(page)).slice(0, 220) })
  if (meeting?.locationId) {
    await goto(page, '/meetings/new')
    await fillLabel(page, 'Meeting title', 'Audit board conflict')
    await fillLabel(page, 'Start', '2027-01-12 10:30:00')
    await fillLabel(page, 'End', '2027-01-12 11:15:00')
    await chooseLabel(page, 'Meeting room', 'Boardroom')
    await sleep(300)
    const liveConflict = await text(page)
    const before = (await db(page)).collections.meetings.length
    await clickExact(page, 'Create meeting')
    await sleep(600)
    const after = (await db(page)).collections.meetings.length
    record('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', after === before && /conflict|already/i.test(await text(page) + liveConflict) ? 'Pass' : 'Fail', { before, after, live: liveConflict.slice(0, 240), afterText: (await text(page)).slice(0, 200) })
  }
  if (meeting) {
    await goto(page, `/meetings/${meeting.id}`)
    const detail = await text(page)
    const area = await page.$('textarea')
    if (area) { await area.click(); await area.type('Board decision recorded for the audit.') }
    await clickExact(page, 'Save minutes')
    await sleep(400)
    const titleInput = await page.$('input[placeholder="Action item title"]')
    if (titleInput) await titleInput.type('Send revised rate note')
    await page.evaluate(() => {
      const select = [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Assignee'))
      select?.querySelector('.ant-select-selector')?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    await sleep(250)
    await clickIncludes(page, 'Rafiul')
    const due = await page.$$('.ant-picker input')
    if (due.length) {
      await due[due.length - 1].click()
      await page.keyboard.type('2027-01-15 17:00')
      await page.keyboard.press('Enter')
    }
    await clickExact(page, 'Add action item')
    await sleep(500)
    await goto(page, `/meetings/${meeting.id}`)
    const converted = await clickIncludes(page, 'Convert')
    await sleep(600)
    const saved = (await db(page)).collections.meetings.find((row) => row.id === meeting.id)
    const task = (await db(page)).collections.tasks.find((row) => String(row.title).includes('Send revised rate note'))
    record('WF-MEET-TASK', 'Action item converts to a Rafiul task', Boolean(saved?.minutes) && task?.assigneeEmployeeIds?.includes('emp-04') ? 'Pass' : 'Fail', { detail: detail.slice(0, 180), converted, minutes: saved?.minutes, actions: saved?.actionItems, task: task && { ref: task.ref, assignees: task.assigneeEmployeeIds, status: task.status }, page: (await text(page)).slice(0, 200) })
    if (task) {
      await setActor(page, 'employee')
      await goto(page, `/m/tasks/${task.id}`)
      const seen = await text(page)
      await clickExact(page, 'Start')
      await modalOk(page, 'Start')
      await sleep(400)
      const started = (await db(page)).collections.tasks.find((row) => row.id === task.id)
      record('WF-TASK-START', 'Rafiul starts the converted task', seen.includes(task.ref) && started?.status === 'IN_PROGRESS' ? 'Pass' : 'Fail', { seen: seen.includes(task.ref), status: started?.status, page: seen.slice(0, 180) })
    }
  }

  await reset(page)
  await setActor(page, 'facility_technician')
  await goto(page, '/fac/scan')
  await clickExact(page, 'Simulate QR scan')
  await sleep(500)
  const scan = await text(page)
  const beforeReq = (await db(page)).collections.serviceRequests.length
  const issue = await page.$('input[placeholder="Describe the issue"]')
  if (issue) { await issue.type('Audit vibration on scanned asset'); await clickExact(page, 'Report issue'); await sleep(500) }
  const reported = (await db(page)).collections.serviceRequests.find((row) => String(row.description || '').includes('Audit vibration') || String(row.title || '').includes('Audit vibration'))
  record('WF-ASSET-ISSUE', 'Asset issue report creates a new service request', reported && (await db(page)).collections.serviceRequests.length === beforeReq + 1 ? 'Pass' : 'Fail', { scanHasCode: scan.includes('Public code'), beforeReq, after: (await db(page)).collections.serviceRequests.length, reported: reported && { ref: reported.ref, title: reported.title, status: reported.status }, page: (await text(page)).slice(0, 200) })

  await setActor(page, 'company_admin')
  await goto(page, '/modules')
  const modules = await text(page)
  const clicked = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('Attendance') && (el.textContent || '').includes('Deactivate module'))
    const btn = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').includes('Deactivate module'))
    if (!btn) return false
    btn.click(); return true
  })
  await sleep(200)
  await modalOk(page, 'Confirm deactivation')
  await sleep(500)
  const attendanceModule = (await db(page)).collections.moduleConfigs.find((row) => String(row.title).includes('Attendance') || String(row.moduleKey).includes('ATT') || String(row.moduleKey) === 'MOD-031')
  const before = (await db(page)).collections.attendanceEvents.length
  await setActor(page, 'employee')
  await goto(page, '/clock')
  const clockPage = await text(page)
  await clickIncludes(page, 'CLOCK')
  await sleep(300)
  const after = (await db(page)).collections.attendanceEvents.length
  record('WF-MODULE-OFF', 'Deactivating Attendance stops clock actions', clicked && attendanceModule?.status === 'INACTIVE' && after === before && /inactive|stopped/i.test(clockPage) ? 'Pass' : 'Fail', { clicked, module: attendanceModule && { title: attendanceModule.title, status: attendanceModule.status, key: attendanceModule.moduleKey }, before, after, clockPage: clockPage.slice(0, 280), modules: modules.slice(0, 180) })
  await setActor(page, 'company_admin')
  await goto(page, '/modules')
  await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('Attendance'))
    const btn = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').includes('Activate module'))
    btn?.click()
  })
  await sleep(400)

  await setActor(page, 'company_admin')
  await goto(page, '/m/users/user-rafiul')
  const userPage = await text(page)
  await clickExact(page, 'Suspend')
  await sleep(250)
  const box = await page.$('.ant-modal textarea')
  if (box) await box.type('Audit suspension')
  await modalOk(page, 'OK')
  await sleep(500)
  const user = (await db(page)).collections.users.find((row) => row.id === 'user-rafiul')
  const eventsBefore = (await db(page)).collections.attendanceEvents.length
  await setActor(page, 'employee')
  await goto(page, '/clock')
  const suspendedClock = await text(page)
  await clickIncludes(page, 'CLOCK')
  await sleep(300)
  const eventsAfter = (await db(page)).collections.attendanceEvents.length
  record('WF-SUSPEND-USER', 'Suspended user cannot clock', user?.status === 'SUSPENDED' && eventsAfter === eventsBefore ? 'Pass' : 'Fail', { userPage: userPage.slice(0, 240), status: user?.status, eventsBefore, eventsAfter, clock: suspendedClock.slice(0, 240) })

  await setActor(page, 'system_super_admin')
  await goto(page, '/m/tenants/ten-north')
  const tenantPage = await text(page)
  const buttons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean))
  await clickExact(page, 'Suspend tenant') || await clickExact(page, 'Suspend')
  await sleep(250)
  const reason = await page.$('.ant-modal textarea, .ant-modal input')
  if (reason) await reason.type('Audit tenant suspension')
  await modalOk(page, 'Suspend tenant')
  await modalOk(page, 'Suspend')
  await sleep(500)
  const north = (await db(page)).collections.tenants.find((row) => row.id === 'ten-north')
  record('WF-TENANT-SUSPEND', 'Suspend North Pier Suites', north?.status === 'SUSPENDED' ? 'Pass' : 'Fail', { buttons, status: north?.status, page: tenantPage.slice(0, 300), after: (await text(page)).slice(0, 200) })
  if (north?.status === 'SUSPENDED') {
    await clickExact(page, 'Activate tenant') || await clickExact(page, 'Restore')
    await modalOk(page, 'Activate tenant')
    await sleep(400)
    const restored = (await db(page)).collections.tenants.find((row) => row.id === 'ten-north')
    record('WF-TENANT-RESTORE', 'Restore North Pier Suites', restored?.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: restored?.status })
  }

  await setActor(page, 'integration_admin')
  await goto(page, '/connect/apps/int-payroll')
  const connector = await text(page)
  const connectorButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean))
  record('WF-CONNECTOR-PAGE', 'Payroll connector page exposes a repair action', connectorButtons.some((label) => /retry|enable|test|activate/i.test(label)) ? 'Pass' : 'Fail', { buttons: connectorButtons, excerpt: connector.slice(0, 280) })
  await clickIncludes(page, 'Test connection') || await clickIncludes(page, 'Retry sync') || await clickExact(page, 'Enable')
  await sleep(500)
  await modalOk(page, 'OK')
  await sleep(400)
  const repaired = (await db(page)).collections.integrations.find((row) => row.id === 'int-payroll')
  await goto(page, '/m/integrationEvents/ie-3')
  await clickExact(page, 'Retry Event')
  await modalOk(page, 'OK')
  await sleep(400)
  const event = (await db(page)).collections.integrationEvents.find((row) => row.id === 'ie-3')
  record('WF-EVENT-RECOVERY', 'Payroll event recovery after connector action', event?.status === 'DELIVERED' ? 'Pass' : 'Fail', { connector: repaired?.status, event: event?.status, detail: event?.detail, page: (await text(page)).slice(0, 180) })

  await reset(page)
  await demo(page, 'Start Harbor hotel configuration', 'Start Harbor')
  await demo(page, 'Explore configured Harbor')
  await goto(page, '/reservations')
  record('WF-RESERVATION-PREVIEW', 'Nadia cannot use the reservation workspace without operational sign-in', /Sign in with the operational account|403|closed|denied/i.test(await text(page)) ? 'Pass' : 'Fail', (await text(page)).slice(0, 400))
  const laila = (await db(page)).collections.users.find((row) => row.email === 'l.noor@harbor.example')
  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', 'l.noor@harbor.example')
  await page.type('[aria-label="Sign-in credential"]', String(laila?.credential || ''))
  await clickExact(page, 'Sign in')
  await sleep(800)
  const lailaHome = await text(page)
  await goto(page, '/reservations')
  const reservation = await text(page)
  record('WF-LAILA-ACCESS', 'Laila signs in and opens the Harbor reservation workspace', reservation.includes('Harbor') && reservation.includes('outside this simulation') ? 'Pass' : 'Fail', { home: lailaHome.slice(0, 240), reservation: reservation.slice(0, 280), path: await page.evaluate(() => location.pathname) })
  const signedShell = await text(page)
  record('WF-SIGNOUT-OPERATIONAL', 'Operational session exposes sign-out', /sign out|log out/i.test(signedShell) ? 'Pass' : 'Fail', signedShell.slice(0, 220))

  await reset(page)
  await demo(page, 'Start clean onboarding', 'Start clean onboarding')
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    const row = (await db(page)).collections.catalogModules.find((item) => item.ref === ref)
    if (row?.status === 'DRAFT') {
      await goto(page, `/m/catalogModules/${row.id}`)
      await clickExact(page, 'Publish')
      await modalOk(page, 'Publish')
      await sleep(300)
    }
  }
  await goto(page, '/m/tenants/register')
  const registerPage = await text(page)
  await fillLabel(page, 'Customer name', 'Northline Audit Hotels')
  await fillLabel(page, 'Primary contact', 'Amina Audit')
  await fillLabel(page, 'First administrator email', 'amina.audit@northline.example')
  await clickExact(page, 'Continue')
  await sleep(500)
  const entitlePage = await text(page)
  const opened = await page.evaluate(() => {
    const select = document.querySelector('[aria-label="Published modules"]') || [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('published') || el.querySelector('[aria-label="Published modules"]'))
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    return true
  })
  await sleep(250)
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    await clickIncludes(page, ref)
    await sleep(60)
  }
  await page.keyboard.press('Escape')
  await clickExact(page, 'Continue')
  await sleep(300)
  await clickExact(page, 'Register customer')
  await sleep(800)
  const tenant = (await db(page)).collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
  const invitation = tenant ? (await db(page)).collections.invitations.find((row) => row.tenantId === tenant.id) : null
  record('WF-REGISTER', 'Clean registration creates tenant and invitation', tenant?.status === 'PROVISIONING' && invitation?.status === 'INVITED' ? 'Pass' : 'Fail', { opened, registerPage: registerPage.slice(0, 160), entitlePage: entitlePage.slice(0, 240), tenant: tenant && { ref: tenant.ref, status: tenant.status }, invitation: invitation && { status: invitation.status }, page: (await text(page)).slice(0, 200) })
  if (invitation?.token) {
    await goto(page, `/invite/${invitation.token}`)
    const pw = await page.$$('input[type="password"]')
    if (pw[0]) await pw[0].type('AuditPass1')
    if (pw[1]) await pw[1].type('AuditPass1')
    await clickExact(page, 'Accept invitation')
    await sleep(600)
    const admin = (await db(page)).collections.tenantAdmins.find((row) => row.tenantId === tenant.id)
    record('WF-INVITE-ACCEPT', 'First admin acceptance', admin?.status === 'ACTIVE' ? 'Pass' : 'Fail', { admin: admin?.status, page: (await text(page)).slice(0, 180) })
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
    await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
    await clickExact(page, 'Sign in')
    await sleep(700)
    record('WF-SIGNIN', 'First admin sign-in', /Administrator account is Active|Company setup/i.test(await text(page)) ? 'Pass' : 'Fail', (await text(page)).slice(0, 200))
    const signed = await text(page)
    record('WF-SIGNOUT-ADMIN', 'First administrator session exposes sign-out', /sign out|log out/i.test(signed) ? 'Pass' : 'Fail', signed.slice(0, 180))
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'system_super_admin'))
    await goto(page, `/m/tenants/${tenant.id}`)
    await clickExact(page, 'Activate tenant')
    await modalOk(page, 'Activate tenant')
    await sleep(500)
    const active = (await db(page)).collections.tenants.find((row) => row.id === tenant.id)
    record('WF-TENANT-ACTIVATE', 'Activate registered tenant', active?.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: active?.status, page: (await text(page)).slice(0, 180) })
    if (active?.status === 'ACTIVE') {
      await goto(page, '/sign-in')
      await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
      await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
      await clickExact(page, 'Sign in')
      await sleep(700)
      await goto(page, '/company')
      record('WF-COMPANY-SETUP-OPEN', 'Activated first admin can open company setup', (await text(page)).includes('Company') && !(await text(page)).includes('403 Forbidden') ? 'Pass' : 'Fail', (await text(page)).slice(0, 240))
    }
  }

  await reset(page)
  await setActor(page, 'system_super_admin')
  for (const width of [1440, 1280, 768, 390]) {
    await page.setViewport({ width, height: width < 800 ? 844 : 900 })
    for (const path of ['/', '/m/tenants', '/reports']) {
      await goto(page, path)
      const metrics = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2, register: document.body.innerText.includes('Register customer') }))
      results.viewports.push({ actor: 'system_super_admin', path, width, ...metrics, status: metrics.overflow ? 'Fail' : 'Pass' })
    }
  }
  await page.setViewport({ width: 390, height: 844 })
  await setActor(page, 'housekeeping_staff')
  await goto(page, '/hk/rooms')
  const mobile = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2 }))
  results.viewports.push({ actor: 'housekeeping_staff', path: '/hk/rooms', width: 390, ...mobile, status: mobile.overflow ? 'Fail' : 'Pass' })
  await page.setViewport({ width: 768, height: 900 })
  await setActor(page, 'company_admin')
  await goto(page, '/m/employees')
  const tablet = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2 }))
  results.viewports.push({ actor: 'company_admin', path: '/m/employees', width: 768, ...tablet, status: tablet.overflow ? 'Fail' : 'Pass' })

  await page.setViewport({ width: 1440, height: 900 })
  for (const [actorId, path] of [['employee', '/fac/triage'], ['employee', '/m/tenants'], ['housekeeping_staff', '/corrections'], ['integration_admin', '/m/tenants'], ['security_admin', '/clock'], ['hr_admin', '/connect/apps'], ['meeting_organizer', '/m/employees'], ['system_super_admin', '/clock'], ['company_admin', '/m/tenants'], ['employee', '/m/leaveRequests/new']]) {
    await setActor(page, actorId)
    await goto(page, path)
    const body = await text(page)
    const denied = body.includes('403 Forbidden') || body.includes('Access denied') || body.includes('outside the current actor')
    results.roles.push({ actorId, path, denied, excerpt: body.slice(0, 180), status: denied ? 'Denied' : 'Opened' })
  }
} catch (error) {
  results.notes.push({ fatal: String(error?.stack || error) })
  console.error(error)
} finally {
  results.finishedAt = new Date().toISOString()
  fs.writeFileSync(OUT, JSON.stringify(results, null, 2))
  await browser.close()
}
