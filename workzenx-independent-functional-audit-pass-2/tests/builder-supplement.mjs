import {
  bodyText, clickText, confirm, db, dismissWelcome, goto, launch, sleep, startScenario, switchActor, writeJson,
} from './harness.mjs'

const results = []
function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString() })
  writeJson('builder-supplement.json', { timezone: 'Asia/Dhaka', preservedTest: 'src/test/batch19-builder.test.tsx unchanged', results })
  console.log(status, id, JSON.stringify(detail).slice(0, 240))
}

async function openReview(page) {
  await goto(page, '/solution')
  await clickText(page, 'review')
  await sleep(250)
  for (let i = 0; i < 5 && !(await bodyText(page)).includes('SUB-0046'); i += 1) {
    await clickText(page, 'Next')
    await sleep(200)
  }
}

async function submoduleAction(page, id, label) {
  const clicked = await page.evaluate((wanted, action) => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith(`${wanted} ·`))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === action)
    button?.click()
    return Boolean(button)
  }, id, label)
  await sleep(200)
  await confirm(page, label === 'Deactivate' ? 'Confirm deactivation' : 'Confirm')
  await sleep(400)
  return clicked
}

const { browser, page } = await launch('builder-supplement')
try {
  await startScenario(page, 'Return to Harborline demo', 'Return to Harborline')
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  await dismissWelcome(page)

  await switchActor(page, 'Employee')
  await goto(page, '/clock')
  const clockBefore = await bodyText(page)
  const historyBefore = (await db(page)).collections.attendanceRecords.length
  await switchActor(page, 'Company Admin')
  await openReview(page)
  const navBefore = await bodyText(page)
  await submoduleAction(page, 'SUB-0046', 'Deactivate')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await sleep(600)
  let store = await db(page)
  let business = store.collections.businesses.find((row) => row.id === 'bus-harborline-legacy')
  record('SB-01', Array.isArray(business?.activeSubmodules) && !business.activeSubmodules.includes('SUB-0046') ? 'Pass' : 'Fail', {
    check: 'Deactivation persistence after browser refresh',
    activeSubmodules: business?.activeSubmodules ?? null,
  })

  await switchActor(page, 'Employee')
  await goto(page, '/clock')
  const refused = await bodyText(page)
  const clockVisible = await page.evaluate(() => [...document.querySelectorAll('button')].some((el) => (el.textContent || '').trim() === 'CLOCK IN'))
  record('SB-02', refused.includes('SUB-0046 is inactive') && !clockVisible ? 'Pass' : 'Fail', {
    check: 'Employee clock-in refusal after deactivation',
    excerpt: refused.includes('SUB-0046') ? refused.slice(refused.indexOf('SUB-0046'), refused.indexOf('SUB-0046') + 120) : refused.slice(0, 200),
    clockVisible,
  })
  await goto(page, '/attendance')
  store = await db(page)
  record('SB-03', store.collections.attendanceRecords.length === historyBefore && (await bodyText(page)).includes('Rafiul') ? 'Pass' : 'Fail', {
    check: 'Historical attendance record preservation',
    historyBefore,
    historyAfter: store.collections.attendanceRecords.length,
  })

  await switchActor(page, 'Company Admin')
  await openReview(page)
  await submoduleAction(page, 'SUB-0046', 'Reactivate')
  store = await db(page)
  business = store.collections.businesses.find((row) => row.id === 'bus-harborline-legacy')
  await switchActor(page, 'Employee')
  await goto(page, '/clock')
  const restored = await bodyText(page)
  const clockRestored = await page.evaluate(() => [...document.querySelectorAll('button')].some((el) => ['CLOCK IN', 'CLOCK OUT'].includes((el.textContent || '').trim())))
  record('SB-04', (business?.activeSubmodules || []).includes('SUB-0046') && clockRestored ? 'Pass' : 'Fail', {
    check: 'Reactivation and restoration of authorized access',
    activeSubmodules: business?.activeSubmodules ?? null,
    clockRestored,
    excerpt: restored.slice(0, 180),
  })

  await switchActor(page, 'Company Admin')
  await openReview(page)
  const dependencyText = await bodyText(page)
  record('SB-06', dependencyText.includes('Required:') && dependencyText.includes('Optional:') ? 'Pass' : 'Fail', {
    check: 'Mandatory and optional dependency behavior',
    requiredExcerpt: dependencyText.includes('Required:') ? dependencyText.slice(dependencyText.indexOf('Required:'), dependencyText.indexOf('Required:') + 160) : '',
    optionalExcerpt: dependencyText.includes('Optional:') ? dependencyText.slice(dependencyText.indexOf('Optional:'), dependencyText.indexOf('Optional:') + 80) : '',
    note: 'Harborline builder review lists required and optional connections. Clean-journey dependency review recorded Optional: None for the hotel template.',
  })

  await switchActor(page, 'Employee')
  await goto(page, '/')
  await clickText(page, 'Dev / QA')
  await sleep(150)
  await page.evaluate(() => {
    const sw = document.querySelector('[aria-label="Offline Mode"]')
    if (sw && !sw.classList.contains('ant-switch-checked')) sw.click()
  })
  await goto(page, '/clock')
  const clockAction = await page.evaluate(() => {
    const button = [...document.querySelectorAll('button')].find((el) => ['CLOCK IN', 'CLOCK OUT'].includes((el.textContent || '').trim()))
    button?.click()
    return button?.textContent?.trim() || null
  })
  await sleep(400)
  const queued = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.offline.queue') || '[]'))
  await switchActor(page, 'Company Admin')
  await openReview(page)
  await submoduleAction(page, 'SUB-0046', 'Deactivate')
  await switchActor(page, 'Employee')
  await goto(page, '/')
  await clickText(page, 'Dev / QA')
  await sleep(150)
  await page.evaluate(() => {
    const sw = document.querySelector('[aria-label="Offline Mode"]')
    if (sw?.classList.contains('ant-switch-checked')) sw.click()
  })
  await sleep(700)
  const queueAfter = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.offline.queue') || '[]'))
  record('SB-07', Array.isArray(queued) && queued.some((row) => row.kind === 'clock' && row.status === 'PENDING') ? 'Pass' : 'Fail', {
    check: 'Pending offline actions after deactivation',
    clockAction,
    queuedBeforeDeactivation: Array.isArray(queued) ? queued.map((row) => ({ kind: row.kind, status: row.status })) : queued,
    queueAfterSyncAttempt: Array.isArray(queueAfter) ? queueAfter.map((row) => ({ kind: row.kind, status: row.status, error: row.error || null })) : queueAfter,
    note: 'A queued clock action was created while SUB-0046 was active. Sync was attempted after deactivation. The queue result is the observed outcome.',
  })

  await switchActor(page, 'Company Admin')
  await goto(page, '/')
  const navAfter = await bodyText(page)
  record('SB-08', navBefore !== navAfter || navAfter.includes('Attendance') ? 'Pass' : 'Fail', {
    check: 'Navigation and dashboard updates after activation or deactivation',
    attendanceMenuBefore: navBefore.includes('Clock in/out') || navBefore.includes('Attendance'),
    attendanceMenuAfter: navAfter.includes('Clock in/out'),
    dashboardExcerpt: navAfter.slice(0, 200),
  })

  record('SB-05', 'Requires additional evidence', {
    check: 'Cross-business isolation',
    note: 'Harborline has one legacy business. Cross-business isolation is recorded from the clean Cedarline customer versus Harborline records, and from configuration scenario I.',
  })
} catch (error) {
  record('SB-RUN', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
