import fs from 'node:fs'
import {
  bodyText, clickText, confirm, db, dhakaDate, dismissWelcome, DOWNLOADS, fillDate, fillLabel,
  goto, launch, sleep, startScenario, switchActor, waitForDownload, writeJson,
} from './harness.mjs'

const previous = JSON.parse(fs.readFileSync(new URL('../evidence/workflow-execution.json', import.meta.url), 'utf8'))
const results = []
function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString(), rerun: true })
  writeJson('workflow-retry.json', { timezone: 'Asia/Dhaka', results })
  console.log(status, id, JSON.stringify(detail).slice(0, 260))
}

async function messages(page) {
  return page.evaluate(() => [...document.querySelectorAll('.ant-message-notice, .ant-alert, .ant-form-item-explain-error')].map((el) => el.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 8))
}

async function actorTitle(page) {
  return page.evaluate(() => document.querySelector('[aria-label="Actor"]')?.closest('.ant-select')?.textContent?.replace(/\s+/g, ' ').trim() || '')
}

async function mustSwitch(page, title) {
  const ok = await switchActor(page, title)
  const shown = await actorTitle(page)
  if (!ok || !shown.includes(title)) throw new Error(`Actor switch failed for ${title}; shown ${shown}`)
  return shown
}

const { browser, page } = await launch('workflows-retry')
try {
  await startScenario(page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(page)

  await mustSwitch(page, 'Housekeeping Staff')
  await goto(page, '/hk/rooms/hk-801')
  await clickText(page, 'Accept')
  await sleep(400)
  await clickText(page, 'Start cleaning')
  await sleep(500)
  for (const label of ['Strip and remake bed', 'Sanitize bathroom', 'Restock amenities']) {
    await page.evaluate((wanted) => {
      const box = [...document.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes(wanted))
      const input = box?.querySelector('input')
      if (input && !input.checked) box.click()
    }, label)
  }
  await clickText(page, 'Save progress')
  await sleep(400)
  await clickText(page, 'Dev / QA')
  await sleep(200)
  await page.evaluate(() => {
    const sw = document.querySelector('[aria-label="Offline Mode"]')
    if (sw && !sw.classList.contains('ant-switch-checked')) sw.click()
  })
  await sleep(200)
  const beforeSubmit = (await db(page)).collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
  await clickText(page, 'Submit inspection')
  await sleep(600)
  let store = await db(page)
  const queued = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.offline.queue') || '[]'))
  const during = store.collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
  const queuedMessage = await messages(page)
  await page.evaluate(() => {
    const sw = document.querySelector('[aria-label="Offline Mode"]')
    if (sw?.classList.contains('ant-switch-checked')) sw.click()
  })
  await sleep(900)
  store = await db(page)
  const afterHk = store.collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
  const queueAfter = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.offline.queue') || '[]'))
  record('WF-54', beforeSubmit?.status === 'IN_PROGRESS' && during?.status === 'IN_PROGRESS' && queued.some?.((row) => row.kind === 'cleaning' && row.status === 'PENDING') && afterHk?.status === 'PENDING_INSPECTION' ? 'Pass' : 'Fail', {
    beforeSubmit: beforeSubmit?.status,
    checklist: beforeSubmit?.checklistResponses ?? null,
    whileOffline: during?.status,
    queued,
    queuedMessage,
    afterSync: afterHk?.status,
    queueAfter,
    page: (await bodyText(page)).slice(0, 240),
  })

  await mustSwitch(page, 'Integration Admin / Developer')
  await goto(page, '/connect/clients')
  const clientPage = await bodyText(page)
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
    actor: await actorTitle(page),
    revokedClick,
    cli01: client?.status,
    cli02: other?.status,
    secretRecorded: false,
    page: clientPage.slice(0, 220),
    messages: await messages(page),
  })

  await mustSwitch(page, 'Security / Audit Admin')
  await goto(page, '/m/devices/dev-1')
  const devicePage = await bodyText(page)
  await clickText(page, 'Wipe Device')
  await sleep(200)
  await confirm(page, 'Wipe Device')
  await sleep(250)
  const area = await page.$('.ant-modal textarea')
  if (area) {
    await area.click()
    await area.type('Audit wipe simulation for DEV-K1.', { delay: 4 })
  }
  await confirm(page, 'OK')
  await sleep(300)
  await confirm(page, 'Wipe Device')
  await sleep(500)
  store = await db(page)
  const device = store.collections.devices.find((row) => row.id === 'dev-1')
  const otherDevice = store.collections.devices.find((row) => row.ref === 'DEV-M6')
  record('WF-61', device?.status === 'WIPED' && otherDevice?.status !== 'WIPED' ? 'Pass' : 'Fail', {
    actor: await actorTitle(page),
    device: device && { ref: device.ref, status: device.status },
    other: otherDevice && { ref: otherDevice.ref, status: otherDevice.status },
    page: devicePage.slice(0, 200),
    after: (await bodyText(page)).slice(0, 200),
    messages: await messages(page),
  })

  await goto(page, '/security/audit')
  await sleep(600)
  const auditBefore = await bodyText(page)
  for (const name of fs.readdirSync(DOWNLOADS)) if (name.startsWith('workzenx-audit')) fs.unlinkSync(`${DOWNLOADS}/${name}`)
  await clickText(page, 'Export Audit (CSV)')
  const auditFile = await waitForDownload('workzenx-audit')
  const auditCsv = auditFile ? fs.readFileSync(auditFile, 'utf8') : ''
  if (auditFile) fs.copyFileSync(auditFile, new URL('../evidence/downloads/workzenx-audit.csv', import.meta.url))
  store = await db(page)
  record('WF-49', auditCsv.split('\n').length > 2 && auditCsv.startsWith('ref,occurredAt') ? 'Pass' : 'Fail', {
    actor: await actorTitle(page),
    file: auditFile ? 'evidence/downloads/workzenx-audit.csv' : null,
    header: auditCsv.split('\n')[0] || null,
    lineCount: auditCsv ? auditCsv.split('\n').filter(Boolean).length : 0,
    containsAuditRef: /AUD-/.test(auditCsv),
    exportEventCount: store.collections.auditEvents.filter((row) => row.action === 'audit.export').length,
    pageOpened: auditBefore.includes('Audit') || auditBefore.includes('AUD-'),
    sample: auditCsv.split('\n').slice(0, 3),
  })

  await mustSwitch(page, 'Company Admin')
  await goto(page, '/reports')
  await sleep(900)
  for (const name of fs.readdirSync(DOWNLOADS)) if (name.startsWith('workzenx-reports')) fs.unlinkSync(`${DOWNLOADS}/${name}`)
  await clickText(page, 'Export CSV')
  const companyFile = await waitForDownload('workzenx-reports-company_admin')
  const companyCsv = companyFile ? fs.readFileSync(companyFile, 'utf8') : ''
  if (companyFile) fs.copyFileSync(companyFile, new URL('../evidence/downloads/workzenx-reports-company_admin.csv', import.meta.url))
  const companyEmployees = [...new Set(companyCsv.split('\n').filter((line) => line.includes('"Employee"')).map((line) => line.split(',')[2]))]
  await mustSwitch(page, 'Employee')
  await goto(page, '/reports')
  await sleep(900)
  for (const name of fs.readdirSync(DOWNLOADS)) if (name.startsWith('workzenx-reports-employee')) fs.unlinkSync(`${DOWNLOADS}/${name}`)
  await clickText(page, 'Export CSV')
  const employeeFile = await waitForDownload('workzenx-reports-employee')
  const employeeCsv = employeeFile ? fs.readFileSync(employeeFile, 'utf8') : ''
  if (employeeFile) fs.copyFileSync(employeeFile, new URL('../evidence/downloads/workzenx-reports-employee.csv', import.meta.url))
  const employeeNames = [...new Set(employeeCsv.split('\n').filter((line) => line.includes('"Employee"')).map((line) => line.split(',')[2]))]
  record('WF-48', companyCsv.startsWith('Section,Metric,Value') && companyCsv.includes('Workforce and attendance') && employeeCsv.startsWith('Section,Metric,Value') && employeeNames.length > 0 && employeeNames.length < companyEmployees.length ? 'Pass' : 'Fail', {
    companyFile: companyFile ? 'evidence/downloads/workzenx-reports-company_admin.csv' : null,
    employeeFile: employeeFile ? 'evidence/downloads/workzenx-reports-employee.csv' : null,
    companyLines: companyCsv.split('\n').length,
    employeeLines: employeeCsv.split('\n').length,
    companyEmployees,
    employeeNames,
    companyHeader: companyCsv.split('\n')[0],
    dates: [...new Set(companyCsv.split('\n').filter((line) => line.includes('"Date"')).map((line) => line.split(',')[2]))],
  })

  await mustSwitch(page, 'Company Admin')
  await goto(page, '/solution')
  let builder = await bodyText(page)
  const reviewClicked = await clickText(page, 'review')
  await sleep(300)
  for (let i = 0; i < 6; i += 1) {
    if ((await bodyText(page)).includes('SUB-0046')) break
    await clickText(page, 'Next')
    await sleep(250)
  }
  builder = await bodyText(page)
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
  const historyBefore = store.collections.attendanceRecords.length
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(500)
  store = await db(page)
  const afterReload = store.collections.businesses.find((row) => row.id === 'bus-harborline-legacy')
  await mustSwitch(page, 'Employee')
  await goto(page, '/clock')
  const clockText = await bodyText(page)
  await goto(page, '/attendance')
  const historyText = await bodyText(page)
  store = await db(page)
  record('WF-69', deactivated && Array.isArray(afterReload?.activeSubmodules) && !afterReload.activeSubmodules.includes('SUB-0046') && clockText.includes('SUB-0046') && store.collections.attendanceRecords.length === historyBefore ? 'Pass' : 'Fail', {
    reviewClicked,
    deactivated,
    activeSubmodules: business?.activeSubmodules ?? null,
    afterReload: afterReload?.activeSubmodules ?? null,
    clockExcerpt: clockText.slice(0, 320),
    historyReadable: historyText.includes('Attendance') || historyText.includes('Rafiul') || historyText.includes('LATE'),
    historyBefore,
    historyAfter: store.collections.attendanceRecords.length,
    builderHasSub: builder.includes('SUB-0046'),
    builderExcerpt: builder.slice(0, 240),
    messages: await messages(page),
  })

  await mustSwitch(page, 'Employee')
  await goto(page, `/attendance/correct?record=ar-rafiul-yday`)
  await fillDate(page, 'Requested time', `${dhakaDate(-1)} 09:30`)
  await fillLabel(page, 'Reason', 'Pass 2 reassessment of the corrected clock-in.')
  await clickText(page, 'Submit correction')
  await sleep(700)
  const submitMessages = await messages(page)
  store = await db(page)
  const correction = [...store.collections.attendanceCorrections].reverse().find((row) => row.employeeId === 'emp-04' && String(row.reason || '').includes('Pass 2'))
  await mustSwitch(page, 'HR / Workforce Admin')
  if (correction) {
    await goto(page, `/corrections/${correction.id}`)
    await clickText(page, 'Approve')
    await sleep(600)
  }
  store = await db(page)
  const attendance = store.collections.attendanceRecords.find((row) => row.id === 'ar-rafiul-yday')
  const decided = store.collections.attendanceCorrections.find((row) => row.id === correction?.id)
  const dhakaClock = attendance?.clockInAt ? new Date(new Date(String(attendance.clockInAt)).getTime() + 6 * 3600000).toISOString().slice(11, 16) : null
  record('WF-27', decided?.status === 'APPROVED' && dhakaClock === '09:30' && attendance?.shiftId === 'shift-fo-day' ? 'Pass' : 'Fail', {
    timezone: 'Asia/Dhaka',
    submitMessages,
    correction: decided && { id: decided.id, ref: decided.ref, status: decided.status, requestedOccurredAt: decided.requestedOccurredAt, approvedValue: decided.approvedValue },
    attendance: attendance && {
      workDate: attendance.workDate,
      clockInAt: attendance.clockInAt,
      dhakaClock,
      status: attendance.status,
      shiftId: attendance.shiftId ?? null,
      rosterId: attendance.rosterId ?? null,
      lateMinutes: attendance.lateMinutes,
    },
    rosterForYesterday: store.collections.rosters.find((row) => row.employeeId === 'emp-04' && row.workDate === attendance?.workDate) ?? null,
    messages: await messages(page),
  })

  await mustSwitch(page, 'Company Admin')
  await goto(page, '/m/employees/new')
  await fillLabel(page, 'Employee No.', 'HL-AUD-02')
  await fillLabel(page, 'First name', 'Audit')
  await fillLabel(page, 'Last name', 'Employee')
  await clickText(page, 'Create')
  await sleep(500)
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
    if (comment) {
      await comment.click()
      await comment.type('Audit suspension after activation.', { delay: 4 })
    }
    await confirm(page, 'OK')
    await sleep(250)
    await confirm(page, 'Suspend')
    await sleep(500)
  }
  store = await db(page)
  const saved = store.collections.employees.find((row) => row.id === employee?.id)
  const untouched = store.collections.employees.find((row) => row.id === 'emp-04')
  record('SCR-X11', saved?.status === 'SUSPENDED' && saved.lastName === 'Person' && untouched?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    created: employee && { id: employee.id, status: employee.status },
    saved: saved && { id: saved.id, ref: saved.ref, status: saved.status, lastName: saved.lastName },
    otherEmployee: untouched && { ref: untouched.ref, status: untouched.status },
    messages: await messages(page),
    page: (await bodyText(page)).slice(0, 200),
  })

  const merged = previous.results.filter((row) => !results.some((next) => next.id === row.id)).concat(results)
  writeJson('workflow-execution.json', { timezone: 'Asia/Dhaka', finishedAt: new Date().toISOString(), results: merged })
} catch (error) {
  record('WORKFLOW-RETRY', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
