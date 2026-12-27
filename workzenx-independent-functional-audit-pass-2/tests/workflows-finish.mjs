import fs from 'node:fs'
import {
  bodyText, chooseLabel, clickText, confirm, db, dhakaDate, dismissWelcome, fillDate, fillLabel,
  goto, launch, sleep, startScenario, switchActor, writeJson,
} from './harness.mjs'

const previous = JSON.parse(fs.readFileSync(new URL('../evidence/workflow-execution.json', import.meta.url), 'utf8'))
const results = []
function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString(), rerun: true })
  writeJson('workflow-finish.json', { timezone: 'Asia/Dhaka', results })
  console.log(status, id, JSON.stringify(detail).slice(0, 280))
}

async function messages(page) {
  return page.evaluate(() => [...document.querySelectorAll('.ant-message-notice, .ant-alert, .ant-form-item-explain-error')].map((el) => el.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 8))
}

const { browser, page } = await launch('workflows-finish')
try {
  await startScenario(page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(page)

  await switchActor(page, 'Employee')
  await goto(page, '/attendance/correct?record=ar-rafiul-yday')
  await chooseLabel(page, 'Event', 'Clock in')
  await fillDate(page, 'Requested time', `${dhakaDate(-1)} 09:30:00`)
  await fillLabel(page, 'Reason', 'Pass 2 reassessment of the corrected clock-in.')
  await clickText(page, 'Submit correction')
  await sleep(700)
  const submitMessages = await messages(page)
  let store = await db(page)
  const correction = [...store.collections.attendanceCorrections].reverse().find((row) => row.employeeId === 'emp-04' && String(row.reason || '').includes('Pass 2'))
  await switchActor(page, 'HR / Workforce Admin')
  if (correction) {
    await goto(page, `/corrections/${correction.id}`)
    await clickText(page, 'Approve')
    await sleep(700)
  }
  store = await db(page)
  const attendance = store.collections.attendanceRecords.find((row) => row.id === 'ar-rafiul-yday')
  const decided = store.collections.attendanceCorrections.find((row) => row.id === correction?.id)
  const event = store.collections.attendanceEvents.find((row) => row.id === 'att-rafiul-yday-in')
  const dhaka = (iso) => iso ? new Date(new Date(String(iso)).getTime() + 6 * 3600000).toISOString().slice(0, 16).replace('T', ' ') : null
  const outcomeOk = decided?.status === 'APPROVED' && dhaka(attendance?.clockInAt) === `${dhakaDate(-1)} 09:30` && attendance?.shiftId === 'shift-fo-day' && Number(attendance?.lateMinutes) === 15
  record('WF-27', outcomeOk ? 'Pass' : 'Fail', {
    timezone: 'Asia/Dhaka',
    browserTimezone: await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone),
    submitMessages,
    correction: decided && { id: decided.id, ref: decided.ref, status: decided.status, requestedEventType: decided.requestedEventType, requestedOccurredAt: decided.requestedOccurredAt, approvedValue: decided.approvedValue, dhakaRequested: dhaka(decided.requestedOccurredAt) },
    attendance: attendance && { workDate: attendance.workDate, clockInAt: attendance.clockInAt, dhakaClockIn: dhaka(attendance.clockInAt), clockOutAt: attendance.clockOutAt, status: attendance.status, shiftId: attendance.shiftId ?? null, rosterId: attendance.rosterId ?? null, lateMinutes: attendance.lateMinutes },
    clockInEvent: event && { occurredAt: event.occurredAt, dhaka: dhaka(event.occurredAt) },
    yesterdayRoster: store.collections.rosters.find((row) => row.employeeId === 'emp-04' && row.workDate === dhakaDate(-1)) ?? null,
    expected: 'Corrected clock-in 09:30 Asia/Dhaka, shift-fo-day retained, roster association recorded, status and late minutes recalculated. Shift start 09:00 and grace 15 imply 15 late minutes if the shift is kept.',
    messages: await messages(page),
  })

  await switchActor(page, 'Company Admin')
  await goto(page, '/m/employees/new')
  await fillLabel(page, 'Employee No.', 'HL-AUD-02')
  await fillLabel(page, 'First name', 'Audit')
  await fillLabel(page, 'Last name', 'Employee')
  await chooseLabel(page, 'Employment type', 'Full time')
  await clickText(page, 'Create')
  await sleep(600)
  store = await db(page)
  const employee = store.collections.employees.find((row) => row.employeeNo === 'HL-AUD-02')
  if (employee) {
    await goto(page, `/m/employees/${employee.id}`)
    await clickText(page, 'Activate')
    await sleep(200)
    await confirm(page, 'OK')
    await sleep(400)
    await goto(page, `/m/employees/${employee.id}/edit`)
    await fillLabel(page, 'Last name', 'Person')
    await clickText(page, 'Save changes')
    await sleep(400)
    await goto(page, `/m/employees/${employee.id}`)
    await clickText(page, 'Suspend')
    await sleep(200)
    await confirm(page, 'Suspend')
    await sleep(200)
    const comment = await page.$('.ant-modal textarea')
    if (comment) { await comment.click(); await comment.type('Audit suspension after activation.', { delay: 4 }) }
    await confirm(page, 'OK')
    await sleep(250)
    await confirm(page, 'Suspend')
    await sleep(500)
  }
  store = await db(page)
  const saved = store.collections.employees.find((row) => row.id === employee?.id)
  const untouched = store.collections.employees.find((row) => row.id === 'emp-05')
  record('SCR-X11', saved?.status === 'SUSPENDED' && saved.lastName === 'Person' && untouched?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    createdStatus: employee?.status ?? null,
    saved: saved && { id: saved.id, ref: saved.ref, status: saved.status, lastName: saved.lastName },
    otherEmployee: untouched && { ref: untouched.ref, status: untouched.status },
    messages: await messages(page),
  })

  await goto(page, '/solution')
  await clickText(page, 'review')
  await sleep(300)
  for (let i = 0; i < 5 && !(await bodyText(page)).includes('SUB-0046'); i += 1) {
    await clickText(page, 'Next')
    await sleep(200)
  }
  await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('SUB-0046'))
    ;[...(card?.querySelectorAll('button') || [])].find((el) => (el.textContent || '').trim() === 'Deactivate')?.click()
  })
  await sleep(200)
  await confirm(page, 'Confirm deactivation')
  await sleep(400)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(500)
  store = await db(page)
  const business = store.collections.businesses.find((row) => row.id === 'bus-harborline-legacy')
  await switchActor(page, 'Employee')
  await goto(page, '/clock')
  const clockText = await bodyText(page)
  const clockInVisible = await page.evaluate(() => [...document.querySelectorAll('button')].some((el) => (el.textContent || '').trim() === 'CLOCK IN'))
  await goto(page, '/attendance')
  const history = await bodyText(page)
  record('WF-69', Array.isArray(business?.activeSubmodules) && !business.activeSubmodules.includes('SUB-0046') && clockText.includes('SUB-0046 is inactive') && !clockInVisible && history.includes('Rafiul') ? 'Pass' : 'Fail', {
    activeSubmodulesAfterReload: business?.activeSubmodules ?? null,
    sub0047StillListed: Array.isArray(business?.activeSubmodules) ? business.activeSubmodules.includes('SUB-0047') : null,
    clockRefusal: clockText.includes('SUB-0046 is inactive') ? 'SUB-0046 is inactive. Clock commands stay closed while history remains available.' : clockText.slice(0, 400),
    clockInVisible,
    historyReadable: history.includes('Rafiul') || history.includes('Attendance'),
  })

  await switchActor(page, 'Security / Audit Admin')
  await goto(page, '/security/audit')
  await sleep(500)
  const visible = await page.evaluate(() => document.querySelectorAll('tbody tr').length)
  const auditCsv = fs.readFileSync(new URL('../evidence/downloads/workzenx-audit.csv', import.meta.url), 'utf8')
  const csvRows = auditCsv.trim().split('\n').length - 1
  store = await db(page)
  record('WF-49-SCOPE', csvRows >= 12 && auditCsv.includes('AUD-5001') && auditCsv.includes('AUD-5002') ? 'Pass' : 'Fail', {
    csvRows,
    visibleRowsOnFirstPage: visible,
    seededRefsPresent: ['AUD-5001', 'AUD-5002', 'AUD-5011'].map((ref) => ({ ref, present: auditCsv.includes(ref) })),
    note: 'File contents were read. Row count is compared with the seeded audit trail plus actions executed before the earlier export.',
    auditEventCountNow: store.collections.auditEvents.length,
  })

  const merged = previous.results.filter((row) => !results.some((next) => next.id === row.id)).concat(results)
  writeJson('workflow-execution.json', { timezone: 'Asia/Dhaka', finishedAt: new Date().toISOString(), results: merged })
} catch (error) {
  record('WORKFLOW-FINISH', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
