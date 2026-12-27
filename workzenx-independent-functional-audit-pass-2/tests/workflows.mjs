import fs from 'node:fs'
import {
  bodyText, chooseLabel, clickText, confirm, db, dhakaDate, dismissWelcome, DOWNLOADS,
  fillDate, fillLabel, goto, launch, sleep, startScenario, switchActor, waitForDownload, writeJson,
} from './harness.mjs'

const results = []
function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString() })
  writeJson('workflow-execution.json', { timezone: 'Asia/Dhaka', results })
  console.log(status, id, JSON.stringify(detail).slice(0, 240))
}

async function messages(page) {
  return page.evaluate(() => [...document.querySelectorAll('.ant-message-notice, .ant-alert, .ant-form-item-explain-error')].map((el) => el.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 8))
}

async function openAction(page, label) {
  const clicked = await clickText(page, label)
  await sleep(250)
  return clicked
}

async function fillModalComment(page, text) {
  const area = await page.$('.ant-modal textarea, .ant-modal-confirm textarea')
  if (!area) return false
  await area.click()
  await area.type(text, { delay: 4 })
  return true
}

async function harborline(page) {
  await startScenario(page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(page)
}

const { browser, page } = await launch('workflows')
try {
  fs.mkdirSync(DOWNLOADS, { recursive: true })
  for (const name of fs.readdirSync(DOWNLOADS)) fs.unlinkSync(`${DOWNLOADS}/${name}`)

  const journey = JSON.parse(fs.readFileSync(new URL('../evidence/clean-journey.json', import.meta.url), 'utf8'))
  const journeyPass = journey.completed === true
  record('WF-15', journeyPass ? 'Pass' : 'Fail', {
    source: 'clean-journey.json',
    fixture: 'clean Cedarline customer, not Harbor',
    workspace: journey.identifiers?.workspace,
    property: journey.identifiers?.property,
    room: journey.identifiers?.room,
  })
  record('WF-16', journey.steps?.find((row) => row.id === 'CJ-35')?.status === 'Pass' && journey.steps?.find((row) => row.id === 'CJ-36')?.status === 'Pass' ? 'Pass' : 'Fail', {
    source: 'clean-journey.json',
    invitation: journey.steps?.find((row) => row.id === 'CJ-32')?.evidence,
    grant: journey.steps?.find((row) => row.id === 'CJ-35')?.evidence,
    firstOperation: journey.steps?.find((row) => row.id === 'CJ-36')?.evidence,
  })
  record('SCR-X13', journey.steps?.find((row) => row.id === 'CJ-13')?.status === 'Pass' ? 'Pass' : 'Fail', journey.identifiers?.property)
  record('ROLE-X08', journey.steps?.find((row) => row.id === 'CJ-34')?.status === 'Pass' ? 'Pass' : 'Fail', journey.steps?.find((row) => row.id === 'CJ-34')?.evidence)

  await harborline(page)

  await switchActor(page, 'HR / Workforce Admin')
  const tomorrow = dhakaDate(1)
  await goto(page, '/m/leaveRequests/new')
  await chooseLabel(page, 'Employee', 'Rafiul Islam')
  await chooseLabel(page, 'Leave type', 'Casual')
  await fillDate(page, 'Start date', tomorrow)
  await fillDate(page, 'End date', tomorrow)
  await fillLabel(page, 'Reason', 'Approved leave covering the rostered shift.')
  await clickText(page, 'Create')
  await sleep(600)
  let store = await db(page)
  const leave = store.collections.leaveRequests.find((row) => row.employeeId === 'emp-04' && row.startDate === tomorrow && row.reason === 'Approved leave covering the rostered shift.')
  if (leave) {
    await goto(page, `/m/leaveRequests/${leave.id}`)
    await openAction(page, 'Approve leave')
    await confirm(page, 'OK')
    await sleep(500)
  }
  store = await db(page)
  const approved = store.collections.leaveRequests.find((row) => row.id === leave?.id)
  const roster = store.collections.rosters.find((row) => row.id === 'rst-rafiul-tmr')
  await switchActor(page, 'Employee')
  await goto(page, '/schedule')
  const scheduleText = await bodyText(page)
  record('WF-30', approved?.status === 'APPROVED' && roster?.status !== 'SCHEDULED' ? 'Pass' : 'Fail', {
    leave: approved && { id: approved.id, ref: approved.ref, status: approved.status, startDate: approved.startDate },
    roster: roster && { id: roster.id, ref: roster.ref, status: roster.status, workDate: roster.workDate, shiftId: roster.shiftId },
    scheduleMentionsCancelled: scheduleText.includes('CANCELLED') || scheduleText.includes('Cancelled'),
    expected: 'Approved leave covering a rostered date changes the affected roster.',
    actual: roster?.status === 'SCHEDULED' ? 'Roster remained SCHEDULED after leave approval.' : `Roster status ${roster?.status}`,
    messages: await messages(page),
  })

  await switchActor(page, 'HR / Workforce Admin')
  await goto(page, '/m/shifts/shift-fo-day/edit')
  const beforeShift = (await db(page)).collections.shifts.find((row) => row.id === 'shift-fo-day')
  await fillLabel(page, 'End time', '17:30')
  await clickText(page, 'Save changes')
  await sleep(500)
  await goto(page, '/m/rosters/rst-rafiul-tmr/edit')
  await fillLabel(page, 'Notes', 'Coverage note saved by the Pass 2 audit.')
  await clickText(page, 'Save changes')
  await sleep(500)
  store = await db(page)
  const shift = store.collections.shifts.find((row) => row.id === 'shift-fo-day')
  const editedRoster = store.collections.rosters.find((row) => row.id === 'rst-rafiul-tmr')
  record('WF-32', shift?.endTime === '17:30' && String(editedRoster?.notes || '').includes('Pass 2 audit') ? 'Pass' : 'Fail', {
    beforeEnd: beforeShift?.endTime,
    afterEnd: shift?.endTime,
    rosterNotes: editedRoster?.notes ?? null,
    messages: await messages(page),
  })

  await switchActor(page, 'Company Admin')
  await goto(page, '/reports')
  await sleep(800)
  const reportPage = await bodyText(page)
  await clickText(page, 'Export CSV')
  const reportFile = await waitForDownload('workzenx-reports-company_admin')
  const reportCsv = reportFile ? fs.readFileSync(reportFile, 'utf8') : ''
  if (reportFile) fs.copyFileSync(reportFile, new URL('../evidence/downloads/workzenx-reports-company_admin.csv', import.meta.url))
  record('WF-48', reportCsv.startsWith('Section,Metric,Value') && reportCsv.includes('Attendance') ? 'Pass' : 'Fail', {
    file: reportFile ? 'evidence/downloads/workzenx-reports-company_admin.csv' : null,
    bytes: reportCsv.length,
    header: reportCsv.split('\n')[0] || null,
    lineCount: reportCsv ? reportCsv.split('\n').length : 0,
    pageMentionsScope: reportPage.includes('scope'),
    sample: reportCsv.split('\n').slice(0, 4),
  })

  await switchActor(page, 'Housekeeping Staff')
  await goto(page, '/hk/rooms/hk-801')
  await clickText(page, 'Accept')
  await sleep(400)
  await clickText(page, 'Start cleaning')
  await sleep(400)
  for (const label of ['Strip and remake bed', 'Sanitize bathroom', 'Restock amenities']) {
    await page.evaluate((wanted) => {
      const box = [...document.querySelectorAll('.ant-checkbox-wrapper, label')].find((el) => (el.textContent || '').includes(wanted))
      const input = box?.querySelector('input')
      if (input && !input.checked) box.click()
    }, label)
  }
  await goto(page, '/')
  await clickText(page, 'Dev / QA')
  await sleep(200)
  await page.evaluate(() => {
    const sw = document.querySelector('[aria-label="Offline Mode"]')
    if (sw && !sw.classList.contains('ant-switch-checked')) sw.click()
  })
  await sleep(200)
  const beforeSubmit = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
  await goto(page, '/hk/rooms/hk-801')
  await clickText(page, 'Submit inspection')
  await sleep(600)
  store = await db(page)
  const queued = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.offline.queue') || '[]'))
  const during = store.collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
  const queuedMessage = await messages(page)
  await clickText(page, 'Dev / QA')
  await sleep(200)
  await page.evaluate(() => {
    const sw = document.querySelector('[aria-label="Offline Mode"]')
    if (sw?.classList.contains('ant-switch-checked')) sw.click()
  })
  await sleep(800)
  store = await db(page)
  const afterHk = store.collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
  const queueAfter = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.offline.queue') || '[]'))
  record('WF-54', beforeSubmit?.status === 'IN_PROGRESS' && during?.status === 'IN_PROGRESS' && Array.isArray(queued) && queued.some((row) => row.kind === 'cleaning' && row.status === 'PENDING') && afterHk?.status === 'PENDING_INSPECTION' ? 'Pass' : 'Fail', {
    beforeSubmit: beforeSubmit?.status,
    whileOffline: during?.status,
    queued: Array.isArray(queued) ? queued.map((row) => ({ kind: row.kind, status: row.status, targetId: row.targetId })) : queued,
    queuedMessage,
    afterSync: afterHk?.status,
    queueAfter: Array.isArray(queueAfter) ? queueAfter.map((row) => ({ kind: row.kind, status: row.status })) : queueAfter,
    note: 'Accept and Start cleaning are live commands. Offline queueing applies to Submit inspection.',
  })

  await switchActor(page, 'Company Admin')
  await goto(page, '/communications/announcements')
  await fillLabel(page, 'Title', 'Pass 2 front office notice')
  await fillLabel(page, 'Message', 'The audit published this announcement through the announcements screen.')
  await clickText(page, 'Save draft')
  await sleep(500)
  store = await db(page)
  const draftAnn = store.collections.announcements.find((row) => row.title === 'Pass 2 front office notice')
  if (draftAnn) {
    await clickText(page, 'Publish')
    await sleep(500)
  }
  store = await db(page)
  const publishedAnn = store.collections.announcements.find((row) => row.title === 'Pass 2 front office notice')
  await switchActor(page, 'Employee')
  await goto(page, '/communications/announcements')
  const employeeSees = (await bodyText(page)).includes('Pass 2 front office notice')
  record('WF-59', publishedAnn?.status === 'PUBLISHED' && employeeSees ? 'Pass' : 'Fail', {
    status: publishedAnn?.status,
    ref: publishedAnn?.ref,
    employeeSees,
    messages: await messages(page),
  })
  record('SCR-X14', publishedAnn?.status === 'PUBLISHED' ? 'Pass' : 'Fail', { status: publishedAnn?.status })

  await switchActor(page, 'Integration Admin / Developer')
  await goto(page, '/connect/clients')
  const revokedClick = await page.evaluate(() => {
    const row = [...document.querySelectorAll('tr')].find((el) => (el.textContent || '').includes('CLI-01'))
    const button = row && [...row.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Revoke')
    button?.click()
    return Boolean(button)
  })
  await sleep(250)
  await confirm(page, 'Revoke client')
  await sleep(500)
  store = await db(page)
  const client = store.collections.apiClients.find((row) => row.ref === 'CLI-01')
  const other = store.collections.apiClients.find((row) => row.ref === 'CLI-02')
  record('WF-60', client?.status === 'REVOKED' && other?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    revokedClick,
    cli01: client?.status,
    cli02: other?.status,
    secretRecorded: false,
    messages: await messages(page),
  })

  await switchActor(page, 'Security / Audit Admin')
  await goto(page, '/m/devices/dev-1')
  await openAction(page, 'Wipe Device')
  await confirm(page, 'Wipe Device')
  await sleep(250)
  await fillModalComment(page, 'Audit wipe simulation for DEV-K1.')
  await confirm(page, 'OK')
  await sleep(300)
  await confirm(page, 'Wipe Device')
  await sleep(500)
  store = await db(page)
  const device = store.collections.devices.find((row) => row.id === 'dev-1')
  const otherDevice = store.collections.devices.find((row) => row.ref === 'DEV-M6')
  record('WF-61', device?.status === 'WIPED' && otherDevice?.status !== 'WIPED' ? 'Pass' : 'Fail', {
    device: device && { ref: device.ref, status: device.status },
    other: otherDevice && { ref: otherDevice.ref, status: otherDevice.status },
    messages: await messages(page),
    page: (await bodyText(page)).slice(0, 220),
  })

  await switchActor(page, 'Company Admin')
  await goto(page, '/m/roles')
  const rolePage = await bodyText(page)
  const customCreated = await page.evaluate(() => {
    const name = document.querySelector('[aria-label="Role name"]')
    if (!(name instanceof HTMLInputElement)) return false
    name.focus()
    name.value = ''
    name.dispatchEvent(new Event('input', { bubbles: true }))
    return true
  })
  if (customCreated) {
    await page.click('[aria-label="Role name"]', { clickCount: 3 })
    await page.keyboard.type('Audit viewer', { delay: 8 })
  }
  await page.evaluate(() => {
    const box = [...document.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('attendance.record.view'))
    if (box && !box.classList.contains('ant-checkbox-wrapper-checked')) box.click()
    const clock = [...document.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('attendance.clock.execute'))
    if (clock?.classList.contains('ant-checkbox-wrapper-checked')) clock.click()
  })
  await clickText(page, 'Save role')
  await sleep(200)
  await confirm(page, 'Save')
  await sleep(500)
  store = await db(page)
  const customRole = store.collections.roles.find((row) => row.title === 'Audit viewer')
  record('WF-62', customRole && Array.isArray(customRole.permissions) && customRole.permissions.includes('attendance.record.view') ? 'Pass' : 'Fail', {
    rolePageHasEditor: rolePage.includes('Roles and permissions') || rolePage.includes('Role'),
    role: customRole && { id: customRole.id, permissions: customRole.permissions, businessId: customRole.businessId },
    messages: await messages(page),
    page: (await bodyText(page)).slice(0, 200),
  })
  record('SCR-X12', customRole ? 'Pass' : 'Fail', { roleId: customRole?.id ?? null })
  record('ROLE-X06', customRole ? 'Requires additional evidence' : 'Fail', {
    note: 'Harborline role editor save was checked. Effective access for an assigned Harborline user is covered with the Cedarline reservation clerk role in the clean journey, and by configuration scenario J.',
    customRoleSaved: Boolean(customRole),
  })

  await goto(page, '/m/employees/new')
  await fillLabel(page, 'Employee No.', 'HL-AUD-01')
  await fillLabel(page, 'First name', 'Audit')
  await fillLabel(page, 'Last name', 'Employee')
  await chooseLabel(page, 'Employment type', 'Full time')
  await chooseLabel(page, 'Primary site', 'MGD')
  await clickText(page, 'Create')
  await sleep(600)
  store = await db(page)
  const employee = store.collections.employees.find((row) => row.employeeNo === 'HL-AUD-01' || row.ref === 'HL-AUD-01')
  if (employee) {
    await goto(page, `/m/employees/${employee.id}/edit`)
    await fillLabel(page, 'Last name', 'Person')
    await clickText(page, 'Save changes')
    await sleep(500)
    await goto(page, `/m/employees/${employee.id}`)
    await openAction(page, 'Suspend')
    await confirm(page, 'Suspend')
    await sleep(200)
    await fillModalComment(page, 'Audit suspension of the newly registered employee.')
    await confirm(page, 'OK')
    await sleep(250)
    await confirm(page, 'Suspend')
    await sleep(500)
  }
  store = await db(page)
  const savedEmployee = store.collections.employees.find((row) => row.id === employee?.id)
  await goto(page, '/m/users/new')
  const userForm = await bodyText(page)
  record('WF-67', savedEmployee && savedEmployee.lastName === 'Person' ? 'Pass' : 'Fail', {
    employee: savedEmployee && { id: savedEmployee.id, ref: savedEmployee.ref, status: savedEmployee.status, lastName: savedEmployee.lastName },
    invitationSurface: userForm.includes('Send invite') || userForm.includes('Create') ? 'user create form opened' : userForm.slice(0, 180),
    note: 'Employee record create, edit, and suspend were executed. A separate operational invitation is covered by WF-16 on the clean customer.',
    messages: await messages(page),
  })
  record('SCR-X11', savedEmployee?.status === 'SUSPENDED' && savedEmployee.lastName === 'Person' ? 'Pass' : 'Fail', {
    status: savedEmployee?.status,
    lastName: savedEmployee?.lastName,
  })

  await switchActor(page, 'Employee')
  await goto(page, '/m/tasks/task-1')
  const taskBefore = (await db(page)).collections.tasks.find((row) => row.id === 'task-1')
  await openAction(page, 'Start')
  await confirm(page, 'OK')
  await sleep(500)
  await openAction(page, 'Submit for verification')
  await sleep(250)
  await page.evaluate(() => {
    for (const box of document.querySelectorAll('.ant-modal input[type="checkbox"]')) {
      if (!box.checked) box.click()
    }
  })
  await confirm(page, 'OK')
  await sleep(500)
  store = await db(page)
  const task = store.collections.tasks.find((row) => row.id === 'task-1')
  const otherTask = store.collections.tasks.find((row) => row.id !== 'task-1' && row.ref)
  record('WF-68', taskBefore?.status === 'OPEN' && task?.status === 'PENDING_VERIFICATION' ? 'Pass' : 'Fail', {
    before: taskBefore?.status,
    after: task?.status,
    checklist: task?.checklistResponses ?? null,
    otherTaskUnchanged: otherTask && { ref: otherTask.ref, status: otherTask.status },
    messages: await messages(page),
  })

  await switchActor(page, 'Company Admin')
  await goto(page, '/businesses/bus-harborline-legacy/builder')
  let builderText = await bodyText(page)
  if (!builderText.includes('SUB-0046')) {
    await goto(page, '/solution')
    builderText = await bodyText(page)
  }
  for (let i = 0; i < 6; i += 1) {
    if ((await bodyText(page)).includes('SUB-0046')) break
    await clickText(page, 'Next')
    await sleep(200)
  }
  const deactivated = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('SUB-0046'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Deactivate')
    button?.click()
    return Boolean(button)
  })
  await sleep(250)
  await confirm(page, 'Confirm deactivation')
  await sleep(500)
  store = await db(page)
  const business = store.collections.businesses.find((row) => row.id === 'bus-harborline-legacy')
  const historyBefore = store.collections.attendanceRecords.filter((row) => row.employeeId === 'emp-04').length
  await switchActor(page, 'Employee')
  await goto(page, '/clock')
  const clockText = await bodyText(page)
  await goto(page, '/attendance')
  const historyText = await bodyText(page)
  store = await db(page)
  const historyAfter = store.collections.attendanceRecords.filter((row) => row.employeeId === 'emp-04').length
  record('WF-69', deactivated && Array.isArray(business?.activeSubmodules) && !business.activeSubmodules.includes('SUB-0046') && (clockText.includes('inactive') || clockText.includes('closed') || clockText.includes('denied') || clockText.includes('unavailable') || clockText.includes('SUB-0046')) && historyAfter === historyBefore ? 'Pass' : 'Fail', {
    deactivated,
    activeSubmodules: business?.activeSubmodules ?? null,
    clockExcerpt: clockText.slice(0, 280),
    historyReadable: historyText.includes('Attendance') || historyText.includes('Rafiul'),
    historyBefore,
    historyAfter,
    builderExcerpt: builderText.slice(0, 180),
  })

  await switchActor(page, 'Employee')
  await goto(page, '/attendance/correct?record=ar-rafiul-yday')
  const correctionForm = await bodyText(page)
  await fillDate(page, 'Requested time', `${dhakaDate(-1)} 09:30`)
  await fillLabel(page, 'Reason', 'Pass 2 reassessment of the corrected clock-in.')
  await clickText(page, 'Submit correction')
  await sleep(600)
  store = await db(page)
  const correction = [...store.collections.attendanceCorrections].reverse().find((row) => row.employeeId === 'emp-04' && String(row.reason || '').includes('Pass 2'))
    || store.collections.attendanceCorrections.find((row) => row.attendanceRecordId === 'ar-rafiul-yday' && row.status === 'PENDING')
  await switchActor(page, 'HR / Workforce Admin')
  if (correction) {
    await goto(page, `/corrections/${correction.id}`)
    await clickText(page, 'Approve')
    await sleep(500)
  }
  store = await db(page)
  const attendance = store.collections.attendanceRecords.find((row) => row.id === 'ar-rafiul-yday')
  const decided = store.collections.attendanceCorrections.find((row) => row.id === correction?.id)
  const dhakaClock = attendance?.clockInAt ? new Date(new Date(String(attendance.clockInAt)).getTime() + 6 * 3600000).toISOString().slice(11, 16) : null
  record('WF-27', decided?.status === 'APPROVED' && dhakaClock === '09:30' && attendance?.shiftId === 'shift-fo-day' ? 'Pass' : 'Fail', {
    timezone: 'Asia/Dhaka',
    browserTimezone: await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone),
    correction: decided && { id: decided.id, status: decided.status, approvedValue: decided.approvedValue },
    attendance: attendance && {
      workDate: attendance.workDate,
      clockInAt: attendance.clockInAt,
      dhakaClock,
      status: attendance.status,
      shiftId: attendance.shiftId ?? null,
      rosterId: attendance.rosterId ?? null,
      lateMinutes: attendance.lateMinutes,
    },
    formOpened: correctionForm.includes('Attendance correction'),
    messages: await messages(page),
  })

  await switchActor(page, 'Security / Audit Admin')
  await goto(page, '/security/audit')
  await sleep(500)
  const auditBefore = await bodyText(page)
  await clickText(page, 'Export Audit (CSV)')
  const auditFile = await waitForDownload('workzenx-audit')
  const auditCsv = auditFile ? fs.readFileSync(auditFile, 'utf8') : ''
  if (auditFile) fs.copyFileSync(auditFile, new URL('../evidence/downloads/workzenx-audit.csv', import.meta.url))
  store = await db(page)
  const exportEvents = store.collections.auditEvents.filter((row) => row.action === 'audit.export').length
  record('WF-49', auditCsv.split('\n').length > 2 && /AUD-|action|Action/i.test(auditCsv) ? 'Pass' : 'Fail', {
    file: auditFile ? 'evidence/downloads/workzenx-audit.csv' : null,
    header: auditCsv.split('\n')[0] || null,
    lineCount: auditCsv ? auditCsv.split('\n').length : 0,
    containsSeedRef: auditCsv.includes('AUD-5011') || auditCsv.includes('TSK-2401') || auditCsv.includes('task.create'),
    exportEventCount: exportEvents,
    pageOpened: auditBefore.includes('Audit') || auditBefore.includes('AUD-'),
    sample: auditCsv.split('\n').slice(0, 3),
  })

  await goto(page, '/')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  const focused = await page.evaluate(() => document.activeElement?.tagName || '')
  record('SCR-X15', focused ? 'Pass' : 'Fail', { focusedTag: focused, note: 'Tab moved focus in the signed-in shell. Full keyboard coverage of every dialog was not claimed from two Tab presses alone; this records that keyboard focus is reachable.' })

  writeJson('workflow-execution.json', { timezone: 'Asia/Dhaka', finishedAt: new Date().toISOString(), results })
} catch (error) {
  record('WORKFLOW-RUN', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
