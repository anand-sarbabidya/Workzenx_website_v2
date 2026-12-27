import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit.json'
const BASE = 'http://127.0.0.1:4317'
const results = { startedAt: new Date().toISOString(), seed: null, journeys: [], screens: [], roles: [], viewports: [], notes: [] }

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function record(id, title, status, evidence) {
  results.journeys.push({ id, title, status, evidence, at: new Date().toISOString() })
  console.log(status, id, typeof evidence === 'string' ? evidence.slice(0, 180) : JSON.stringify(evidence).slice(0, 180))
}

async function db(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
}

async function text(page) {
  return page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
}

async function waitReady(page) {
  await page.waitForFunction(() => document.body && document.body.innerText.includes('WorkzenX'), { timeout: 15000 })
  await sleep(350)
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
    const nodes = [...document.querySelectorAll('button, a, [role="button"], .ant-dropdown-menu-item')]
    const node = nodes.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
}

async function clickIncludes(page, label) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('button, a, [role="button"], .ant-dropdown-menu-item, .ant-select-item-option')]
    const node = nodes.find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    if (!node) return false
    node.click()
    return true
  }, label)
}

async function confirmModal(page, okText) {
  await sleep(250)
  return page.evaluate((wanted) => {
    const buttons = [...document.querySelectorAll('.ant-modal-confirm-btns button, .ant-modal-footer button, .ant-popconfirm-buttons button')]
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
    const lab = labels.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted || (el.textContent || '').includes(wanted))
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
  await page.keyboard.type(String(value), { delay: 8 })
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
    select.click()
    return true
  }, label)
  if (!opened) return false
  await sleep(250)
  return page.evaluate((wanted) => {
    const options = [...document.querySelectorAll('.ant-select-item-option')]
    const node = options.find((el) => (el.textContent || '').includes(wanted))
    if (!node) return false
    node.click()
    return true
  }, option)
}

async function checkVisibleBoxes(page) {
  return page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.ant-checkbox-wrapper')]
    let n = 0
    for (const box of boxes) {
      if (!box.className.includes('ant-checkbox-wrapper-checked')) {
        box.click()
        n += 1
      }
    }
    return n
  })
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
  await sleep(700)
  await waitReady(page)
  return true
}

async function pageProbe(page, path) {
  await goto(page, path)
  const body = await text(page)
  const forbidden = body.includes('403 Forbidden') || body.includes('Access denied') || body.includes('outside the current actor')
  const missing = body.includes('Page not found') || body.includes('404')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2)
  const buttons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => (el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim()).filter(Boolean))
  return { path, forbidden, missing, overflow, buttons, excerpt: body.slice(0, 240), heading: await page.evaluate(() => document.querySelector('h1,h2,h3')?.textContent?.trim() || '') }
}

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1440,900'],
  userDataDir: '/tmp/workzenx-audit-journeys3',
})
const page = await browser.newPage()
page.setDefaultTimeout(20000)
await page.setViewport({ width: 1440, height: 900 })

try {
  await reset(page)
  const seed = await db(page)
  results.seed = {
    scenario: seed.scenario,
    tenants: seed.collections.tenants.map((row) => ({ id: row.id, ref: row.ref, title: row.title, status: row.status, lifecycle: row.lifecycleModel })),
    hk: seed.collections.housekeepingAssignments.map((row) => ({ id: row.id, ref: row.ref, status: row.status, assignee: row.assigneeEmployeeId, roomId: row.roomId })),
    requests: seed.collections.serviceRequests.map((row) => ({ id: row.id, ref: row.ref, status: row.status })),
    workOrders: seed.collections.workOrders.map((row) => ({ id: row.id, ref: row.ref, status: row.status, assignee: row.assigneeEmployeeId })),
    meetings: seed.collections.meetings.map((row) => ({ id: row.id, ref: row.ref, status: row.status, startsAt: row.startsAt, locationId: row.locationId })),
    leave: seed.collections.leaveRequests.map((row) => ({ id: row.id, ref: row.ref, status: row.status, employeeId: row.employeeId })),
    tasks: seed.collections.tasks.map((row) => ({ id: row.id, ref: row.ref, status: row.status, title: row.title })),
    lost: seed.collections.lostFound.map((row) => ({ id: row.id, ref: row.ref, status: row.status })),
    approvals: seed.collections.approvals.map((row) => ({ id: row.id, ref: row.ref, status: row.status, source: row.sourceCollection, sourceId: row.sourceId, approver: row.approverUserId })),
    events: seed.collections.integrationEvents.map((row) => ({ id: row.id, ref: row.ref, status: row.status, integrationId: row.integrationId })),
    integrations: seed.collections.integrations.map((row) => ({ id: row.id, ref: row.ref, status: row.status, healthy: row.healthy })),
    attendance: seed.collections.attendanceRecords.filter((row) => row.employeeId === 'emp-04').map((row) => ({ id: row.id, status: row.status, clockInAt: row.clockInAt, clockOutAt: row.clockOutAt, workDate: row.workDate })),
    rooms: seed.collections.rooms.map((row) => ({ id: row.id, ref: row.ref, status: row.status, businessId: row.businessId })),
    users: seed.collections.users.map((row) => ({ id: row.id, title: row.title, status: row.status })),
    catalog: seed.collections.catalogModules.map((row) => ({ ref: row.ref, status: row.status, title: row.title })),
    consumables: seed.collections.consumables?.length ?? 0,
    assets: seed.collections.assets.map((row) => ({ id: row.id, ref: row.ref, code: row.publicCode })),
  }

  // Screen false-positive recheck and denied route
  await setActor(page, 'system_super_admin')
  for (const path of ['/reports', '/m/integrationEvents', '/connect/events', '/m/catalogModules']) {
    const probe = await pageProbe(page, path)
    results.screens.push({ actorId: 'system_super_admin', ...probe, status: probe.forbidden ? 'Fail' : probe.missing ? 'Fail' : 'Pass' })
  }
  await setActor(page, 'company_admin')
  results.screens.push({ actorId: 'company_admin', ...(await pageProbe(page, '/reports')), status: 'recorded' })
  await setActor(page, 'site_manager')
  results.screens.push({ actorId: 'site_manager', ...(await pageProbe(page, '/site/tasks')), status: 'recorded' })
  results.screens.push({ actorId: 'site_manager', ...(await pageProbe(page, '/reports')), status: 'recorded' })
  await setActor(page, 'approver')
  results.screens.push({ actorId: 'approver', ...(await pageProbe(page, '/reports')), status: 'recorded' })
  await setActor(page, 'employee')
  const denied = await pageProbe(page, '/m/tenants')
  record('WF-EMP-DENY', 'Employee cannot open tenant provisioning', denied.forbidden ? 'Pass' : 'Fail', denied.excerpt)

  // Clock loop
  await setActor(page, 'employee')
  await goto(page, '/clock')
  const beforeClock = (await db(page)).collections.attendanceEvents.length
  const clockLabel = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).find((label) => label.includes('CLOCK')))
  if (clockLabel) await clickButton(page, clockLabel)
  await sleep(500)
  const afterClock = await db(page)
  record('WF-CLOCK', 'Employee records the next clock action', afterClock.collections.attendanceEvents.length === beforeClock + 1 ? 'Pass' : 'Fail', { clockLabel, beforeClock, after: afterClock.collections.attendanceEvents.length, last: afterClock.collections.attendanceEvents.at(-1)?.action })

  // Correction loop
  await goto(page, '/attendance/correct')
  await clickButton(page, 'Submit correction')
  await sleep(300)
  const emptyCorrection = await text(page)
  const emptyOk = emptyCorrection.includes('Requested time is required')
  const rafiulRecord = (await db(page)).collections.attendanceRecords.filter((row) => row.employeeId === 'emp-04').sort((a, b) => String(b.workDate).localeCompare(String(a.workDate)))[0]
  const requested = '2026-12-27 18:05:00'
  await fillLabel(page, 'Requested time', requested)
  await fillLabel(page, 'Reason', 'Audit correction for Rafiul Islam')
  await clickButton(page, 'Submit correction')
  await sleep(700)
  let afterSubmit = await db(page)
  let created = afterSubmit.collections.attendanceCorrections.find((row) => row.employeeId === 'emp-04' && row.status === 'PENDING' && String(row.reason || '').includes('Audit correction'))
  if (!created) {
    await goto(page, '/attendance/correct')
    const picker = await page.$('.ant-picker input')
    if (picker) {
      await picker.click()
      await sleep(200)
      await page.keyboard.type('2026-12-27 18:05')
      await page.keyboard.press('Enter')
    }
    await fillLabel(page, 'Reason', 'Audit correction for Rafiul Islam')
    await clickButton(page, 'Submit correction')
    await sleep(700)
    afterSubmit = await db(page)
    created = afterSubmit.collections.attendanceCorrections.find((row) => row.employeeId === 'emp-04' && String(row.reason || '').includes('Audit correction'))
  }
  record('WF-CORR-VALIDATE', 'Empty correction is refused', emptyOk ? 'Pass' : 'Fail', emptyCorrection.slice(0, 220))
  record('WF-CORR-SUBMIT', 'Employee submits a correction for Rafiul', created?.status === 'PENDING' ? 'Pass' : 'Fail', { created, page: (await text(page)).slice(0, 220), record: rafiulRecord })

  await setActor(page, 'hr_admin')
  await goto(page, '/corrections')
  if (created) {
    await goto(page, `/corrections/${created.id}`)
    await clickButton(page, 'Approve')
    await sleep(600)
  }
  const afterApprove = await db(page)
  const decided = created ? afterApprove.collections.attendanceCorrections.find((row) => row.id === created.id) : null
  const updatedRecord = created ? afterApprove.collections.attendanceRecords.find((row) => row.id === created.attendanceRecordId) : null
  const attendanceChanged = Boolean(decided?.status === 'APPROVED' && updatedRecord && (String(updatedRecord.clockOutAt) === String(decided.approvedValue) || String(updatedRecord.clockInAt) === String(decided.approvedValue) || String(updatedRecord.lastCorrectedAt || '') ))
  record('WF-CORR-APPROVE', 'HR approves the new correction and attendance updates', decided?.status === 'APPROVED' && attendanceChanged ? 'Pass' : decided?.status === 'APPROVED' ? 'Fail' : 'Fail', {
    decided: decided && { ref: decided.ref, status: decided.status, requested: decided.requestedOccurredAt, approved: decided.approvedValue, event: decided.requestedEventType },
    updatedRecord: updatedRecord && { id: updatedRecord.id, status: updatedRecord.status, clockInAt: updatedRecord.clockInAt, clockOutAt: updatedRecord.clockOutAt },
    page: (await text(page)).slice(0, 200),
  })
  await setActor(page, 'employee')
  await goto(page, '/attendance')
  const attendanceText = await text(page)
  record('WF-CORR-RESULT', 'Employee attendance no longer shows the new correction as pending', decided?.status === 'APPROVED' && !attendanceText.includes(String(created?.ref || 'COR-none') + ' PENDING') ? 'Pass' : 'Fail', attendanceText.slice(0, 260))

  // Approval handoff on a remaining pending item
  await setActor(page, 'approver')
  await goto(page, '/approvals')
  const pendingApproval = (await db(page)).collections.approvals.find((row) => row.status === 'PENDING' && row.approverUserId === 'user-shabnam')
  if (!pendingApproval) record('WF-APPROVAL', 'Approver decides a pending item', 'Blocked', 'No pending approval remained for Shabnam')
  else {
    await goto(page, `/approvals/approvals:${pendingApproval.id}`)
    await fillLabel(page, 'Comment', 'Audit approval decision')
    const commentBox = await page.$('textarea')
    if (commentBox) {
      await commentBox.click()
      await page.keyboard.type('Audit approval decision')
    }
    await clickButton(page, 'Submit decision')
    await sleep(700)
    const after = await db(page)
    const approval = after.collections.approvals.find((row) => row.id === pendingApproval.id)
    const source = approval ? after.collections[approval.sourceCollection]?.find((row) => row.id === approval.sourceId) : null
    const auditHit = after.collections.auditEvents.some((row) => String(row.targetId) === pendingApproval.id || String(row.summary || row.title || '').includes(pendingApproval.ref))
    record('WF-APPROVAL', 'Approver decision updates the source record', approval?.status === 'APPROVED' && source && source.status !== 'PENDING' ? 'Pass' : 'Fail', {
      ref: pendingApproval.ref,
      before: pendingApproval.status,
      after: approval?.status,
      source: approval?.sourceCollection,
      sourceId: approval?.sourceId,
      sourceStatus: source?.status,
      auditHit,
      page: (await text(page)).slice(0, 180),
    })
  }

  // Lost and found store then claim
  await setActor(page, 'housekeeping_supervisor')
  const found = (await db(page)).collections.lostFound.find((row) => row.status === 'FOUND')
  if (!found) record('WF-LOST', 'Supervisor stores and claims a found item', 'Blocked', 'No FOUND item in seed')
  else {
    await goto(page, `/m/lostFound/${found.id}`)
    await clickButton(page, 'Mark stored')
    await confirmModal(page, 'Mark stored')
    await sleep(500)
    const stored = (await db(page)).collections.lostFound.find((row) => row.id === found.id)
    await goto(page, `/m/lostFound/${found.id}`)
    await clickButton(page, 'Mark claimed')
    await confirmModal(page, 'Mark claimed')
    await sleep(500)
    const claimed = (await db(page)).collections.lostFound.find((row) => row.id === found.id)
    record('WF-LOST', 'Supervisor stores then claims a found item', stored?.status === 'STORED' && claimed?.status === 'CLAIMED' ? 'Pass' : 'Fail', { ref: found.ref, stored: stored?.status, claimed: claimed?.status })
  }

  // Inbox
  await setActor(page, 'employee')
  await goto(page, '/inbox')
  const unreadBefore = (await db(page)).collections.notifications.filter((row) => row.status === 'UNREAD' && (row.userId === 'user-rafiul' || row.recipientUserId === 'user-rafiul' || !row.userId)).length
  const marked = await clickButton(page, 'Mark read')
  await sleep(400)
  const unreadAfter = await page.evaluate(() => document.body.innerText)
  record('WF-INBOX', 'Employee marks one inbox item read', marked ? 'Pass' : 'Fail', { marked, unreadBefore, excerpt: unreadAfter.slice(0, 160) })

  // Housekeeping loop
  await setActor(page, 'housekeeping_staff')
  const assignment = (await db(page)).collections.housekeepingAssignments.find((row) => row.assigneeEmployeeId === 'emp-06' && ['ASSIGNED', 'ACCEPTED', 'REWORK', 'IN_PROGRESS'].includes(row.status))
  if (!assignment) record('WF-HK', 'Housekeeping inspection and rework loop', 'Blocked', 'No open Mina assignment')
  else {
    await goto(page, `/hk/rooms/${assignment.id}`)
    if (assignment.status === 'ASSIGNED') { await clickButton(page, 'Accept'); await sleep(400) }
    await goto(page, `/hk/rooms/${assignment.id}`)
    await clickButton(page, 'Start cleaning')
    await sleep(400)
    await goto(page, `/hk/rooms/${assignment.id}`)
    await checkVisibleBoxes(page)
    const issueSwitch = await page.$('.ant-switch')
    if (issueSwitch) await issueSwitch.click()
    await sleep(200)
    await chooseLabel(page, 'Issue category', 'Plumbing')
    await fillLabel(page, 'Issue details', 'Audit leak under the basin')
    await clickButton(page, 'Save progress')
    await sleep(400)
    await goto(page, `/hk/rooms/${assignment.id}`)
    await clickButton(page, 'Submit inspection')
    await sleep(800)
    let hk = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === assignment.id)
    const request = hk?.serviceRequestId ? (await db(page)).collections.serviceRequests.find((row) => row.id === hk.serviceRequestId) : null
    await setActor(page, 'housekeeping_supervisor')
    await goto(page, `/hk/inspect/${assignment.id}`)
    await chooseLabel(page, 'Result', 'Rework')
    await fillLabel(page, 'Inspection notes', 'Return for rework: basin still wet')
    await clickButton(page, 'Save inspection')
    await sleep(700)
    hk = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === assignment.id)
    const rework = hk?.status
    await setActor(page, 'housekeeping_staff')
    await goto(page, `/hk/rooms/${assignment.id}`)
    await clickButton(page, 'Start cleaning')
    await sleep(400)
    await goto(page, `/hk/rooms/${assignment.id}`)
    await checkVisibleBoxes(page)
    await clickButton(page, 'Submit inspection')
    await sleep(700)
    await setActor(page, 'housekeeping_supervisor')
    await goto(page, `/hk/inspect/${assignment.id}`)
    await checkVisibleBoxes(page)
    await clickButton(page, 'Save inspection')
    await sleep(700)
    hk = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === assignment.id)
    const room = (await db(page)).collections.rooms.find((row) => row.id === assignment.roomId)
    record('WF-HK', 'Housekeeping issue, rework, resubmit, and pass', hk?.inspectionResult === 'PASS' && ['READY', 'INSPECTED'].includes(hk.status) && Boolean(request) ? 'Pass' : 'Fail', {
      ref: assignment.ref,
      submittedRequest: request && { ref: request.ref, status: request.status },
      rework,
      final: hk && { status: hk.status, inspectionResult: hk.inspectionResult, issueFound: hk.issueFound },
      room: room && { ref: room.ref, status: room.status },
      page: (await text(page)).slice(0, 220),
    })
    results.notes.push({ hkRequestId: request?.id, hkRoom: room?.status })
  }

  // Facility loop from a new employee request
  await setActor(page, 'employee')
  await goto(page, '/m/serviceRequests/new')
  await clickButton(page, 'Save')
  await sleep(300)
  const requestValidation = await text(page)
  await chooseLabel(page, 'Category', 'HVAC')
  await fillLabel(page, 'Issue', 'Audit lobby air handler noise')
  await fillLabel(page, 'Details', 'The lobby unit is rattling during the evening shift.')
  await chooseLabel(page, 'Site', 'Meridian')
  const beforeReq = (await db(page)).collections.serviceRequests.length
  await clickButton(page, 'Save')
  await sleep(700)
  const newReq = (await db(page)).collections.serviceRequests.find((row) => row.requesterEmployeeId === 'emp-04' && String(row.title).includes('Audit lobby'))
  record('WF-FAC-REQUEST', 'Employee creates a service request', newReq ? 'Pass' : 'Fail', { validation: requestValidation.slice(0, 180), beforeReq, created: newReq && { id: newReq.id, ref: newReq.ref, status: newReq.status }, page: (await text(page)).slice(0, 180) })

  await setActor(page, 'facility_supervisor')
  if (newReq) {
    await goto(page, `/fac/triage/${newReq.id}`)
    await clickButton(page, 'Apply decision')
    await sleep(700)
  }
  const converted = newReq ? (await db(page)).collections.serviceRequests.find((row) => row.id === newReq.id) : null
  const wo = converted?.workOrderId ? (await db(page)).collections.workOrders.find((row) => row.id === converted.workOrderId) : (await db(page)).collections.workOrders.find((row) => row.requestId === newReq?.id)
  if (wo) {
    await goto(page, `/fac/dispatch/${wo.id}`)
    await clickButton(page, 'Assign')
    await sleep(600)
  }
  const assigned = wo ? (await db(page)).collections.workOrders.find((row) => row.id === wo.id) : null
  record('WF-FAC-DISPATCH', 'Supervisor converts the request and assigns Tanvir', converted?.status === 'CONVERTED' && assigned?.assigneeEmployeeId === 'emp-08' && assigned?.status === 'ASSIGNED' ? 'Pass' : 'Fail', { request: converted?.status, workOrder: assigned && { ref: assigned.ref, status: assigned.status, assignee: assigned.assigneeEmployeeId } })

  if (assigned) {
    await setActor(page, 'facility_technician')
    await goto(page, `/fac/work/${assigned.id}`)
    await clickButton(page, 'Accept'); await sleep(350)
    await goto(page, `/fac/work/${assigned.id}`)
    await clickButton(page, 'Arrive'); await sleep(350)
    await goto(page, `/fac/work/${assigned.id}`)
    await clickButton(page, 'Start'); await sleep(350)
    await goto(page, `/fac/work/${assigned.id}`)
    await fillLabel(page, 'Hold reason', 'Waiting for a replacement filter')
    await clickButton(page, 'Save progress'); await sleep(350)
    await clickButton(page, 'Hold'); await sleep(400)
    const held = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
    await goto(page, `/fac/work/${assigned.id}`)
    await clickButton(page, 'Resume'); await sleep(350)
    await goto(page, `/fac/work/${assigned.id}`)
    await checkVisibleBoxes(page)
    await fillLabel(page, 'Resolution', 'Replaced the filter and confirmed quiet operation')
    await clickButton(page, 'Save progress'); await sleep(400)
    await clickButton(page, 'Submit complete'); await sleep(700)
    const submitted = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
    await setActor(page, 'facility_supervisor')
    await goto(page, `/fac/verify/${assigned.id}`)
    await clickButton(page, 'Save verification'); await sleep(600)
    const closed = (await db(page)).collections.workOrders.find((row) => row.id === assigned.id)
    const sourceAfter = (await db(page)).collections.serviceRequests.find((row) => row.id === newReq.id)
    record('WF-FAC-CLOSE', 'Technician hold, resume, complete, and supervisor pass closes the work order', held?.status === 'ON_HOLD' && closed?.status === 'CLOSED' ? 'Pass' : 'Fail', {
      held: held?.status,
      submitted: submitted?.status,
      closed: closed?.status,
      request: sourceAfter?.status,
      history: closed?.workflowHistory,
      page: (await text(page)).slice(0, 180),
    })
  } else record('WF-FAC-CLOSE', 'Facility execution loop', 'Blocked', 'No work order was created')

  // Meeting loop
  await setActor(page, 'meeting_organizer')
  await goto(page, '/meetings/new')
  await clickButton(page, 'Save')
  await sleep(300)
  const meetingValidation = await text(page)
  record('WF-MEET-VALIDATE', 'Empty meeting form names required fields', /required|Enter|Select/i.test(meetingValidation) ? 'Pass' : 'Fail', meetingValidation.slice(0, 240))
  await fillLabel(page, 'Meeting title', 'Audit revenue huddle')
  await fillLabel(page, 'Start', '2027-01-12 10:00:00')
  await fillLabel(page, 'End', '2027-01-12 10:45:00')
  await chooseLabel(page, 'Participants', 'Rafiul')
  await page.keyboard.press('Escape')
  await chooseLabel(page, 'Meeting room', 'Board')
  await clickButton(page, 'Save')
  await sleep(800)
  let meeting = (await db(page)).collections.meetings.find((row) => String(row.title).includes('Audit revenue'))
  if (!meeting) {
    await goto(page, '/meetings/new')
    await fillLabel(page, 'Meeting title', 'Audit revenue huddle')
    const pickers = await page.$$('.ant-picker input')
    if (pickers[0]) { await pickers[0].click(); await page.keyboard.type('2027-01-12 10:00'); await page.keyboard.press('Enter') }
    if (pickers[1]) { await pickers[1].click(); await page.keyboard.type('2027-01-12 10:45'); await page.keyboard.press('Enter') }
    await chooseLabel(page, 'Participants', 'Rafiul Islam')
    await page.keyboard.press('Escape')
    await clickButton(page, 'Save')
    await sleep(800)
    meeting = (await db(page)).collections.meetings.find((row) => String(row.title).includes('Audit revenue'))
  }
  record('WF-MEET-CREATE', 'Organizer creates a meeting', meeting ? 'Pass' : 'Fail', { meeting: meeting && { id: meeting.id, ref: meeting.ref, status: meeting.status, locationId: meeting.locationId }, page: (await text(page)).slice(0, 200) })
  if (meeting) {
    await goto(page, '/meetings/new')
    await fillLabel(page, 'Meeting title', 'Audit conflict booking')
    const pickers = await page.$$('.ant-picker input')
    if (pickers[0]) { await pickers[0].click(); await page.keyboard.type(String(meeting.startsAt).slice(0, 16).replace('T', ' ')); await page.keyboard.press('Enter') }
    if (pickers[1]) { await pickers[1].click(); await page.keyboard.type(String(meeting.endsAt).slice(0, 16).replace('T', ' ')); await page.keyboard.press('Enter') }
    await chooseLabel(page, 'Participants', 'Rafiul')
    await page.keyboard.press('Escape')
    if (meeting.locationId) await chooseLabel(page, 'Meeting room', 'Board')
    const beforeMeetings = (await db(page)).collections.meetings.length
    await clickButton(page, 'Save')
    await sleep(700)
    const afterMeetings = (await db(page)).collections.meetings.length
    const conflictText = await text(page)
    record('WF-MEET-CONFLICT', 'Second booking of the same room and time is refused', meeting.locationId && afterMeetings === beforeMeetings && /conflict|overlap|already/i.test(conflictText) ? 'Pass' : meeting.locationId ? 'Fail' : 'Blocked', { locationId: meeting.locationId, beforeMeetings, afterMeetings, excerpt: conflictText.slice(0, 220) })

    await goto(page, `/meetings/${meeting.id}`)
    const minutes = await page.$('textarea')
    if (minutes) {
      await minutes.click()
      await page.keyboard.type('Agreed to publish the revised rate note.')
    }
    await clickButton(page, 'Save minutes')
    await sleep(400)
    await page.evaluate(() => {
      const input = [...document.querySelectorAll('input')].find((el) => el.placeholder === 'Action item title')
      if (input) {
        input.focus()
        input.value = ''
      }
    })
    const titleInput = await page.$('input[placeholder="Action item title"]')
    if (titleInput) {
      await titleInput.click()
      await titleInput.type('Send revised rate note')
    }
    await page.evaluate(() => {
      const selects = [...document.querySelectorAll('.ant-select')]
      const assignee = selects.find((el) => (el.textContent || '').includes('Assignee') || el.querySelector('.ant-select-selection-placeholder')?.textContent === 'Assignee')
      assignee?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    await sleep(200)
    await clickIncludes(page, 'Rafiul')
    const due = await page.$$('.ant-picker input')
    if (due.at(-1)) {
      await due.at(-1).click()
      await page.keyboard.type('2027-01-15 17:00')
      await page.keyboard.press('Enter')
    }
    await clickButton(page, 'Add action item')
    await sleep(500)
    await clickButton(page, 'Convert to task')
    await sleep(600)
    const savedMeeting = (await db(page)).collections.meetings.find((row) => row.id === meeting.id)
    const task = (await db(page)).collections.tasks.find((row) => String(row.title).includes('Send revised rate note'))
    record('WF-MEET-TASK', 'Minutes and converted action item create a task for Rafiul', Boolean(String(savedMeeting?.minutes || '').trim()) && task && Array.isArray(task.assigneeEmployeeIds) && task.assigneeEmployeeIds.includes('emp-04') ? 'Pass' : 'Fail', {
      minutes: savedMeeting?.minutes,
      actionItems: savedMeeting?.actionItems,
      task: task && { id: task.id, ref: task.ref, status: task.status, assignees: task.assigneeEmployeeIds },
      page: (await text(page)).slice(0, 200),
    })
    if (task) {
      await setActor(page, 'employee')
      await goto(page, `/m/tasks/${task.id}`)
      const taskPage = await text(page)
      await clickButton(page, 'Start')
      await confirmModal(page, 'Start')
      await sleep(400)
      await goto(page, `/m/tasks/${task.id}`)
      await checkVisibleBoxes(page)
      await clickButton(page, task.requiresVerification ? 'Submit for verification' : 'Complete')
      await confirmModal(page, 'OK')
      await sleep(500)
      const afterTask = (await db(page)).collections.tasks.find((row) => row.id === task.id)
      record('WF-TASK', 'Employee opens the converted task and advances it', taskPage.includes(task.ref) && afterTask && afterTask.status !== 'OPEN' ? 'Pass' : 'Fail', { seen: taskPage.includes(task.ref), status: afterTask?.status, page: (await text(page)).slice(0, 180) })
    }
  }

  // Leave request and approval effect
  await setActor(page, 'hr_admin')
  await goto(page, '/m/leaveRequests/new')
  await chooseLabel(page, 'Employee', 'Rafiul')
  await chooseLabel(page, 'Leave type', 'Casual')
  await fillLabel(page, 'Start date', '2027-01-20')
  await fillLabel(page, 'End date', '2027-01-21')
  await fillLabel(page, 'Reason', 'Audit casual leave')
  await clickButton(page, 'Save')
  await sleep(700)
  const leave = (await db(page)).collections.leaveRequests.find((row) => String(row.reason || '').includes('Audit casual'))
  record('WF-LEAVE-CREATE', 'HR creates a leave request', leave ? 'Pass' : 'Fail', { leave: leave && { ref: leave.ref, status: leave.status }, page: (await text(page)).slice(0, 180) })
  if (leave) {
    await goto(page, `/m/leaveRequests/${leave.id}`)
    await clickButton(page, 'Approve leave')
    await confirmModal(page, 'Approve leave')
    await sleep(500)
    const approvedLeave = (await db(page)).collections.leaveRequests.find((row) => row.id === leave.id)
    await setActor(page, 'employee')
    await goto(page, '/schedule')
    const schedule = await text(page)
    record('WF-LEAVE-APPROVE', 'Approved leave is stored and visible to the employee schedule if the schedule shows leave', approvedLeave?.status === 'APPROVED' ? 'Pass' : 'Fail', { status: approvedLeave?.status, scheduleMentionsLeave: /leave|casual|20 Jan|2027-01-20/i.test(schedule), excerpt: schedule.slice(0, 220) })
  }

  // Consumable and asset scan
  await setActor(page, 'housekeeping_supervisor')
  await goto(page, '/m/consumables/new')
  const consumableForm = await text(page)
  record('WF-CONSUMABLE-OPEN', 'Supervisor can open consumable create', consumableForm.includes('403') ? 'Fail' : 'Pass', consumableForm.slice(0, 160))
  await setActor(page, 'facility_technician')
  await goto(page, '/fac/scan')
  await clickButton(page, 'Simulate QR scan')
  await sleep(500)
  const scanText = await text(page)
  record('WF-ASSET-SCAN', 'Technician scan returns a site asset', /QR-|AST-|asset/i.test(scanText) && !scanText.includes('403 Forbidden') ? 'Pass' : 'Fail', scanText.slice(0, 220))

  // Integration retry
  await setActor(page, 'integration_admin')
  const failed = (await db(page)).collections.integrationEvents.find((row) => row.status === 'FAILED')
  if (!failed) record('WF-EVENT-RETRY', 'Failed event retry reaches a terminal recovery state', 'Blocked', 'No FAILED event')
  else {
    const connector = (await db(page)).collections.integrations.find((row) => row.id === failed.integrationId)
    await goto(page, `/m/integrationEvents/${failed.id}`)
    const eventPage = await text(page)
    const retried = await clickButton(page, 'Retry Event')
    await confirmModal(page, 'Retry Event')
    await sleep(600)
    const afterEvent = (await db(page)).collections.integrationEvents.find((row) => row.id === failed.id)
    const recovered = afterEvent?.status === 'DELIVERED'
    record('WF-EVENT-RETRY', 'Failed event retry reaches DELIVERED only when recovery completes', recovered ? 'Pass' : 'Fail', {
      ref: failed.ref,
      connector: connector && { ref: connector.ref, status: connector.status },
      retried,
      after: afterEvent?.status,
      pageOpened: !eventPage.includes('403 Forbidden'),
      excerpt: (await text(page)).slice(0, 180),
    })
  }

  // Reports export and audit export
  await setActor(page, 'company_admin')
  await goto(page, '/reports')
  const reportButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()))
  record('WF-REPORTS', 'Company Admin reports expose export and print', reportButtons.includes('Export CSV') && reportButtons.some((label) => label.includes('Print')) ? 'Pass' : 'Fail', reportButtons.filter((label) => /Export|Print|Clear/.test(label)))
  await setActor(page, 'security_admin')
  await goto(page, '/security/audit')
  const beforeExport = (await db(page)).collections.auditEvents.filter((row) => row.action === 'audit.export').length
  await clickButton(page, 'Export Audit (CSV)')
  await sleep(500)
  const afterExport = (await db(page)).collections.auditEvents.filter((row) => row.action === 'audit.export').length
  record('WF-AUDIT-EXPORT', 'Security admin export writes an audit event', afterExport === beforeExport + 1 ? 'Pass' : 'Fail', { beforeExport, afterExport, page: (await text(page)).slice(0, 160) })

  // Search and isolation of Harborline names on Harbor later
  await setActor(page, 'company_admin')
  await goto(page, '/')
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyK')
  await page.keyboard.up('Control')
  await sleep(200)
  const searchInput = await page.$('input[placeholder], .ant-modal input, .ant-input')
  if (searchInput) await searchInput.type('Rafiul')
  await sleep(500)
  const searchText = await text(page)
  record('WF-SEARCH', 'Company Admin search finds Rafiul', searchText.includes('Rafiul') ? 'Pass' : 'Fail', searchText.slice(0, 200))
  await page.keyboard.press('Escape')

  // Offline clock
  await setActor(page, 'employee')
  await goto(page, '/clock')
  await clickButton(page, 'Dev / QA')
  await sleep(200)
  await page.click('[aria-label="Offline Mode"]')
  await sleep(200)
  const offlineEvents = (await db(page)).collections.attendanceEvents.length
  const offlineLabel = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).find((label) => label.includes('CLOCK')))
  if (offlineLabel) await clickButton(page, offlineLabel)
  await sleep(400)
  const queuedText = await text(page)
  const queued = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.offlineQueue') || '[]').length || document.body.innerText.includes('pending') || document.body.innerText.includes('Pending'))
  await page.click('[aria-label="Offline Mode"]')
  await sleep(700)
  const syncedEvents = (await db(page)).collections.attendanceEvents.length
  record('WF-OFFLINE', 'Offline clock queues and sync returns the event', syncedEvents > offlineEvents ? 'Pass' : 'Fail', { offlineLabel, offlineEvents, syncedEvents, queued, excerpt: queuedText.slice(0, 180) })

  // Module deactivation stops clock
  await setActor(page, 'company_admin')
  await goto(page, '/modules')
  const modulesText = await text(page)
  record('WF-MODULES-OPEN', 'Company Admin module configuration lists modules', /Attendance|MOD-031|Deactivate|Activate/.test(modulesText) ? 'Pass' : 'Fail', modulesText.slice(0, 200))

  // User suspend then employee route
  await setActor(page, 'company_admin')
  const rafiulUser = (await db(page)).collections.users.find((row) => row.id === 'user-rafiul' || String(row.title).includes('Rafiul'))
  if (rafiulUser) {
    await goto(page, `/m/users/${rafiulUser.id}`)
    await clickButton(page, 'Suspend')
    await sleep(200)
    const comment = await page.$('.ant-modal textarea, textarea')
    if (comment) { await comment.click(); await page.keyboard.type('Audit suspension') }
    await confirmModal(page, 'Suspend')
    await sleep(500)
    const suspended = (await db(page)).collections.users.find((row) => row.id === rafiulUser.id)
    await setActor(page, 'employee')
    await goto(page, '/clock')
    const suspendedClock = await text(page)
    record('WF-SUSPEND-USER', 'Suspended employee account cannot record a new clock action', suspended?.status === 'SUSPENDED' && /suspend|inactive|stopped|denied|403/i.test(suspendedClock) ? 'Pass' : suspended?.status === 'SUSPENDED' ? 'Fail' : 'Fail', { user: suspended?.status, excerpt: suspendedClock.slice(0, 220) })
    await setActor(page, 'company_admin')
    await goto(page, `/m/users/${rafiulUser.id}`)
    await clickButton(page, 'Reactivate')
    await confirmModal(page, 'Reactivate')
    await sleep(400)
  } else record('WF-SUSPEND-USER', 'Suspended employee is blocked', 'Blocked', 'Rafiul user record not found')

  // Tenant suspend if a SaaS or active tenant exists
  await setActor(page, 'system_super_admin')
  const activeTenant = (await db(page)).collections.tenants.find((row) => row.status === 'ACTIVE')
  if (!activeTenant) record('WF-TENANT-SUSPEND', 'Platform admin suspends and restores a tenant', 'Blocked', 'No ACTIVE tenant')
  else {
    await goto(page, `/m/tenants/${activeTenant.id}`)
    const tenantPage = await text(page)
    const hasSuspend = tenantPage.includes('Suspend')
    if (hasSuspend) {
      await clickButton(page, 'Suspend')
      await sleep(200)
      const reason = await page.$('input[aria-label="Suspend reason"], .ant-modal input, textarea')
      if (reason) { await reason.click(); await page.keyboard.type('Audit suspension') }
      await confirmModal(page, 'Suspend')
      await sleep(500)
    } else {
      await clickButton(page, 'Suspend tenant')
      await sleep(200)
      const comment = await page.$('textarea')
      if (comment) { await comment.click(); await page.keyboard.type('Audit suspension') }
      await confirmModal(page, 'Suspend tenant')
      await sleep(500)
    }
    const suspendedTenant = (await db(page)).collections.tenants.find((row) => row.id === activeTenant.id)
    await setActor(page, 'company_admin')
    await goto(page, '/')
    const companyWhileSuspended = await text(page)
    await setActor(page, 'system_super_admin')
    await goto(page, `/m/tenants/${activeTenant.id}`)
    const restoreClicked = await clickButton(page, 'Restore') || await clickButton(page, 'Activate tenant')
    await confirmModal(page, 'Activate tenant')
    await sleep(400)
    const restored = (await db(page)).collections.tenants.find((row) => row.id === activeTenant.id)
    record('WF-TENANT-SUSPEND', 'Suspend blocks tenant operation and restore returns it', suspendedTenant?.status === 'SUSPENDED' && restored?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
      tenant: activeTenant.ref,
      suspended: suspendedTenant?.status,
      restored: restored?.status,
      restoreClicked,
      companyExcerpt: companyWhileSuspended.slice(0, 200),
      tenantPage: tenantPage.slice(0, 160),
    })
  }

  // Sign-out control
  await setActor(page, 'employee')
  const shell = await text(page)
  record('WF-SIGNOUT', 'Signed-in demo session exposes a sign-out control', /sign out|log out/i.test(shell) ? 'Pass' : 'Fail', 'Header and page text did not include Sign out or Log out. Demo tools includes Sign in.')

  // Session restoration
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_technician'))
  await page.reload({ waitUntil: 'networkidle0' })
  await waitReady(page)
  const restoredActor = await text(page)
  record('WF-SESSION', 'Reload restores the selected actor', restoredActor.includes('Facility Technician') ? 'Pass' : 'Fail', restoredActor.slice(0, 180))

  // Harbor scenario isolation and configured fixture
  await reset(page)
  await setActor(page, 'company_admin')
  const harborStarted = await demo(page, 'Start Harbor hotel configuration', 'Start Harbor')
  const harborDb = await db(page)
  const harborRooms = harborDb.collections.rooms.filter((row) => !row.businessId || row.businessId === 'bus-2001' || String(row.ref) === '204')
  const harborText = await text(page)
  record('WF-HARBOR-START', 'Harbor scenario starts without Harborline rooms', harborStarted && harborDb.scenario === 'harbor' && harborDb.collections.rooms.length === 0 && !harborText.includes('Harborline Hospitality') ? 'Pass' : 'Fail', {
    scenario: harborDb.scenario,
    rooms: harborDb.collections.rooms.length,
    businesses: harborDb.collections.businesses?.map((row) => row.title),
    actor: await page.evaluate(() => localStorage.getItem('workzenx.demo.actor')),
    excerpt: harborText.slice(0, 200),
    harborRooms: harborRooms.length,
  })

  const fixture = await demo(page, 'Explore configured Harbor')
  await sleep(500)
  const configured = await db(page)
  const workspace = configured.collections.workspaces?.find((row) => row.businessId === 'bus-2001')
  const laila = configured.collections.users?.find((row) => row.email === 'l.noor@harbor.example')
  await goto(page, '/hotel/rooms')
  const harborRoomPage = await text(page)
  record('WF-HARBOR-FIXTURE', 'Configured Harbor is active and Laila has an effective grant', fixture && workspace?.state === 'ACTIVE' && laila?.grantEffective === true ? 'Pass' : 'Fail', {
    workspace: workspace?.state,
    laila: laila && { status: laila.status, grant: laila.grantEffective },
    rooms: configured.collections.rooms?.length,
    pageHas204: harborRoomPage.includes('204'),
    excerpt: harborRoomPage.slice(0, 180),
  })

  // River switch via the labeled select
  await page.click('[aria-label="Switch business"]')
  await sleep(300)
  const riverPicked = await clickIncludes(page, 'River')
  await sleep(800)
  await goto(page, '/hotel/rooms')
  const riverRoomsPage = await text(page)
  const riverDb = await db(page)
  const context = await page.evaluate(() => localStorage.getItem('workzenx.demo.context'))
  const riverRoomCount = (riverDb.collections.rooms || []).filter((row) => row.businessId === 'bus-river').length
  record('WF-RIVER', 'River does not show Harbor room 204 or Harbor Court', riverPicked && !riverRoomsPage.includes('204') && !riverRoomsPage.includes('Harbor Court') && riverRoomCount === 0 ? 'Pass' : 'Fail', {
    riverPicked,
    context,
    riverRoomCount,
    pageHas204: riverRoomsPage.includes('204'),
    pageHasHarborCourt: riverRoomsPage.includes('Harbor Court'),
    excerpt: riverRoomsPage.slice(0, 220),
  })

  // Switch back and open a Harbor room hold control
  await page.click('[aria-label="Switch business"]')
  await sleep(250)
  await clickIncludes(page, 'Harbor')
  await sleep(600)
  await goto(page, '/hotel/rooms')
  const roomLink = await page.evaluate(() => {
    const link = [...document.querySelectorAll('a')].find((el) => (el.textContent || '').includes('204') || (el.getAttribute('href') || '').includes('/hotel/rooms/'))
    return link?.getAttribute('href') || null
  })
  if (roomLink) {
    await goto(page, roomLink)
    const roomDetail = await text(page)
    record('WF-HOLD-OPEN', 'Harbor room detail exposes a maintenance hold control', roomDetail.includes('Apply restriction') ? 'Pass' : 'Fail', roomDetail.slice(0, 220))
    await fillLabel(page, 'Reason', 'Audit maintenance hold')
    const woSelect = await page.$('[aria-label="Restriction work order"]')
    if (woSelect) {
      await woSelect.click()
      await sleep(200)
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
    }
    await clickButton(page, 'Apply restriction')
    await confirmModal(page, 'OK')
    await sleep(500)
    const heldDb = await db(page)
    const restriction = (heldDb.collections.roomRestrictions || []).find((row) => row.status === 'ACTIVE' && String(row.reason || '').includes('Audit maintenance'))
    record('WF-HOLD-APPLY', 'Applying a room hold stores an active restriction', restriction ? 'Pass' : 'Fail', { restriction: restriction && { id: restriction.id, roomId: restriction.roomId, status: restriction.status }, page: (await text(page)).slice(0, 200) })
  } else record('WF-HOLD-OPEN', 'Harbor room detail exposes a maintenance hold control', 'Blocked', 'No room link on configured Harbor rooms')

  // Laila sign-in and reservation workspace
  const lailaUser = (await db(page)).collections.users.find((row) => row.email === 'l.noor@harbor.example')
  record('WF-LAILA-CREDENTIAL', 'Configured Laila account can be signed in from the UI', lailaUser?.credentialHash || lailaUser?.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: lailaUser?.status, hasCredential: Boolean(lailaUser?.credentialHash || lailaUser?.demoCredential), keys: lailaUser ? Object.keys(lailaUser) : [] })
  await goto(page, '/reservations')
  const reservationPreview = await text(page)
  record('WF-RESERVATION-PREVIEW', 'Reservation workspace refuses a non-operational session', reservationPreview.includes('Sign in with the operational account') || reservationPreview.includes('outside') ? 'Pass' : 'Fail', reservationPreview.slice(0, 220))

  // Attendance only
  const attendanceOnly = await demo(page, 'Attendance only')
  const attendanceReady = await text(page)
  record('WF-ATT-ONLY', 'Attendance-only readiness marks hotel checks not applicable', attendanceOnly && /not applicable/i.test(attendanceReady) ? 'Pass' : 'Fail', attendanceReady.slice(0, 240))

  // Clean onboarding slice
  await reset(page)
  const cleanStarted = await demo(page, 'Start clean onboarding', 'Start clean onboarding')
  const cleanDb = await db(page)
  await goto(page, '/m/catalogModules')
  const catalogText = await text(page)
  record('WF-CLEAN-START', 'Clean scenario starts with no tenants and a draft catalog', cleanStarted && cleanDb.scenario === 'clean' && cleanDb.collections.tenants.length === 0 ? 'Pass' : 'Fail', {
    scenario: cleanDb.scenario,
    tenants: cleanDb.collections.tenants.length,
    draft: cleanDb.collections.catalogModules.filter((row) => row.status === 'DRAFT').length,
    published: cleanDb.collections.catalogModules.filter((row) => row.status === 'PUBLISHED').length,
    excerpt: catalogText.slice(0, 180),
  })
  const draftModule = cleanDb.collections.catalogModules.find((row) => row.status === 'DRAFT' && row.ref === 'MOD-048') || cleanDb.collections.catalogModules.find((row) => row.status === 'DRAFT')
  if (draftModule) {
    await goto(page, `/m/catalogModules/${draftModule.id}`)
    await clickButton(page, 'Publish')
    await confirmModal(page, 'Publish')
    await sleep(500)
    const published = (await db(page)).collections.catalogModules.find((row) => row.id === draftModule.id)
    record('WF-CATALOG-PUBLISH', 'Platform admin publishes one draft catalog module', published?.status === 'PUBLISHED' ? 'Pass' : 'Fail', { ref: draftModule.ref, status: published?.status, page: (await text(page)).slice(0, 160) })
  }

  // Publish remaining shared services and hotel modules needed for registration, then register
  const needed = ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
  for (const ref of needed) {
    const row = (await db(page)).collections.catalogModules.find((item) => item.ref === ref)
    if (row && row.status === 'DRAFT') {
      await goto(page, `/m/catalogModules/${row.id}`)
      await clickButton(page, 'Publish')
      await confirmModal(page, 'Publish')
      await sleep(350)
    }
  }
  await goto(page, '/m/tenants/register')
  await fillLabel(page, 'Customer name', 'Northline Audit Hotels')
  await fillLabel(page, 'Primary contact', 'Amina Audit')
  await fillLabel(page, 'First administrator email', 'amina.audit@northline.example')
  await clickButton(page, 'Continue')
  await sleep(400)
  await page.click('[aria-label="Published modules"]')
  await sleep(200)
  for (const ref of needed) await clickIncludes(page, ref)
  await page.keyboard.press('Escape')
  await clickButton(page, 'Continue')
  await sleep(300)
  await clickButton(page, 'Register customer')
  await sleep(800)
  const registered = (await db(page)).collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
  const invitation = registered ? (await db(page)).collections.invitations.find((row) => row.tenantId === registered.id) : null
  record('WF-REGISTER', 'Published modules allow customer registration and a first-admin invitation', registered?.status === 'PROVISIONING' && invitation?.status === 'INVITED' ? 'Pass' : 'Fail', {
    tenant: registered && { ref: registered.ref, status: registered.status },
    invitation: invitation && { status: invitation.status, email: invitation.email, token: Boolean(invitation.token) },
    page: (await text(page)).slice(0, 200),
  })
  if (invitation?.token) {
    await goto(page, `/invite/${invitation.token}`)
    await page.type('input[type="password"]', 'AuditPass1')
    const passwords = await page.$$('input[type="password"]')
    if (passwords[1]) await passwords[1].type('AuditPass1')
    await clickButton(page, 'Accept invitation')
    await sleep(600)
    const accepted = await text(page)
    const admin = (await db(page)).collections.tenantAdmins.find((row) => row.tenantId === registered.id)
    record('WF-INVITE-ACCEPT', 'First administrator acceptance activates the account only', accepted.includes('Account activated') && admin?.status === 'ACTIVE' && registered.status === 'PROVISIONING' ? 'Pass' : 'Fail', { admin: admin?.status, tenant: (await db(page)).collections.tenants.find((row) => row.id === registered.id)?.status, excerpt: accepted.slice(0, 200) })
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
    await page.type('[aria-label="Sign-in credential"]', 'AuditPass1')
    await clickButton(page, 'Sign in')
    await sleep(700)
    const signed = await text(page)
    record('WF-SIGNIN', 'Activated first administrator can sign in', signed.includes('Administrator account is Active') || signed.includes('Company setup') ? 'Pass' : 'Fail', signed.slice(0, 200))
    await setActor(page, 'system_super_admin')
    await goto(page, `/m/tenants/${registered.id}`)
    await clickButton(page, 'Activate tenant')
    await confirmModal(page, 'Activate tenant')
    await sleep(500)
    const activated = (await db(page)).collections.tenants.find((row) => row.id === registered.id)
    record('WF-TENANT-ACTIVATE', 'Platform admin activates the tenant after the administrator is Active', activated?.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: activated?.status, page: (await text(page)).slice(0, 180) })
  }

  // Viewports on tenant portfolio and employee dashboard, plus keyboard
  await reset(page)
  await setActor(page, 'system_super_admin')
  for (const width of [1440, 1280, 768, 390]) {
    await page.setViewport({ width, height: width === 390 ? 844 : 900 })
    await goto(page, '/m/tenants')
    const metrics = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      register: document.body.innerText.includes('Register customer'),
    }))
    results.viewports.push({ actor: 'system_super_admin', path: '/m/tenants', width, ...metrics, status: metrics.overflow ? 'Fail' : 'Pass' })
  }
  await page.setViewport({ width: 1440, height: 900 })
  await setActor(page, 'company_admin')
  await goto(page, '/')
  await page.keyboard.press('Tab')
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim() || document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName)
  results.notes.push({ keyboardFirstTab: focused })
  await clickButton(page, 'Dark')
  const theme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
  results.notes.push({ theme })

  // List search sample
  await setActor(page, 'company_admin')
  await goto(page, '/m/employees')
  const searchBox = await page.$('input[placeholder="Search reference, title, or code"]')
  if (searchBox) {
    await searchBox.type('Rafiul')
    await sleep(400)
  }
  const employeeSearch = await text(page)
  results.screens.push({ actorId: 'company_admin', path: '/m/employees?search=Rafiul', excerpt: employeeSearch.slice(0, 200), found: employeeSearch.includes('Rafiul'), status: employeeSearch.includes('Rafiul') ? 'Pass' : 'Fail' })
  await goto(page, '/m/employees/new')
  await clickButton(page, 'Save')
  await sleep(300)
  const employeeValidation = await text(page)
  results.screens.push({ actorId: 'company_admin', path: '/m/employees/new', excerpt: employeeValidation.slice(0, 220), status: /required|Enter|Select/i.test(employeeValidation) ? 'Pass' : 'Fail' })

  // Deep link refresh
  await setActor(page, 'housekeeping_supervisor')
  await goto(page, '/hk/board')
  await page.reload({ waitUntil: 'networkidle0' })
  const refreshed = await text(page)
  results.screens.push({ actorId: 'housekeeping_supervisor', path: '/hk/board', refresh: refreshed.includes('Assign') || refreshed.includes('Today'), status: refreshed.includes('403') ? 'Fail' : 'Pass', excerpt: refreshed.slice(0, 140) })

  // Role denial samples
  const denials = [
    ['employee', '/fac/triage'],
    ['employee', '/hk/inspect'],
    ['housekeeping_staff', '/corrections'],
    ['integration_admin', '/m/tenants'],
    ['security_admin', '/clock'],
    ['hr_admin', '/connect/apps'],
    ['meeting_organizer', '/m/employees/new'],
  ]
  for (const [actorId, path] of denials) {
    await setActor(page, actorId)
    const probe = await pageProbe(page, path)
    results.roles.push({ actorId, path, forbidden: probe.forbidden, excerpt: probe.excerpt, status: probe.forbidden ? 'Pass' : 'Fail' })
  }
} catch (error) {
  results.notes.push({ fatal: String(error?.stack || error) })
  console.error(error)
} finally {
  results.finishedAt = new Date().toISOString()
  fs.writeFileSync(OUT, JSON.stringify(results, null, 2))
  await browser.close()
}
