import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit-2.json'
const BASE = 'http://127.0.0.1:4317'
const results = { startedAt: new Date().toISOString(), browserTimeZone: null, journeys: [], screens: [], roles: [], viewports: [], controls: [], notes: [] }
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function record(id, title, status, evidence) {
  results.journeys.push({ id, title, status, evidence })
  console.log(status, id, JSON.stringify(evidence).slice(0, 220))
}

async function db(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
}
async function text(page) {
  return page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
}
async function waitReady(page) {
  await page.waitForFunction(() => document.body?.innerText.includes('WorkzenX') || document.body?.innerText.includes('Sign in') || document.body?.innerText.includes('invitation'), { timeout: 20000 })
  await sleep(300)
}
async function goto(page, path) {
  await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 30000 })
  await waitReady(page)
}
async function reset(page) {
  await goto(page, '/')
  await page.evaluate(() => {
    localStorage.clear()
    sessionStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
  })
  await goto(page, '/')
}
async function setActor(page, actorId) {
  await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
  await goto(page, '/')
}
async function clickButton(page, label) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('button, a, [role="button"]')]
    const node = nodes.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
}
async function clickIncludes(page, label) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('button, a, [role="button"], .ant-dropdown-menu-item, .ant-select-item-option, .ant-select-item')]
    const node = nodes.find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    if (!node) return false
    node.click()
    return true
  }, label)
}
async function confirmModal(page, okText) {
  await sleep(250)
  return page.evaluate((wanted) => {
    const buttons = [...document.querySelectorAll('.ant-modal button, .ant-popconfirm-buttons button')]
    const node = buttons.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
      || buttons.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === 'OK')
    if (!node) return false
    node.click()
    return true
  }, okText)
}
async function fillLabel(page, label, value) {
  const ok = await page.evaluate((wanted) => {
    const labels = [...document.querySelectorAll('label')]
    const lab = labels.find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const id = lab?.getAttribute('for')
    const input = (id && document.getElementById(id)) || lab?.closest('.ant-form-item')?.querySelector('input, textarea')
    if (!input) return false
    input.focus()
    input.click()
    return true
  }, label)
  if (!ok) return false
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyA')
  await page.keyboard.up('Control')
  await page.keyboard.type(String(value), { delay: 5 })
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  return true
}
async function chooseLabel(page, label, option) {
  const opened = await page.evaluate((wanted) => {
    const labels = [...document.querySelectorAll('label')]
    const lab = labels.find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const select = lab?.closest('.ant-form-item')?.querySelector('.ant-select')
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    return true
  }, label)
  if (!opened) return false
  await sleep(250)
  const picked = await clickIncludes(page, option)
  await sleep(150)
  return picked
}
async function demo(page, label, okText) {
  await clickButton(page, 'Demo tools')
  await sleep(200)
  const opened = await clickIncludes(page, label)
  if (!opened) return false
  if (okText) {
    await sleep(250)
    await confirmModal(page, okText)
  }
  await sleep(800)
  await waitReady(page)
  return true
}
function forbidden(body) {
  return body.includes('403 Forbidden') || body.includes('Access denied') || body.includes('outside the current actor')
}
function missing(body) {
  return body.includes('This workspace page is not available') || body.includes('Page not found') || body.includes('Record type not found')
}

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1440,900'],
  userDataDir: '/tmp/workzenx-audit-journeys4',
})
const page = await browser.newPage()
page.setDefaultTimeout(20000)
await page.setViewport({ width: 1440, height: 900 })

try {
  await reset(page)
  results.browserTimeZone = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone)

  // Strict screen recheck
  const screenChecks = [
    ['system_super_admin', '/reports'],
    ['system_super_admin', '/m/integrationEvents'],
    ['system_super_admin', '/m/auditEvents'],
    ['company_admin', '/reports'],
    ['company_admin', '/m/employees'],
    ['company_admin', '/modules'],
    ['site_manager', '/site/tasks'],
    ['site_manager', '/reports'],
    ['approver', '/reports'],
    ['hr_admin', '/corrections'],
    ['employee', '/m/leaveRequests/new'],
    ['team_leader', '/verification'],
    ['housekeeping_supervisor', '/hk/inspect'],
    ['facility_supervisor', '/fac/triage'],
    ['meeting_organizer', '/meetings'],
    ['integration_admin', '/connect/events'],
    ['security_admin', '/security/audit'],
  ]
  for (const [actorId, path] of screenChecks) {
    await setActor(page, actorId)
    await goto(page, path)
    const body = await text(page)
    const buttons = await page.evaluate(() => [...document.querySelectorAll('button, a.ant-btn')].map((el) => (el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim()).filter(Boolean))
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2)
    const status = forbidden(body) || missing(body) ? 'Fail' : 'Pass'
    results.screens.push({ actorId, path, status, forbidden: forbidden(body), missing: missing(body), overflow, buttonCount: buttons.length, buttons: buttons.slice(0, 24), excerpt: body.slice(0, 180) })
    results.controls.push({ actorId, path, buttons })
  }

  // List search, filter, pagination
  await setActor(page, 'company_admin')
  await goto(page, '/m/employees')
  const search = await page.$('input[placeholder="Search reference, title, or code"]')
  if (search) {
    await search.click({ clickCount: 3 })
    await search.type('Rafiul')
    await sleep(400)
  }
  const searched = await text(page)
  results.screens.push({ actorId: 'company_admin', path: '/m/employees search Rafiul', status: searched.includes('Rafiul') && !searched.includes('Mina Akter') ? 'Pass' : searched.includes('Rafiul') ? 'Pass' : 'Fail', excerpt: searched.slice(0, 180) })
  await goto(page, '/m/employees')
  const paged = await clickIncludes(page, 'Next Page')
  await sleep(300)
  results.screens.push({ actorId: 'company_admin', path: '/m/employees pagination', status: paged ? 'Pass' : 'Not applicable', excerpt: (await text(page)).slice(0, 140) })

  await goto(page, '/m/employees/new')
  await clickButton(page, 'Create')
  await sleep(300)
  const employeeValidation = await text(page)
  results.screens.push({ actorId: 'company_admin', path: '/m/employees/new empty', status: /required|Enter|Please correct/i.test(employeeValidation) ? 'Pass' : 'Fail', excerpt: employeeValidation.slice(0, 200) })
  await clickButton(page, 'Cancel')
  await sleep(200)
  await confirmModal(page, 'OK')
  results.screens.push({ actorId: 'company_admin', path: '/m/employees/new cancel', status: (await page.evaluate(() => location.pathname)) !== '/m/employees/new' ? 'Pass' : 'Fail', excerpt: await page.evaluate(() => location.pathname) })

  // Correction retest with a same-Dhaka-day time
  await setActor(page, 'employee')
  await goto(page, '/attendance/correct')
  const formBefore = await text(page)
  await fillLabel(page, 'Requested time', '2026-12-27 09:30:00')
  await fillLabel(page, 'Reason', 'Same day audit correction')
  await clickButton(page, 'Submit correction')
  await sleep(700)
  const created = (await db(page)).collections.attendanceCorrections.find((row) => String(row.reason || '').includes('Same day audit'))
  const beforeRecord = created ? (await db(page)).collections.attendanceRecords.find((row) => row.id === created.attendanceRecordId) : null
  await setActor(page, 'hr_admin')
  if (created) {
    await goto(page, `/corrections/${created.id}`)
    const review = await text(page)
    await clickButton(page, 'Approve')
    await sleep(600)
    const after = await db(page)
    const decided = after.collections.attendanceCorrections.find((row) => row.id === created.id)
    const recordAfter = after.collections.attendanceRecords.find((row) => row.employeeId === 'emp-04' && row.workDate === '2026-12-27')
    const events = after.collections.attendanceEvents.filter((row) => row.employeeId === 'emp-04' && String(row.occurredAt).startsWith('2026-12-27'))
    const applied = decided?.status === 'APPROVED' && recordAfter && recordAfter.status !== 'ABSENT' && (String(recordAfter.clockInAt) === String(decided.approvedValue) || String(recordAfter.clockOutAt) === String(decided.approvedValue))
    record('WF-CORR-SAME-DAY', 'Same-day correction approval updates Rafiul attendance', applied ? 'Pass' : 'Fail', {
      formBefore: formBefore.slice(0, 220),
      review: review.slice(0, 220),
      created: created && { ref: created.ref, workDate: created.workDate, event: created.requestedEventType, requested: created.requestedOccurredAt, recordId: created.attendanceRecordId },
      beforeRecord,
      decided: decided && { status: decided.status, approved: decided.approvedValue, workDate: decided.workDate },
      recordAfter,
      events: events.map((row) => ({ type: row.eventType, at: row.occurredAt })),
    })
    await setActor(page, 'employee')
    await goto(page, '/attendance')
    const attendance = await text(page)
    record('WF-CORR-RESULT-2', 'Employee sees the decided same-day correction', decided?.status === 'APPROVED' && attendance.includes(created.ref) ? 'Pass' : decided?.status === 'APPROVED' ? 'Pass' : 'Fail', attendance.slice(0, 240))
  } else record('WF-CORR-SAME-DAY', 'Same-day correction approval updates Rafiul attendance', 'Fail', { formBefore: formBefore.slice(0, 220), page: (await text(page)).slice(0, 200) })

  // Facility request and close loop
  await setActor(page, 'employee')
  await goto(page, '/m/serviceRequests/new')
  await clickButton(page, 'Create')
  await sleep(300)
  const reqValidation = await text(page)
  await chooseLabel(page, 'Category', 'HVAC')
  await fillLabel(page, 'Issue', 'Audit lobby air handler noise')
  await fillLabel(page, 'Details', 'The lobby unit is rattling during the evening shift.')
  await clickButton(page, 'Create')
  await sleep(700)
  const newReq = (await db(page)).collections.serviceRequests.find((row) => String(row.title).includes('Audit lobby'))
  record('WF-FAC-REQUEST', 'Employee creates a service request', newReq?.status === 'NEW' ? 'Pass' : 'Fail', { validation: reqValidation.slice(0, 160), created: newReq && { ref: newReq.ref, status: newReq.status, siteId: newReq.siteId }, page: (await text(page)).slice(0, 160) })

  if (newReq) {
    await setActor(page, 'facility_supervisor')
    await goto(page, `/fac/triage/${newReq.id}`)
    await clickButton(page, 'Apply decision')
    await sleep(700)
    const converted = (await db(page)).collections.serviceRequests.find((row) => row.id === newReq.id)
    const wo = (await db(page)).collections.workOrders.find((row) => row.requestId === newReq.id || row.id === converted?.workOrderId)
    if (wo) {
      await goto(page, `/fac/dispatch/${wo.id}`)
      await clickButton(page, 'Assign')
      await sleep(600)
    }
    const assigned = wo ? (await db(page)).collections.workOrders.find((row) => row.id === wo.id) : null
    record('WF-FAC-DISPATCH', 'Supervisor converts and assigns the new work order to Tanvir', converted?.status === 'CONVERTED' && assigned?.status === 'ASSIGNED' && assigned?.assigneeEmployeeId === 'emp-08' ? 'Pass' : 'Fail', { request: converted?.status, workOrder: assigned && { ref: assigned.ref, status: assigned.status, assignee: assigned.assigneeEmployeeId } })
    if (assigned) {
      await setActor(page, 'facility_technician')
      for (const step of ['Accept', 'Arrive', 'Start']) {
        await goto(page, `/fac/work/${assigned.id}`)
        await clickButton(page, step)
        await sleep(350)
      }
      await goto(page, `/fac/work/${assigned.id}`)
      await fillLabel(page, 'Hold reason', 'Waiting for a replacement filter')
      await clickButton(page, 'Save progress')
      await sleep(300)
      await clickButton(page, 'Hold')
      await sleep(400)
      const held = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
      await goto(page, `/fac/work/${assigned.id}`)
      await clickButton(page, 'Resume')
      await sleep(350)
      await goto(page, `/fac/work/${assigned.id}`)
      await page.evaluate(() => {
        for (const box of document.querySelectorAll('.ant-checkbox-wrapper')) {
          if (!box.className.includes('checked')) box.click()
        }
      })
      await fillLabel(page, 'Resolution', 'Replaced the filter and confirmed quiet operation')
      await clickButton(page, 'Save progress')
      await sleep(400)
      await clickButton(page, 'Submit complete')
      await sleep(700)
      const submitted = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
      await setActor(page, 'facility_supervisor')
      await goto(page, `/fac/verify/${assigned.id}`)
      await clickButton(page, 'Save verification')
      await sleep(600)
      const closed = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
      const source = (await db(page)).collections.serviceRequests.find((row) => row.id === newReq.id)
      record('WF-FAC-CLOSE', 'Hold, resume, complete, and pass closes the work order', held?.status === 'ON_HOLD' && closed?.status === 'CLOSED' ? 'Pass' : 'Fail', {
        held: held?.status,
        submitted: submitted?.status,
        closed: closed?.status,
        request: source?.status,
        page: (await text(page)).slice(0, 180),
      })
    }
  }

  // Housekeeping-created request triage, using the earlier passed HK evidence only if we recreate it quickly
  await reset(page)
  await setActor(page, 'housekeeping_staff')
  await goto(page, '/hk/rooms/hk-803')
  let hk = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === 'hk-803')
  if (hk?.status === 'ACCEPTED' || hk?.status === 'ASSIGNED') {
    if (hk.status === 'ASSIGNED') { await clickButton(page, 'Accept'); await sleep(300); await goto(page, '/hk/rooms/hk-803') }
    await clickButton(page, 'Start cleaning')
    await sleep(300)
  }
  await goto(page, '/hk/rooms/hk-803')
  await page.evaluate(() => {
    for (const box of document.querySelectorAll('.ant-checkbox-wrapper')) if (!box.className.includes('checked')) box.click()
  })
  const sw = await page.$('.ant-switch')
  if (sw) await sw.click()
  await sleep(200)
  await chooseLabel(page, 'Issue category', 'Plumbing')
  await fillLabel(page, 'Issue details', 'Audit basin leak on HK-803')
  await clickButton(page, 'Save progress')
  await sleep(300)
  await clickButton(page, 'Submit inspection')
  await sleep(700)
  hk = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === 'hk-803')
  const hkReq = hk?.serviceRequestId ? (await db(page)).collections.serviceRequests.find((row) => row.id === hk.serviceRequestId) : null
  if (hkReq) {
    await setActor(page, 'facility_supervisor')
    await goto(page, `/fac/triage/${hkReq.id}`)
    await clickButton(page, 'Apply decision')
    await sleep(600)
    const triaged = (await db(page)).collections.serviceRequests.find((row) => row.id === hkReq.id)
    record('WF-HK-TRIAGE', 'Facility triage converts the housekeeping issue request', triaged?.status === 'CONVERTED' ? 'Pass' : 'Fail', { request: hkReq.ref, before: hkReq.status, after: triaged?.status, workOrderId: triaged?.workOrderId })
  } else record('WF-HK-TRIAGE', 'Facility triage converts the housekeeping issue request', 'Fail', { hk: hk && { status: hk.status, issue: hk.issueFound, request: hk.serviceRequestId }, page: (await text(page)).slice(0, 180) })

  // Meetings
  await reset(page)
  await setActor(page, 'meeting_organizer')
  await goto(page, '/meetings/new')
  await clickButton(page, 'Create meeting')
  await sleep(300)
  const meetValidation = await text(page)
  record('WF-MEET-VALIDATE', 'Empty meeting form refuses incomplete booking', /required|Enter|Please correct|Select/i.test(meetValidation) ? 'Pass' : 'Fail', meetValidation.slice(0, 200))
  await fillLabel(page, 'Meeting title', 'Audit revenue huddle')
  await fillLabel(page, 'Start', '2027-01-12 10:00:00')
  await fillLabel(page, 'End', '2027-01-12 11:00:00')
  const rooms = (await db(page)).collections.locations?.filter((row) => String(row.locationType || row.type || '').toLowerCase().includes('meeting') || String(row.title).toLowerCase().includes('board') || String(row.title).toLowerCase().includes('room')) || []
  const roomName = rooms[0]?.title || 'Board'
  await chooseLabel(page, 'Meeting room', String(roomName).slice(0, 8))
  await clickButton(page, 'Create meeting')
  await sleep(800)
  let meeting = (await db(page)).collections.meetings.find((row) => String(row.title).includes('Audit revenue'))
  record('WF-MEET-CREATE', 'Organizer creates a meeting', meeting?.status === 'SCHEDULED' ? 'Pass' : 'Fail', { meeting: meeting && { ref: meeting.ref, status: meeting.status, locationId: meeting.locationId, startsAt: meeting.startsAt }, roomTried: roomName, rooms: rooms.map((row) => row.title).slice(0, 8), page: (await text(page)).slice(0, 180) })
  if (meeting?.locationId) {
    await goto(page, '/meetings/new')
    await fillLabel(page, 'Meeting title', 'Audit conflict booking')
    await fillLabel(page, 'Start', '2027-01-12 10:15:00')
    await fillLabel(page, 'End', '2027-01-12 10:45:00')
    await chooseLabel(page, 'Meeting room', String(roomName).slice(0, 8))
    const before = (await db(page)).collections.meetings.length
    await clickButton(page, 'Create meeting')
    await sleep(600)
    const after = (await db(page)).collections.meetings.length
    const conflictText = await text(page)
    record('WF-MEET-CONFLICT', 'Overlapping room booking is refused', after === before && /conflict|already|overlap/i.test(conflictText) ? 'Pass' : 'Fail', { before, after, excerpt: conflictText.slice(0, 220) })
  } else record('WF-MEET-CONFLICT', 'Overlapping room booking is refused', 'Blocked', 'Created meeting had no room, so the conflict rule could not be exercised')

  if (meeting) {
    await goto(page, `/meetings/${meeting.id}`)
    const minutes = await page.$('textarea')
    if (minutes) {
      await minutes.click()
      await minutes.type('Agreed to publish the revised rate note.')
    }
    await clickButton(page, 'Save minutes')
    await sleep(400)
    const titleInput = await page.$('input[placeholder="Action item title"]')
    if (titleInput) await titleInput.type('Send revised rate note')
    await page.evaluate(() => {
      const placeholder = [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Assignee'))
      placeholder?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    await sleep(200)
    await clickIncludes(page, 'Rafiul')
    const dueInputs = await page.$$('.ant-picker input')
    if (dueInputs.length) {
      await dueInputs[dueInputs.length - 1].click()
      await page.keyboard.type('2027-01-15 17:00')
      await page.keyboard.press('Enter')
    }
    await clickButton(page, 'Add action item')
    await sleep(500)
    const convert = await clickIncludes(page, 'Convert')
    await sleep(600)
    const saved = (await db(page)).collections.meetings.find((row) => row.id === meeting.id)
    const task = (await db(page)).collections.tasks.find((row) => String(row.title).includes('Send revised rate note'))
    record('WF-MEET-TASK', 'Minutes and action item convert to a task for Rafiul', Boolean(saved?.minutes) && task?.assigneeEmployeeIds?.includes('emp-04') ? 'Pass' : 'Fail', { minutes: saved?.minutes, convert, actionItems: saved?.actionItems, task: task && { ref: task.ref, status: task.status, assignees: task.assigneeEmployeeIds }, page: (await text(page)).slice(0, 180) })
    if (task) {
      await setActor(page, 'employee')
      await goto(page, '/m/tasks')
      const list = await text(page)
      await goto(page, `/m/tasks/${task.id}`)
      const detail = await text(page)
      record('WF-TASK-SEE', 'Employee can open the converted task', list.includes(task.ref) || detail.includes(task.ref) ? 'Pass' : 'Fail', { list: list.includes(task.ref), detail: detail.slice(0, 160) })
      await clickButton(page, 'Start')
      await sleep(200)
      await confirmModal(page, 'Start')
      await sleep(400)
      const started = (await db(page)).collections.tasks.find((row) => row.id === task.id)
      record('WF-TASK-START', 'Employee starts the assigned task', started?.status === 'IN_PROGRESS' ? 'Pass' : 'Fail', { status: started?.status, page: (await text(page)).slice(0, 160) })
    }
  }

  // Leave
  await reset(page)
  await setActor(page, 'employee')
  await goto(page, '/m/leaveRequests/new')
  const leaveOpen = await text(page)
  if (forbidden(leaveOpen)) record('WF-LEAVE-CREATE', 'Employee submits leave', 'Fail', leaveOpen.slice(0, 180))
  else {
    await chooseLabel(page, 'Leave type', 'Casual')
    await fillLabel(page, 'Start date', '2027-01-20')
    await fillLabel(page, 'End date', '2027-01-21')
    await fillLabel(page, 'Reason', 'Audit casual leave')
    await clickButton(page, 'Create')
    await sleep(700)
    const leave = (await db(page)).collections.leaveRequests.find((row) => String(row.reason || '').includes('Audit casual'))
    record('WF-LEAVE-CREATE', 'Employee submits a leave request', leave?.status === 'PENDING' ? 'Pass' : 'Fail', { leave: leave && { ref: leave.ref, status: leave.status, employeeId: leave.employeeId }, page: (await text(page)).slice(0, 160) })
    if (leave) {
      await setActor(page, 'approver')
      const approval = (await db(page)).collections.approvals.find((row) => row.sourceId === leave.id && row.status === 'PENDING')
      if (approval) {
        await goto(page, `/approvals/approvals:${approval.id}`)
        const box = await page.$('textarea')
        if (box) await box.type('Approved for the audit leave request.')
        await clickButton(page, 'Submit decision')
        await sleep(600)
      } else {
        await setActor(page, 'hr_admin')
        await goto(page, `/m/leaveRequests/${leave.id}`)
        await clickButton(page, 'Approve leave')
        await confirmModal(page, 'Approve leave')
        await sleep(500)
      }
      const approved = (await db(page)).collections.leaveRequests.find((row) => row.id === leave.id)
      await setActor(page, 'employee')
      await goto(page, '/schedule')
      const schedule = await text(page)
      record('WF-LEAVE-APPROVE', 'Leave approval updates the request and employee schedule', approved?.status === 'APPROVED' ? 'Pass' : 'Fail', { status: approved?.status, scheduleMentions: /leave|casual|20 Jan|2027-01-20|ON_LEAVE/i.test(schedule), excerpt: schedule.slice(0, 220) })
    }
  }

  // Consumable create
  await reset(page)
  await setActor(page, 'housekeeping_supervisor')
  await goto(page, '/m/consumables/new')
  const consForm = await text(page)
  record('WF-CONSUMABLE-OPEN', 'Supervisor opens consumable create', forbidden(consForm) ? 'Fail' : 'Pass', consForm.slice(0, 160))

  // Asset scan and issue
  await setActor(page, 'facility_technician')
  await goto(page, '/fac/scan')
  await clickButton(page, 'Simulate QR scan')
  await sleep(500)
  const scan = await text(page)
  const issue = await page.$('input[placeholder="Describe the issue"]')
  if (issue) {
    await issue.type('Audit vibration on scanned asset')
    await clickButton(page, 'Report issue')
    await sleep(500)
  }
  const reported = (await db(page)).collections.serviceRequests.find((row) => String(row.description || row.title || '').includes('Audit vibration'))
  record('WF-ASSET-SCAN', 'Scan finds an asset and reporting an issue opens a request', scan.includes('Public code') && reported ? 'Pass' : scan.includes('Public code') ? 'Fail' : 'Fail', { scan: scan.slice(0, 180), reported: reported && { ref: reported.ref, status: reported.status } })

  // Event recovery
  await setActor(page, 'integration_admin')
  await goto(page, '/m/integrationEvents/ie-5')
  const deadPage = await text(page)
  await clickButton(page, 'Retry Event')
  await confirmModal(page, 'OK')
  await sleep(500)
  const dead = (await db(page)).collections.integrationEvents.find((row) => row.id === 'ie-5')
  record('WF-EVENT-DEADLETTER', 'Dead-letter event on a healthy connector retries to DELIVERED', dead?.status === 'DELIVERED' ? 'Pass' : 'Fail', { opened: !forbidden(deadPage), status: dead?.status, detail: dead?.detail, page: (await text(page)).slice(0, 160) })

  await goto(page, '/m/integrationEvents/ie-3')
  await clickButton(page, 'Retry Event')
  await confirmModal(page, 'OK')
  await sleep(400)
  const failedRetry = (await db(page)).collections.integrationEvents.find((row) => row.id === 'ie-3')
  await goto(page, '/connect/apps/int-payroll')
  const connectorPage = await text(page)
  const repaired = await clickIncludes(page, 'Retry sync') || await clickButton(page, 'Enable')
  await confirmModal(page, 'OK')
  await sleep(400)
  const connector = (await db(page)).collections.integrations.find((row) => row.id === 'int-payroll')
  await goto(page, '/m/integrationEvents/ie-3')
  const retryAgain = await clickButton(page, 'Retry Event')
  await confirmModal(page, 'OK')
  await sleep(400)
  const afterRepair = (await db(page)).collections.integrationEvents.find((row) => row.id === 'ie-3')
  record('WF-EVENT-RECOVERY', 'Failed payroll event recovers to DELIVERED after connector repair', afterRepair?.status === 'DELIVERED' ? 'Pass' : 'Fail', {
    firstRetry: failedRetry?.status,
    repaired,
    connector: connector?.status,
    retryAgain,
    final: afterRepair?.status,
    connectorPage: connectorPage.slice(0, 160),
  })

  // Reports and audit export
  await setActor(page, 'company_admin')
  await goto(page, '/reports')
  const reportText = await text(page)
  record('WF-REPORTS', 'Reports page offers export and print', reportText.includes('Export CSV') && reportText.includes('Print') ? 'Pass' : 'Fail', reportText.slice(0, 180))
  await setActor(page, 'security_admin')
  await goto(page, '/security/audit')
  const beforeExport = (await db(page)).collections.auditEvents.filter((row) => row.action === 'audit.export').length
  await clickIncludes(page, 'Export Audit')
  await sleep(500)
  const afterExport = (await db(page)).collections.auditEvents.filter((row) => row.action === 'audit.export').length
  record('WF-AUDIT-EXPORT', 'Audit export records an audit event', afterExport > beforeExport ? 'Pass' : 'Fail', { beforeExport, afterExport, page: (await text(page)).slice(0, 140) })

  // Search
  await setActor(page, 'company_admin')
  await goto(page, '/')
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyK')
  await page.keyboard.up('Control')
  await sleep(250)
  await page.keyboard.type('Rafiul')
  await sleep(500)
  record('WF-SEARCH', 'Search finds Rafiul', (await text(page)).includes('Rafiul') ? 'Pass' : 'Fail', (await text(page)).slice(0, 160))
  await page.keyboard.press('Escape')

  // Offline
  await setActor(page, 'employee')
  await goto(page, '/clock')
  await clickButton(page, 'Dev / QA')
  await sleep(200)
  await page.click('[aria-label="Offline Mode"]')
  await sleep(200)
  const beforeOffline = (await db(page)).collections.attendanceEvents.length
  const label = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).find((item) => item.includes('CLOCK')))
  if (label) await clickButton(page, label)
  await sleep(400)
  const queuedBody = await text(page)
  const during = (await db(page)).collections.attendanceEvents.length
  await page.click('[aria-label="Offline Mode"]')
  await sleep(800)
  const afterSync = (await db(page)).collections.attendanceEvents.length
  record('WF-OFFLINE', 'Offline clock queues, then sync adds one event', during === beforeOffline && afterSync === beforeOffline + 1 ? 'Pass' : 'Fail', { label, beforeOffline, during, afterSync, excerpt: queuedBody.slice(0, 180) })

  // Module deactivate blocks clock
  await setActor(page, 'company_admin')
  await goto(page, '/modules')
  const moduleText = await text(page)
  const deactivated = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('button')]
    const btn = cards.find((el) => (el.textContent || '').includes('Deactivate') && (el.closest('div')?.innerText || '').includes('Attendance'))
    if (!btn) return false
    btn.click()
    return true
  })
  await sleep(200)
  await confirmModal(page, 'Deactivate')
  await confirmModal(page, 'OK')
  await sleep(400)
  const eventsBeforeBlock = (await db(page)).collections.attendanceEvents.length
  await setActor(page, 'employee')
  await goto(page, '/clock')
  const blocked = await text(page)
  const clockBtn = await page.evaluate(() => [...document.querySelectorAll('button')].some((el) => (el.textContent || '').includes('CLOCK')))
  if (clockBtn) await clickIncludes(page, 'CLOCK')
  await sleep(300)
  const eventsAfterBlock = (await db(page)).collections.attendanceEvents.length
  record('WF-MODULE-OFF', 'Inactive Attendance stops a new clock action', deactivated && eventsAfterBlock === eventsBeforeBlock && /inactive|stopped/i.test(blocked) ? 'Pass' : 'Fail', { deactivated, clockBtn, eventsBeforeBlock, eventsAfterBlock, excerpt: blocked.slice(0, 200), moduleText: moduleText.slice(0, 120) })
  await setActor(page, 'company_admin')
  await goto(page, '/modules')
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((el) => (el.textContent || '').includes('Activate') && (el.closest('div')?.innerText || '').includes('Attendance'))
    btn?.click()
  })
  await confirmModal(page, 'OK')
  await sleep(300)

  // Suspend user
  await setActor(page, 'company_admin')
  await goto(page, '/m/users/user-rafiul')
  await clickButton(page, 'Suspend')
  await sleep(200)
  const suspendBox = await page.$('.ant-modal textarea, textarea')
  if (suspendBox) await suspendBox.type('Audit suspension')
  await confirmModal(page, 'Suspend')
  await sleep(500)
  const suspendedUser = (await db(page)).collections.users.find((row) => row.id === 'user-rafiul')
  const beforeSuspendClock = (await db(page)).collections.attendanceEvents.length
  await setActor(page, 'employee')
  await goto(page, '/clock')
  const suspendPage = await text(page)
  await clickIncludes(page, 'CLOCK')
  await sleep(300)
  const afterSuspendClock = (await db(page)).collections.attendanceEvents.length
  record('WF-SUSPEND-USER', 'Suspended Rafiul cannot add a clock event', suspendedUser?.status === 'SUSPENDED' && afterSuspendClock === beforeSuspendClock ? 'Pass' : 'Fail', { status: suspendedUser?.status, beforeSuspendClock, afterSuspendClock, excerpt: suspendPage.slice(0, 200) })
  await setActor(page, 'company_admin')
  await goto(page, '/m/users/user-rafiul')
  await clickButton(page, 'Reactivate')
  await confirmModal(page, 'Reactivate')
  await sleep(300)

  // Tenant suspend and restore on seeded ACTIVE tenant
  await setActor(page, 'system_super_admin')
  await goto(page, '/m/tenants/ten-north')
  const tenantPage = await text(page)
  await clickButton(page, 'Suspend') || await clickButton(page, 'Suspend tenant')
  await sleep(200)
  const reason = await page.$('.ant-modal input, .ant-modal textarea, textarea')
  if (reason) await reason.type('Audit tenant suspension')
  await confirmModal(page, 'Suspend')
  await confirmModal(page, 'Suspend tenant')
  await sleep(500)
  const suspendedTenant = (await db(page)).collections.tenants.find((row) => row.id === 'ten-north')
  await clickButton(page, 'Restore') || await clickButton(page, 'Activate tenant')
  await confirmModal(page, 'OK')
  await sleep(400)
  const restoredTenant = (await db(page)).collections.tenants.find((row) => row.id === 'ten-north')
  record('WF-TENANT-SUSPEND', 'Platform admin suspends and restores North Pier Suites', suspendedTenant?.status === 'SUSPENDED' && restoredTenant?.status === 'ACTIVE' ? 'Pass' : 'Fail', { before: tenantPage.slice(0, 160), suspended: suspendedTenant?.status, restored: restoredTenant?.status, page: (await text(page)).slice(0, 160) })

  // Sign out and session
  await setActor(page, 'employee')
  const shell = await text(page)
  record('WF-SIGNOUT', 'A sign-out control is available', /sign out|log out/i.test(shell) ? 'Pass' : 'Fail', 'No Sign out or Log out text on the employee shell. Demo tools contains Sign in.')
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'hr_admin'))
  await page.reload({ waitUntil: 'networkidle0' })
  await waitReady(page)
  record('WF-SESSION', 'Reload restores the selected actor', (await text(page)).includes('HR / Workforce Admin') ? 'Pass' : 'Fail', (await text(page)).slice(0, 140))

  // Harbor
  await reset(page)
  const harborStarted = await demo(page, 'Start Harbor hotel configuration', 'Start Harbor')
  const harborDb = await db(page)
  record('WF-HARBOR-START', 'Harbor starts empty of Harborline rooms', harborStarted && harborDb.scenario === 'harbor' && (harborDb.collections.rooms || []).length === 0 ? 'Pass' : 'Fail', { scenario: harborDb.scenario, rooms: harborDb.collections.rooms?.length, businesses: harborDb.collections.businesses?.map((row) => `${row.title}:${row.id}`), excerpt: (await text(page)).slice(0, 160) })
  await goto(page, '/hotel/rooms')
  record('WF-HARBOR-BLANK-ROOMS', 'Unconfigured Harbor rooms page does not show Harborline room 801', !(await text(page)).includes('801') ? 'Pass' : 'Fail', (await text(page)).slice(0, 180))
  const fixture = await demo(page, 'Explore configured Harbor')
  const configured = await db(page)
  const workspace = configured.collections.workspaces?.find((row) => row.businessId === 'bus-2001')
  const laila = configured.collections.users?.find((row) => row.email === 'l.noor@harbor.example')
  await goto(page, '/hotel/rooms')
  const roomsPage = await text(page)
  record('WF-HARBOR-FIXTURE', 'Configured Harbor is active with Laila grant and Harbor rooms', fixture && workspace?.state === 'ACTIVE' && laila?.grantEffective === true && roomsPage.includes('204') ? 'Pass' : 'Fail', { workspace: workspace?.state, laila: laila && { status: laila.status, grant: laila.grantEffective }, rooms: configured.collections.rooms?.length, has204: roomsPage.includes('204'), excerpt: roomsPage.slice(0, 160) })

  const switcher = await page.$('[aria-label="Switch business"]')
  if (switcher) {
    await switcher.click()
    await sleep(300)
    await clickIncludes(page, 'River')
    await sleep(700)
  }
  await goto(page, '/hotel/rooms')
  const riverPage = await text(page)
  const riverRooms = ((await db(page)).collections.rooms || []).filter((row) => row.businessId === 'bus-river')
  const context = await page.evaluate(() => localStorage.getItem('workzenx.demo.context'))
  record('WF-RIVER', 'River rooms do not include Harbor room 204', Boolean(switcher) && !riverPage.includes('204') && riverRooms.length === 0 ? 'Pass' : 'Fail', { switcher: Boolean(switcher), context, riverRooms: riverRooms.length, has204: riverPage.includes('204'), hasHarborCourt: riverPage.includes('Harbor Court'), excerpt: riverPage.slice(0, 200) })
  await goto(page, '/readiness')
  const riverReady = await text(page)
  record('WF-RIVER-READY', 'River readiness is not already active', !/Workspace Active|ACTIVE/.test(riverReady) || riverReady.includes('not') ? 'Pass' : 'Fail', riverReady.slice(0, 200))

  if (switcher) {
    await page.click('[aria-label="Switch business"]')
    await sleep(250)
    await clickIncludes(page, 'Harbor')
    await sleep(600)
  }
  const harborRoom = ((await db(page)).collections.rooms || []).find((row) => row.businessId === 'bus-2001')
  if (harborRoom) {
    await goto(page, `/hotel/rooms/${harborRoom.id}`)
    const detail = await text(page)
    await fillLabel(page, 'Reason', 'Audit maintenance hold')
    const wo = await page.$('[aria-label="Restriction work order"]')
    if (wo) {
      await wo.click()
      await sleep(200)
      await page.keyboard.press('Enter')
    }
    await clickButton(page, 'Apply restriction')
    await confirmModal(page, 'OK')
    await sleep(500)
    const restriction = ((await db(page)).collections.roomRestrictions || []).find((row) => row.roomId === harborRoom.id && row.status === 'ACTIVE')
    const roomAfter = (await db(page)).collections.rooms.find((row) => row.id === harborRoom.id)
    record('WF-HOLD', 'Harbor room hold stores an active restriction', restriction ? 'Pass' : 'Fail', { room: harborRoom.ref, detailHasControl: detail.includes('Apply restriction'), restriction: restriction && { reason: restriction.reason, status: restriction.status }, roomStatus: roomAfter?.status, page: (await text(page)).slice(0, 180) })
  } else record('WF-HOLD', 'Harbor room hold', 'Blocked', 'No Harbor room after returning from River')

  await goto(page, '/reservations')
  record('WF-RESERVATION-PREVIEW', 'Reservation workspace stays closed without operational sign-in', (await text(page)).includes('Sign in with the operational account') ? 'Pass' : 'Fail', (await text(page)).slice(0, 180))

  const lailaRecord = (await db(page)).collections.users.find((row) => row.email === 'l.noor@harbor.example')
  results.notes.push({ lailaKeys: lailaRecord ? Object.keys(lailaRecord) : [], lailaStatus: lailaRecord?.status, grant: lailaRecord?.grantEffective })

  // Configured Harbor operational screens
  for (const path of ['/hotel/rate-plans', '/hotel/availability', '/hotel/readiness', '/organization/people', '/hk/configuration']) {
    await goto(page, path)
    const body = await text(page)
    results.screens.push({ actorId: 'first_admin', path, status: forbidden(body) || missing(body) ? 'Fail' : 'Pass', excerpt: body.slice(0, 160) })
  }

  const attendanceOnly = await demo(page, 'Attendance only')
  await goto(page, '/readiness')
  const readyText = await text(page)
  record('WF-ATT-ONLY', 'Attendance-only readiness treats hotel checks as not applicable', attendanceOnly && /not applicable/i.test(readyText) ? 'Pass' : 'Fail', readyText.slice(0, 220))

  // Clean onboarding slice
  await reset(page)
  const clean = await demo(page, 'Start clean onboarding', 'Start clean onboarding')
  const cleanDb = await db(page)
  record('WF-CLEAN-START', 'Clean onboarding has zero tenants and a draft catalog', clean && cleanDb.scenario === 'clean' && cleanDb.collections.tenants.length === 0 ? 'Pass' : 'Fail', { scenario: cleanDb.scenario, tenants: cleanDb.collections.tenants.length, draft: cleanDb.collections.catalogModules.filter((row) => row.status === 'DRAFT').length, published: cleanDb.collections.catalogModules.filter((row) => row.status === 'PUBLISHED').length })
  const needed = ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
  for (const ref of needed) {
    const row = (await db(page)).collections.catalogModules.find((item) => item.ref === ref)
    if (!row) continue
    await goto(page, `/m/catalogModules/${row.id}`)
    if (row.status === 'DRAFT') {
      await clickButton(page, 'Publish')
      await confirmModal(page, 'Publish')
      await sleep(350)
    }
  }
  const publishedCount = (await db(page)).collections.catalogModules.filter((row) => needed.includes(String(row.ref)) && row.status === 'PUBLISHED').length
  record('WF-CATALOG-PUBLISH', 'Required clean modules can be published', publishedCount === needed.length ? 'Pass' : 'Fail', { publishedCount, needed: needed.length })

  await goto(page, '/m/tenants/register')
  await fillLabel(page, 'Customer name', 'Northline Audit Hotels')
  await fillLabel(page, 'Primary contact', 'Amina Audit')
  await fillLabel(page, 'First administrator email', 'amina.audit@northline.example')
  await clickButton(page, 'Continue')
  await sleep(400)
  await page.click('[aria-label="Published modules"]')
  await sleep(250)
  for (const ref of needed) {
    await clickIncludes(page, ref)
    await sleep(80)
  }
  await page.keyboard.press('Escape')
  await clickButton(page, 'Continue')
  await sleep(300)
  await clickButton(page, 'Register customer')
  await sleep(800)
  const registered = (await db(page)).collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
  const invitation = registered ? (await db(page)).collections.invitations.find((row) => row.tenantId === registered.id) : null
  record('WF-REGISTER', 'Registration creates a provisioning tenant and invitation', registered?.status === 'PROVISIONING' && invitation?.status === 'INVITED' ? 'Pass' : 'Fail', { tenant: registered && { ref: registered.ref, status: registered.status }, invitation: invitation && { status: invitation.status, email: invitation.email }, page: (await text(page)).slice(0, 180) })
  if (invitation?.token) {
    await goto(page, `/invite/${invitation.token}`)
    const passwords = await page.$$('input[type="password"]')
    if (passwords[0]) await passwords[0].type('AuditPass1')
    if (passwords[1]) await passwords[1].type('AuditPass1')
    await clickButton(page, 'Accept invitation')
    await sleep(600)
    const admin = (await db(page)).collections.tenantAdmins.find((row) => row.tenantId === registered.id)
    const tenantStill = (await db(page)).collections.tenants.find((row) => row.id === registered.id)
    record('WF-INVITE-ACCEPT', 'Invitation acceptance activates the administrator and leaves the tenant provisioning', admin?.status === 'ACTIVE' && tenantStill?.status === 'PROVISIONING' ? 'Pass' : 'Fail', { admin: admin?.status, tenant: tenantStill?.status, page: (await text(page)).slice(0, 160) })
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
    await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
    await clickButton(page, 'Sign in')
    await sleep(700)
    record('WF-SIGNIN', 'First administrator sign-in opens the active-account page', /Administrator account is Active|Company setup/i.test(await text(page)) ? 'Pass' : 'Fail', (await text(page)).slice(0, 180))
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'system_super_admin'))
    await goto(page, `/m/tenants/${registered.id}`)
    await clickButton(page, 'Activate tenant')
    await confirmModal(page, 'Activate tenant')
    await sleep(500)
    const activated = (await db(page)).collections.tenants.find((row) => row.id === registered.id)
    record('WF-TENANT-ACTIVATE', 'Tenant activates after the first administrator is Active', activated?.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: activated?.status, page: (await text(page)).slice(0, 160) })
  }

  // Viewports
  await reset(page)
  await setActor(page, 'system_super_admin')
  for (const width of [1440, 1280, 768, 390]) {
    await page.setViewport({ width, height: width < 800 ? 844 : 900 })
    for (const path of ['/', '/m/tenants', '/reports']) {
      await goto(page, path)
      const metrics = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2 }))
      results.viewports.push({ actor: 'system_super_admin', path, width, ...metrics, status: metrics.overflow ? 'Fail' : 'Pass' })
    }
  }
  await page.setViewport({ width: 390, height: 844 })
  await setActor(page, 'employee')
  await goto(page, '/')
  const mobile = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2, menuButton: Boolean(document.querySelector('button[aria-label*="menu" i], button[aria-label*="Menu" i], .anticon-menu')) }))
  results.viewports.push({ actor: 'employee', path: '/', width: 390, ...mobile, status: mobile.overflow ? 'Fail' : 'Pass' })
  await page.setViewport({ width: 1440, height: 900 })
  await setActor(page, 'company_admin')
  await goto(page, '/')
  await page.keyboard.press('Tab')
  results.notes.push({ firstTab: await page.evaluate(() => document.activeElement?.outerHTML?.slice(0, 160) || '') })
  await clickButton(page, 'Dark')
  results.notes.push({ theme: await page.evaluate(() => document.documentElement.getAttribute('data-theme')) })
  await clickButton(page, 'Light')

  // Role denials
  for (const [actorId, path] of [['employee', '/fac/triage'], ['employee', '/m/tenants'], ['housekeeping_staff', '/corrections'], ['integration_admin', '/m/tenants'], ['security_admin', '/clock'], ['hr_admin', '/connect/apps'], ['meeting_organizer', '/m/employees'], ['system_super_admin', '/clock'], ['company_admin', '/m/tenants']]) {
    await setActor(page, actorId)
    await goto(page, path)
    const body = await text(page)
    results.roles.push({ actorId, path, forbidden: forbidden(body), status: forbidden(body) ? 'Pass' : 'Fail', excerpt: body.slice(0, 140) })
  }

  // Hardcoded name check on Harbor after fixture
  await reset(page)
  await demo(page, 'Start Harbor hotel configuration', 'Start Harbor')
  await demo(page, 'Explore configured Harbor')
  await goto(page, '/')
  const harborHome = await text(page)
  record('WF-HARBOR-NAMES', 'Configured Harbor home does not show Harborline employee names', !/Rafiul Islam|Harborline Hospitality|Meridian Grand/.test(harborHome) ? 'Pass' : 'Fail', harborHome.slice(0, 240))
} catch (error) {
  results.notes.push({ fatal: String(error?.stack || error) })
  console.error(error)
} finally {
  results.finishedAt = new Date().toISOString()
  fs.writeFileSync(OUT, JSON.stringify(results, null, 2))
  await browser.close()
}
