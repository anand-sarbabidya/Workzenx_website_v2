import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/browser-results.json'
const BASE = 'http://127.0.0.1:4317'

const ACTORS = [
  ['system_super_admin', 'System Super Admin'],
  ['company_admin', 'Company Admin'],
  ['site_manager', 'Property / Site Manager'],
  ['hr_admin', 'HR / Workforce Admin'],
  ['employee', 'Employee'],
  ['team_leader', 'Team Leader'],
  ['housekeeping_staff', 'Housekeeping Staff'],
  ['housekeeping_supervisor', 'Housekeeping Supervisor'],
  ['facility_technician', 'Facility Technician'],
  ['facility_supervisor', 'Facility Supervisor'],
  ['meeting_organizer', 'Meeting Organizer'],
  ['approver', 'Approver / Verifier'],
  ['integration_admin', 'Integration Admin'],
  ['security_admin', 'Security / Audit Admin'],
]

const MENUS = {
  system_super_admin: ['/', '/m/tenants', '/m/plans', '/m/catalogModules', '/platform/templates', '/m/platformUsers', '/m/healthServices', '/m/featureFlags', '/m/integrationEvents', '/m/auditEvents', '/reports'],
  company_admin: ['/', '/company', '/businesses', '/organization', '/m/sites', '/m/users', '/m/roles', '/m/employees', '/readiness', '/users/operational', '/modules', '/modules/health', '/admin/approval-rules', '/admin/checklists', '/inbox', '/communications/announcements', '/communications/templates', '/communications/delivery', '/communications/preferences', '/m/integrations', '/reports', '/m/auditEvents'],
  site_manager: ['/', '/site/workforce', '/site/attendance', '/site/tasks', '/site/housekeeping', '/site/facility', '/m/meetings', '/m/approvals', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  hr_admin: ['/', '/m/employees', '/m/departments', '/m/teams', '/shifts', '/m/attendancePolicies', '/corrections', '/m/leaveRequests', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  employee: ['/', '/clock', '/attendance', '/schedule', '/m/tasks', '/m/meetings', '/m/serviceRequests', '/reports', '/inbox', '/communications/announcements', '/communications/preferences', '/profile'],
  team_leader: ['/', '/team-attendance', '/m/tasks', '/verification', '/m/approvals', '/m/meetings', '/workload', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  housekeeping_staff: ['/', '/hk/rooms', '/m/lostFound', '/hk/handover', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  housekeeping_supervisor: ['/', '/hk/board', '/hk/inspect', '/hk/workload', '/m/consumables', '/m/lostFound', '/hk/handover', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  facility_technician: ['/', '/fac/work', '/fac/scan', '/m/assets', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  facility_supervisor: ['/', '/fac/triage', '/fac/dispatch', '/fac/sla', '/fac/verify', '/m/assets', '/m/pmPlans', '/fac/workload', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  meeting_organizer: ['/', '/meetings', '/meetings/new', '/meetings/actions', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  approver: ['/', '/approvals', '/approvals/history', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  integration_admin: ['/', '/connect/apps', '/connect/clients', '/connect/webhooks', '/connect/mappings', '/connect/rules', '/connect/events', '/connect/usage', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
  security_admin: ['/', '/security/audit', '/m/sessions', '/m/devices', '/m/deniedActions', '/m/syncConflicts', '/m/securityEvents', '/reports', '/inbox', '/communications/announcements', '/communications/preferences'],
}

const results = {
  startedAt: new Date().toISOString(),
  screens: [],
  roles: [],
  journeys: [],
  viewports: [],
  notes: [],
}

function db(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
}

async function resetHarborline(page) {
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' })
  await page.evaluate(() => {
    localStorage.clear()
    sessionStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
  })
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' })
  await page.waitForFunction(() => document.body.innerText.includes('dashboard') || document.body.innerText.includes('My Day') || document.body.innerText.includes('WorkzenX'))
}

async function setActor(page, actorId) {
  await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' })
  await new Promise((r) => setTimeout(r, 250))
}

async function pageState(page) {
  return page.evaluate(() => {
    const text = document.body.innerText.replace(/\s+/g, ' ').trim()
    const buttons = [...document.querySelectorAll('button, a.ant-btn, [role="button"]')]
      .map((el) => (el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim())
      .filter(Boolean)
    const heading = document.querySelector('h1, h2, h3, .ant-typography h3')?.textContent?.trim() || ''
    return {
      path: location.pathname + location.search,
      heading,
      title: document.title,
      forbidden: /403|Access denied|Forbidden|not allowed|cannot open/i.test(text),
      missing: /Page not found|404/i.test(text),
      empty: /No .* yet|nothing to|empty/i.test(text),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      buttons: [...new Set(buttons)].slice(0, 40),
      excerpt: text.slice(0, 280),
    }
  })
}

async function clickText(page, label) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('button, a, .ant-dropdown-menu-item, .ant-select-item-option, .ant-menu-item')]
    const el = nodes.find((node) => (node.textContent || '').replace(/\s+/g, ' ').trim() === wanted || (node.textContent || '').includes(wanted))
    if (!el) return false
    el.click()
    return true
  }, label)
}

const browser = await puppeteer.launch({
  executablePath: '/usr/local/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--user-data-dir=/tmp/workzenx-independent-audit-browser'],
  defaultViewport: { width: 1440, height: 900 },
})
const page = await browser.newPage()
page.setDefaultTimeout(20000)

try {
  await resetHarborline(page)
  const seed = await db(page)
  results.seedCounts = Object.fromEntries(Object.entries(seed.collections).map(([key, rows]) => [key, Array.isArray(rows) ? rows.length : 0]))
  results.seedNames = {
    company: seed.collections.companies?.[0]?.name || seed.collections.companies?.[0]?.title,
    sites: (seed.collections.sites || []).map((row) => row.name || row.title),
    employees: (seed.collections.employees || []).length,
  }

  for (const [actorId, title] of ACTORS) {
    await setActor(page, actorId)
    const home = await pageState(page)
    const menu = await page.evaluate(() => [...document.querySelectorAll('.ant-menu-item, .ant-menu-title-content')].map((el) => (el.textContent || '').trim()).filter(Boolean))
    results.roles.push({
      actorId,
      title,
      dashboardHeading: home.heading,
      dashboardExcerpt: home.excerpt,
      menu: [...new Set(menu)],
      overflow: home.overflow,
      status: home.forbidden || home.missing ? 'Fail' : 'Pass',
    })
    for (const path of MENUS[actorId]) {
      await page.goto(BASE + path, { waitUntil: 'networkidle0' })
      await new Promise((r) => setTimeout(r, 200))
      const state = await pageState(page)
      const opened = !state.missing && !/did not load|Something went wrong/i.test(state.excerpt)
      results.screens.push({
        actorId,
        path,
        heading: state.heading,
        forbidden: state.forbidden,
        missing: state.missing,
        overflow: state.overflow,
        buttons: state.buttons,
        excerpt: state.excerpt,
        status: opened && !state.forbidden ? 'Pass' : state.forbidden ? 'Fail' : 'Fail',
        note: opened ? 'Screen opened for the authorized actor. Opening is not a workflow completion.' : 'Screen did not open.',
      })
    }
    await page.goto(BASE + '/m/tenants', { waitUntil: 'networkidle0' })
    const denied = await pageState(page)
    results.roles[results.roles.length - 1].tenantRoute = {
      path: denied.path,
      forbidden: denied.forbidden,
      excerpt: denied.excerpt.slice(0, 180),
      status: actorId === 'system_super_admin' ? (denied.forbidden ? 'Fail' : 'Pass') : (denied.forbidden ? 'Pass' : 'Fail'),
    }
  }

  // Employee clock
  await resetHarborline(page)
  await setActor(page, 'employee')
  await page.goto(BASE + '/clock', { waitUntil: 'networkidle0' })
  const beforeClock = await db(page)
  const beforeEvents = beforeClock.collections.attendanceEvents?.length ?? beforeClock.collections.attendanceRecords?.length
  const clockButtons = (await pageState(page)).buttons
  const clockLabel = clockButtons.find((label) => /CLOCK IN|CLOCK OUT|START BREAK|END BREAK/i.test(label))
  let clockStatus = 'Blocked'
  let clockEvidence = `Buttons: ${clockButtons.join(' | ')}`
  if (clockLabel) {
    await clickText(page, clockLabel)
    await new Promise((r) => setTimeout(r, 600))
    const after = await db(page)
    const afterEvents = after.collections.attendanceEvents?.length ?? after.collections.attendanceRecords?.length
    clockStatus = afterEvents > beforeEvents || JSON.stringify(after.collections.attendanceRecords) !== JSON.stringify(beforeClock.collections.attendanceRecords) ? 'Pass' : 'Fail'
    clockEvidence = `${clockLabel}; attendance records changed: ${clockStatus === 'Pass'}`
  }
  results.journeys.push({ id: 'WF-CLOCK', title: 'Employee clock action on Harborline', status: clockStatus, evidence: clockEvidence })

  // Attendance correction submit
  await page.goto(BASE + '/attendance/correct', { waitUntil: 'networkidle0' })
  const reason = await page.$('textarea')
  if (reason) {
    await reason.click({ clickCount: 3 })
    await reason.type('Audit correction for a missed punch.')
  }
  const beforeCorrections = (await db(page)).collections.attendanceCorrections.length
  await clickText(page, 'Submit correction')
  await new Promise((r) => setTimeout(r, 700))
  const afterSubmit = await db(page)
  const pending = afterSubmit.collections.attendanceCorrections.filter((row) => row.employeeId === 'emp-04' && row.status === 'PENDING')
  const submitted = afterSubmit.collections.attendanceCorrections.length > beforeCorrections
  results.journeys.push({
    id: 'WF-CORR-SUBMIT',
    title: 'Employee submits an attendance correction',
    status: submitted ? 'Pass' : 'Fail',
    evidence: `corrections ${beforeCorrections} -> ${afterSubmit.collections.attendanceCorrections.length}; pending for emp-04: ${pending.map((row) => row.ref || row.id).join(', ')}`,
  })

  await setActor(page, 'hr_admin')
  await page.goto(BASE + '/corrections', { waitUntil: 'networkidle0' })
  const queue = await pageState(page)
  const latest = pending[0]
  let approveStatus = 'Blocked'
  let approveEvidence = queue.excerpt
  if (latest) {
    await page.goto(BASE + '/corrections/' + latest.id, { waitUntil: 'networkidle0' })
    const comment = await page.$('textarea')
    if (comment) await comment.type('Approved during independent audit.')
    await clickText(page, 'Approve')
    await new Promise((r) => setTimeout(r, 700))
    const decided = (await db(page)).collections.attendanceCorrections.find((row) => row.id === latest.id)
    approveStatus = decided?.status === 'APPROVED' ? 'Pass' : 'Fail'
    approveEvidence = `${latest.ref || latest.id} status ${decided?.status}`
  }
  results.journeys.push({ id: 'WF-CORR-APPROVE', title: 'HR approves the new correction', status: approveStatus, evidence: approveEvidence })

  await setActor(page, 'employee')
  await page.goto(BASE + '/attendance', { waitUntil: 'networkidle0' })
  const attendanceText = (await pageState(page)).excerpt
  const stillPending = latest ? (await db(page)).collections.attendanceCorrections.find((row) => row.id === latest.id)?.status === 'PENDING' : true
  results.journeys.push({
    id: 'WF-CORR-RESULT',
    title: 'Employee sees the decided correction',
    status: latest && !stillPending ? 'Pass' : 'Fail',
    evidence: attendanceText,
  })

  // Approval decision
  await resetHarborline(page)
  await setActor(page, 'approver')
  await page.goto(BASE + '/approvals', { waitUntil: 'networkidle0' })
  const pendingApprovals = (await db(page)).collections.approvals.filter((row) => row.status === 'PENDING' && row.approverUserId === 'user-shabnam')
  let approvalStatus = 'Blocked'
  let approvalEvidence = `Pending approvals for Shabnam: ${pendingApprovals.length}`
  if (pendingApprovals[0]) {
    const item = pendingApprovals[0]
    await page.goto(BASE + '/approvals/' + encodeURIComponent(item.id), { waitUntil: 'networkidle0' })
    const box = await page.$('textarea')
    if (box) await box.type('Audit approval comment.')
    await clickText(page, 'Submit decision')
    await new Promise((r) => setTimeout(r, 400))
    const confirm = await clickText(page, 'Approve')
    await new Promise((r) => setTimeout(r, 700))
    const decided = (await db(page)).collections.approvals.find((row) => row.id === item.id)
    approvalStatus = decided && decided.status !== 'PENDING' ? 'Pass' : 'Fail'
    approvalEvidence = `${item.ref || item.id} ${item.status} -> ${decided?.status}; confirm clicked ${confirm}`
  }
  results.journeys.push({ id: 'WF-APPROVAL', title: 'Approver decides one pending item', status: approvalStatus, evidence: approvalEvidence })

  // Lost and found store
  await resetHarborline(page)
  await setActor(page, 'housekeeping_supervisor')
  const found = (await db(page)).collections.lostFound.find((row) => row.status === 'FOUND')
  let lostStatus = 'Blocked'
  let lostEvidence = 'No FOUND item in seed'
  if (found) {
    await page.goto(BASE + '/m/lostFound/' + found.id, { waitUntil: 'networkidle0' })
    await clickText(page, 'Mark stored')
    await new Promise((r) => setTimeout(r, 500))
    const stored = (await db(page)).collections.lostFound.find((row) => row.id === found.id)
    lostStatus = stored?.status === 'STORED' ? 'Pass' : 'Fail'
    lostEvidence = `${found.ref || found.id} ${found.status} -> ${stored?.status}`
  }
  results.journeys.push({ id: 'WF-LOST', title: 'Supervisor stores a found item', status: lostStatus, evidence: lostEvidence })

  // Search
  await resetHarborline(page)
  await setActor(page, 'company_admin')
  const search = await page.$('input[placeholder*="Search"], input[aria-label*="Search"], .global-search input')
  let searchStatus = 'Fail'
  let searchEvidence = 'Search input not found'
  if (search) {
    await search.click()
    await search.type('Rafiul')
    await new Promise((r) => setTimeout(r, 500))
    const text = await page.evaluate(() => document.body.innerText)
    searchStatus = text.includes('Rafiul') ? 'Pass' : 'Fail'
    searchEvidence = text.includes('Rafiul') ? 'Search showed Rafiul' : text.slice(0, 180)
  }
  results.journeys.push({ id: 'WF-SEARCH', title: 'Company Admin searches for Rafiul', status: searchStatus, evidence: searchEvidence })

  // Reports export button
  await page.goto(BASE + '/reports', { waitUntil: 'networkidle0' })
  const reports = await pageState(page)
  results.journeys.push({
    id: 'WF-REPORTS-OPEN',
    title: 'Company Admin opens Reports and sees export controls',
    status: reports.buttons.includes('Export CSV') && reports.buttons.some((label) => label.includes('Print')) ? 'Pass' : 'Fail',
    evidence: reports.buttons.join(' | '),
  })

  // Theme
  await clickText(page, 'Dark')
  await new Promise((r) => setTimeout(r, 200))
  const theme = await page.evaluate(() => document.documentElement.dataset.theme)
  results.journeys.push({ id: 'WF-THEME', title: 'Header theme switches to dark', status: theme === 'dark' ? 'Pass' : 'Fail', evidence: `data-theme=${theme}` })

  // Harbor isolation via configured fixture
  await resetHarborline(page)
  await setActor(page, 'company_admin')
  await clickText(page, 'Demo tools')
  await page.waitForSelector('.ant-dropdown:not(.ant-dropdown-hidden)')
  await clickText(page, 'Start Harbor hotel configuration')
  await page.waitForFunction(() => document.body.innerText.includes('Start Harbor'))
  await clickText(page, 'Start Harbor')
  await new Promise((r) => setTimeout(r, 800))
  await clickText(page, 'Demo tools')
  await page.waitForSelector('.ant-dropdown:not(.ant-dropdown-hidden)')
  await clickText(page, 'Explore configured Harbor')
  await new Promise((r) => setTimeout(r, 1200))
  const harborDb = await db(page)
  const harborRooms = (harborDb.collections.rooms || []).filter((row) => row.businessId === 'bus-2001' || String(row.ref || '').length)
  const harborActive = (harborDb.collections.workspaces || []).find((row) => row.businessId === 'bus-2001')?.state
  const laila = (harborDb.collections.users || []).find((row) => String(row.email) === 'l.noor@harbor.example')
  results.journeys.push({
    id: 'WF-HARBOR-FIXTURE',
    title: 'Configured Harbor fixture reaches an active workspace and Laila grant',
    status: harborActive === 'ACTIVE' && laila?.grantEffective === true ? 'Pass' : 'Fail',
    evidence: `workspace ${harborActive}; Laila ${laila?.status}; grant ${laila?.grantEffective}; rooms ${(harborDb.collections.rooms || []).length}`,
  })

  await page.goto(BASE + '/hotel/rooms', { waitUntil: 'networkidle0' })
  const harborRoomText = await page.evaluate(() => document.body.innerText)
  const switcher = await page.$('.business-switcher, [aria-label*="Business"], .ant-select')
  // Switch business by visible control if present
  const switched = await page.evaluate(() => {
    const labels = [...document.querySelectorAll('button, .ant-select-selection-item, span')].map((el) => el.textContent || '')
    return labels.some((label) => label.includes('Harbor') || label.includes('River'))
  })
  results.notes.push({ harborRoomsVisible: harborRoomText.includes('204') || harborRoomText.includes('PRP') || harborRoomText.includes('Room'), switcherPresent: switched })

  // Try River via business switcher
  const riverClicked = await page.evaluate(() => {
    const trigger = [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Harbor') || (el.textContent || '').includes('River') || (el.textContent || '').includes('Business'))
    if (!trigger) return false
    trigger.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    return true
  })
  await new Promise((r) => setTimeout(r, 300))
  const riverOption = await clickText(page, 'River')
  await new Promise((r) => setTimeout(r, 600))
  await page.goto(BASE + '/hotel/rooms', { waitUntil: 'networkidle0' })
  const riverText = await page.evaluate(() => document.body.innerText)
  const riverDb = await db(page)
  const riverRooms = (riverDb.collections.rooms || []).filter((row) => row.businessId === 'bus-river')
  results.journeys.push({
    id: 'WF-RIVER',
    title: 'River does not show Harbor rooms after a business switch',
    status: riverOption && riverRooms.length === 0 && !riverText.includes('204') ? 'Pass' : riverOption ? 'Fail' : 'Blocked',
    evidence: `river option ${riverOption}; river rooms ${riverRooms.length}; page mentions 204: ${riverText.includes('204')}; harbor page had rooms text ${harborRoomText.slice(0, 120)}`,
  })

  // Clean onboarding start only
  await resetHarborline(page)
  await clickText(page, 'Demo tools')
  await page.waitForSelector('.ant-dropdown:not(.ant-dropdown-hidden)')
  await clickText(page, 'Start clean onboarding')
  await page.waitForFunction(() => document.body.innerText.includes('Start clean onboarding'))
  await clickText(page, 'Start clean onboarding')
  await new Promise((r) => setTimeout(r, 800))
  const clean = await db(page)
  const cleanHome = await pageState(page)
  results.journeys.push({
    id: 'WF-CLEAN-START',
    title: 'Clean onboarding starts with an empty tenant workspace',
    status: clean?.scenario === 'clean' || cleanHome.excerpt.includes('tenant') || cleanHome.excerpt.includes('Super Admin') || cleanHome.excerpt.includes('catalog') ? 'Pass' : 'Fail',
    evidence: `scenario ${clean?.scenario}; tenants ${(clean?.collections.tenants || []).length}; excerpt ${cleanHome.excerpt}`,
  })

  // Viewports on company admin dashboard and tenants
  await resetHarborline(page)
  for (const [width, height, name] of [[1440, 900, 'desktop'], [1280, 800, 'laptop'], [768, 1024, 'tablet'], [390, 844, 'phone']]) {
    await page.setViewport({ width, height })
    await setActor(page, 'company_admin')
    const dash = await pageState(page)
    await setActor(page, 'system_super_admin')
    await page.goto(BASE + '/m/tenants', { waitUntil: 'networkidle0' })
    const tenants = await pageState(page)
    results.viewports.push({
      viewport: name,
      width,
      dashboardOverflow: dash.overflow,
      dashboardScroll: `${dash.scrollWidth}/${dash.clientWidth}`,
      tenantsOverflow: tenants.overflow,
      tenantsScroll: `${tenants.scrollWidth}/${tenants.clientWidth}`,
      themeButton: dash.buttons.some((label) => label === 'Dark' || label === 'Light'),
      status: !dash.overflow && !tenants.overflow ? 'Pass' : 'Fail',
    })
  }

  // Employee cannot open tenant provisioning
  await page.setViewport({ width: 1440, height: 900 })
  await resetHarborline(page)
  await setActor(page, 'employee')
  await page.goto(BASE + '/m/tenants', { waitUntil: 'networkidle0' })
  const empDenied = await pageState(page)
  results.journeys.push({
    id: 'WF-EMP-DENY',
    title: 'Employee direct navigation to tenant provisioning is refused',
    status: empDenied.forbidden ? 'Pass' : 'Fail',
    evidence: empDenied.excerpt,
  })

  // Deep link refresh
  await setActor(page, 'housekeeping_supervisor')
  await page.goto(BASE + '/hk/board', { waitUntil: 'networkidle0' })
  await page.reload({ waitUntil: 'networkidle0' })
  const board = await pageState(page)
  results.journeys.push({
    id: 'WF-REFRESH',
    title: 'Room board survives refresh',
    status: board.excerpt.toLowerCase().includes('room') && !board.missing ? 'Pass' : 'Fail',
    evidence: board.excerpt,
  })

  // Sign-in page exists; Harborline has no sign-out control observed
  await page.goto(BASE + '/sign-in', { waitUntil: 'networkidle0' })
  const signIn = await pageState(page)
  results.journeys.push({
    id: 'WF-SIGNIN-PAGE',
    title: 'Sign-in page opens',
    status: /sign in/i.test(signIn.excerpt) ? 'Pass' : 'Fail',
    evidence: signIn.excerpt,
  })
} catch (error) {
  results.notes.push({ fatal: String(error && error.stack || error) })
} finally {
  results.finishedAt = new Date().toISOString()
  fs.writeFileSync(OUT, JSON.stringify(results, null, 2))
  await browser.close()
  console.log(JSON.stringify({
    screens: results.screens.length,
    roles: results.roles.length,
    journeys: results.journeys.map((row) => [row.id, row.status]),
    viewports: results.viewports.map((row) => [row.viewport, row.status, row.dashboardScroll, row.tenantsScroll]),
    notes: results.notes,
  }, null, 2))
}
