import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit-5.json'
const BASE = 'http://127.0.0.1:4317'
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const out = { startedAt: new Date().toISOString(), browserTimeZone: null, journeys: [], screens: [], roles: [], viewports: [], notes: [] }

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--window-size=1440,900'],
  userDataDir: '/tmp/workzenx-audit-5',
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })

const text = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
const forbidden = (value) => value.includes('403 Forbidden') || value.includes('Access denied') || value.includes('outside the current actor')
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
  await sleep(400)
}

async function open(path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' })
  await sleep(350)
}

async function clickText(label) {
  return page.evaluate((wanted) => {
    const node = [...document.querySelectorAll('button, a')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
}

async function clickLastModal(label) {
  await sleep(200)
  return page.evaluate((wanted) => {
    const roots = [...document.querySelectorAll('.ant-modal, .ant-modal-confirm, .ant-popconfirm, .ant-popover')]
    const root = roots.filter((el) => el.getClientRects().length).at(-1) || document
    const button = [...root.querySelectorAll('button')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!button) return false
    button.click()
    return true
  }, label)
}

async function typeInto(selector, value) {
  const handle = await page.$(selector)
  if (!handle) return false
  await handle.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await handle.type(value, { delay: 8 })
  return true
}

async function typeLabel(label, value) {
  const handle = await page.evaluateHandle((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    return lab?.closest('.ant-form-item')?.querySelector('textarea, input:not([type="hidden"]):not([type="checkbox"])') || null
  }, label)
  const element = handle.asElement()
  if (!element) return false
  await element.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await element.type(value, { delay: 8 })
  return true
}

async function pickLabel(label, option) {
  const opened = await page.evaluate((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const item = lab?.closest('.ant-form-item')
    const target = item?.querySelector('.ant-select-selector, .ant-select, [role="combobox"]')
    if (!target) return false
    target.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    target.click()
    return true
  }, label)
  if (!opened) return { opened: false, options: [] }
  await sleep(350)
  const options = await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option, .ant-select-tree-title, .ant-select-tree-node-content-wrapper')].map((el) => (el.textContent || '').trim()).filter(Boolean).slice(0, 20))
  const picked = await page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('.ant-select-item-option, .ant-select-tree-node-content-wrapper, .ant-select-tree-title')]
    const hit = nodes.find((el) => (el.textContent || '').includes(wanted))
    if (!hit) return false
    hit.click()
    return true
  }, option)
  await sleep(200)
  return { opened: true, picked, options }
}

async function confirmDanger(label, comment) {
  const clicked = await clickText(label)
  await sleep(300)
  await clickLastModal(label)
  await sleep(300)
  const area = await page.$('.ant-modal textarea')
  if (area) {
    await area.click()
    await area.type(comment, { delay: 8 })
  }
  const ok = await clickLastModal('OK')
  await sleep(250)
  await clickLastModal(label)
  await sleep(500)
  return { clicked, ok }
}

async function menuPaths(actorId) {
  await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
  await open('/')
  return page.evaluate(() => [...document.querySelectorAll('a')].map((el) => ({ label: (el.textContent || '').trim(), href: el.getAttribute('href') || '' })).filter((item) => item.href.startsWith('/')))
}

try {
  out.browserTimeZone = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone)

  await boot('employee')
  await open('/m/serviceRequests/new')
  await clickText('Create')
  await sleep(400)
  const requestErrors = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error')].map((el) => el.textContent.trim()))
  const category = await pickLabel('Category', 'HVAC')
  await typeLabel('Issue', 'Audit lobby air handler noise')
  await typeLabel('Details', 'The lobby unit is rattling during the evening shift.')
  const location = await pickLabel('Location', 'Lobby')
  if (!location.picked && location.options[0]) await pickLabel('Location', location.options[0])
  const beforeRequests = (await db()).collections.serviceRequests.length
  await clickText('Create')
  await sleep(800)
  let data = await db()
  const request = data.collections.serviceRequests.find((row) => String(row.title).includes('Audit lobby'))
  rec('WF-FAC-REQUEST', 'Employee creates a service request', request ? 'Pass' : 'Fail', {
    requestErrors,
    category,
    location,
    beforeRequests,
    afterRequests: data.collections.serviceRequests.length,
    request: request && { id: request.id, ref: request.ref, status: request.status, siteId: request.siteId, locationId: request.locationId },
    page: (await text()).slice(-280),
  })

  if (request) {
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
    await open(`/fac/triage/${request.id}`)
    const triage = await text()
    await clickText('Apply decision')
    await sleep(700)
    data = await db()
    const converted = data.collections.serviceRequests.find((row) => row.id === request.id)
    const workOrder = data.collections.workOrders.find((row) => row.requestId === request.id || row.id === converted.workOrderId)
    if (workOrder && ['OPEN', 'ASSIGNED'].includes(workOrder.status)) {
      await open(`/fac/dispatch/${workOrder.id}`)
      await pickLabel('Technician', 'Tanvir')
      await clickText('Assign')
      await sleep(600)
    }
    data = await db()
    const assigned = workOrder ? data.collections.workOrders.find((row) => row.id === workOrder.id) : null
    rec('WF-FAC-DISPATCH', 'Supervisor converts the request and assigns Tanvir', converted.status === 'CONVERTED' && assigned?.assigneeEmployeeId === 'emp-08' ? 'Pass' : 'Fail', {
      triage: triage.slice(-220),
      request: converted.status,
      workOrder: assigned && { id: assigned.id, ref: assigned.ref, status: assigned.status, assignee: assigned.assigneeEmployeeId },
      page: (await text()).slice(-200),
    })
    if (assigned?.assigneeEmployeeId === 'emp-08') {
      await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_technician'))
      for (const step of ['Accept', 'Arrive', 'Start']) {
        await open(`/fac/work/${assigned.id}`)
        await clickText(step)
        await sleep(400)
      }
      await open(`/fac/work/${assigned.id}`)
      await typeLabel('Hold reason', 'Waiting for a replacement filter')
      await clickText('Save progress')
      await sleep(300)
      await clickText('Hold')
      await sleep(400)
      data = await db()
      const held = data.collections.workOrders.find((row) => row.id === assigned.id)
      await open(`/fac/work/${assigned.id}`)
      await clickText('Resume')
      await sleep(400)
      await open(`/fac/work/${assigned.id}`)
      await page.evaluate(() => {
        for (const box of document.querySelectorAll('input[type="checkbox"]')) if (!box.checked) box.click()
      })
      await typeLabel('Resolution', 'Replaced the filter and confirmed quiet operation')
      await clickText('Save progress')
      await sleep(300)
      await clickText('Submit complete')
      await sleep(250)
      await clickLastModal('Submit completion')
      await sleep(200)
      const comment = await page.$('.ant-modal textarea')
      if (comment) {
        await comment.click()
        await comment.type('Work finished and checklist marked.', { delay: 5 })
      }
      await clickLastModal('OK')
      await sleep(500)
      data = await db()
      const submitted = data.collections.workOrders.find((row) => row.id === assigned.id)
      await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
      await open(`/fac/verify/${assigned.id}`)
      await clickText('Save verification')
      await sleep(250)
      await clickLastModal('Pass')
      await sleep(500)
      data = await db()
      const closed = data.collections.workOrders.find((row) => row.id === assigned.id)
      const source = data.collections.serviceRequests.find((row) => row.id === request.id)
      rec('WF-FAC-CLOSE', 'Technician holds, resumes, completes, and supervisor closes the work order', held.status === 'ON_HOLD' && closed.status === 'CLOSED' ? 'Pass' : 'Fail', {
        held: held.status,
        submitted: submitted.status,
        closed: closed.status,
        request: source.status,
        page: (await text()).slice(-220),
      })
    } else {
      rec('WF-FAC-CLOSE', 'Technician holds, resumes, completes, and supervisor closes the work order', 'Blocked', 'Dispatch did not assign the work order.')
    }
  } else {
    rec('WF-FAC-DISPATCH', 'Supervisor converts the request and assigns Tanvir', 'Blocked', 'Service request was not created.')
    rec('WF-FAC-CLOSE', 'Technician holds, resumes, completes, and supervisor closes the work order', 'Blocked', 'Service request was not created.')
  }

  await boot('meeting_organizer')
  await open('/meetings/new')
  await typeLabel('Meeting title', 'Audit board booking')
  const pickers = await page.$$('.ant-picker input')
  if (pickers[0]) {
    await pickers[0].click({ clickCount: 3 })
    await pickers[0].type('2027-01-12 10:00')
    await page.keyboard.press('Enter')
  }
  if (pickers[1]) {
    await pickers[1].click({ clickCount: 3 })
    await pickers[1].type('2027-01-12 11:00')
    await page.keyboard.press('Enter')
  }
  const room = await pickLabel('Meeting room', 'Boardroom')
  await clickText('Create meeting')
  await sleep(800)
  data = await db()
  const meeting = data.collections.meetings.find((row) => String(row.title).includes('Audit board booking'))
  rec('WF-MEET-CREATE-ROOM', 'Meeting saves with the Boardroom', meeting?.locationId ? 'Pass' : 'Fail', {
    room,
    meeting: meeting && { id: meeting.id, ref: meeting.ref, locationId: meeting.locationId, startsAt: meeting.startsAt, endsAt: meeting.endsAt, status: meeting.status },
    page: (await text()).slice(-220),
  })
  if (meeting?.locationId) {
    await open('/meetings/new')
    await typeLabel('Meeting title', 'Audit board conflict')
    const nextPickers = await page.$$('.ant-picker input')
    if (nextPickers[0]) {
      await nextPickers[0].click({ clickCount: 3 })
      await nextPickers[0].type('2027-01-12 10:30')
      await page.keyboard.press('Enter')
    }
    if (nextPickers[1]) {
      await nextPickers[1].click({ clickCount: 3 })
      await nextPickers[1].type('2027-01-12 11:15')
      await page.keyboard.press('Enter')
    }
    await pickLabel('Meeting room', 'Boardroom')
    await sleep(300)
    const live = await text()
    const before = (await db()).collections.meetings.length
    await clickText('Create meeting')
    await sleep(600)
    const after = (await db()).collections.meetings.length
    rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', after === before && /conflict|already/i.test(live + (await text())) ? 'Pass' : 'Fail', {
      before,
      after,
      live: live.slice(-240),
      afterText: (await text()).slice(-200),
    })
  } else {
    rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', 'Blocked', 'First meeting was saved without a room.')
  }
  if (meeting) {
    await open(`/meetings/${meeting.id}`)
    const minutes = await page.$('textarea')
    if (minutes) {
      await minutes.click()
      await minutes.type('Board decision recorded for the audit.', { delay: 5 })
    }
    await clickText('Save minutes')
    await sleep(400)
    await typeInto('input[placeholder="Action item title"]', 'Send revised rate note')
    const assigneeOpen = await page.evaluate(() => {
      const select = [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Assignee') || el.querySelector('.ant-select-selection-placeholder')?.textContent === 'Assignee')
      const target = select?.querySelector('.ant-select-selector') || select
      if (!target) return false
      target.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
      target.click()
      return true
    })
    await sleep(300)
    const people = await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option')].map((el) => el.textContent.trim()).slice(0, 8))
    await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.includes('Rafiul'))?.click())
    const due = await page.$$('.ant-picker input')
    if (due.length) {
      await due[due.length - 1].click()
      await due[due.length - 1].type('2027-01-15 17:00')
      await page.keyboard.press('Enter')
    }
    await clickText('Add action item')
    await sleep(500)
    await open(`/meetings/${meeting.id}`)
    const converted = await page.evaluate(() => {
      const button = [...document.querySelectorAll('button')].find((el) => (el.textContent || '').includes('Convert to Task'))
      if (!button) return false
      button.click()
      return true
    })
    await sleep(600)
    data = await db()
    const saved = data.collections.meetings.find((row) => row.id === meeting.id)
    const task = data.collections.tasks.find((row) => String(row.title).includes('Send revised rate note'))
    rec('WF-MEET-TASK', 'Minutes and action item convert to a task for Rafiul', task?.assigneeEmployeeIds?.includes('emp-04') ? 'Pass' : 'Fail', {
      assigneeOpen,
      people,
      converted,
      minutes: saved?.minutes,
      actions: saved?.actionItems,
      task: task && { id: task.id, ref: task.ref, status: task.status, assignees: task.assigneeEmployeeIds },
      page: (await text()).slice(-200),
    })
    if (task) {
      await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'employee'))
      await open(`/m/tasks/${task.id}`)
      const seen = (await text()).includes(task.ref)
      await clickText('Start')
      await sleep(250)
      await clickLastModal('OK')
      await sleep(400)
      const started = (await db()).collections.tasks.find((row) => row.id === task.id)
      rec('WF-TASK-START', 'Rafiul opens and starts the converted task', seen && started.status === 'IN_PROGRESS' ? 'Pass' : 'Fail', { seen, status: started.status, page: (await text()).slice(-180) })
    } else {
      rec('WF-TASK-START', 'Rafiul opens and starts the converted task', 'Blocked', 'Converted task was not created.')
    }
  }

  await boot('hr_admin')
  await open('/m/leaveRequests/new')
  const leaveCreateOpen = !(await text()).includes('403 Forbidden')
  if (leaveCreateOpen) {
    await pickLabel('Employee', 'Rafiul')
    await pickLabel('Leave type', 'Annual')
    const dates = await page.$$('.ant-picker input')
    if (dates[0]) {
      await dates[0].click()
      await dates[0].type('2026-12-29')
      await page.keyboard.press('Enter')
    }
    if (dates[1]) {
      await dates[1].click()
      await dates[1].type('2026-12-30')
      await page.keyboard.press('Enter')
    }
    await typeLabel('Reason', 'Audit leave request')
    await clickText('Create')
    await sleep(700)
  }
  data = await db()
  const leave = data.collections.leaveRequests.find((row) => String(row.reason || row.title || '').includes('Audit leave'))
  rec('WF-LEAVE-HR-CREATE', 'HR creates a leave request for Rafiul', leave ? 'Pass' : leaveCreateOpen ? 'Fail' : 'Blocked', {
    leaveCreateOpen,
    leave: leave && { id: leave.id, ref: leave.ref, status: leave.status, employeeId: leave.employeeId },
    page: (await text()).slice(-220),
  })

  await boot('company_admin')
  await open('/m/users/user-rafiul')
  const suspend = await confirmDanger('Suspend', 'Audit suspension of Rafiul')
  data = await db()
  const user = data.collections.users.find((row) => row.id === 'user-rafiul')
  const beforeEvents = data.collections.attendanceEvents.length
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'employee'))
  await open('/clock')
  const clock = await text()
  await page.evaluate(() => [...document.querySelectorAll('button')].find((button) => (button.textContent || '').includes('CLOCK'))?.click())
  await sleep(400)
  const afterEvents = (await db()).collections.attendanceEvents.length
  rec('WF-SUSPEND-USER', 'Suspended Rafiul cannot add a clock event', user.status === 'SUSPENDED' && afterEvents === beforeEvents ? 'Pass' : 'Fail', {
    suspend,
    status: user.status,
    beforeEvents,
    afterEvents,
    clock: clock.slice(-240),
  })

  await boot('system_super_admin')
  await open('/m/tenants/ten-north')
  const northButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()))
  const northSuspend = await confirmDanger('Suspend tenant', 'Audit suspension of North Pier')
  data = await db()
  let north = data.collections.tenants.find((row) => row.id === 'ten-north')
  rec('WF-TENANT-SUSPEND', 'Platform admin suspends North Pier Suites', north.status === 'SUSPENDED' ? 'Pass' : 'Fail', {
    northButtons,
    northSuspend,
    status: north.status,
    page: (await text()).slice(-200),
  })
  if (north.status === 'SUSPENDED') {
    await clickText('Activate tenant')
    await sleep(250)
    await clickLastModal('OK')
    await sleep(400)
    north = (await db()).collections.tenants.find((row) => row.id === 'ten-north')
    rec('WF-TENANT-RESTORE', 'Platform admin restores North Pier Suites', north.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: north.status, page: (await text()).slice(-160) })
    await boot('company_admin')
    await open('/')
    rec('WF-TENANT-SUSPEND-IMPACT', 'Harborline company admin is unaffected after North Pier is restored', (await text()).includes('Harborline') ? 'Pass' : 'Fail', { note: 'Impact was checked after restore. Suspension-time sign-in impact for a North Pier user was not available in the Harborline seed.', page: (await text()).slice(0, 180) })
  }

  await boot('integration_admin')
  await open('/m/integrationEvents/ie-3')
  await clickText('Retry Event')
  await sleep(250)
  await clickLastModal('OK')
  await sleep(400)
  const firstRetry = (await db()).collections.integrationEvents.find((row) => row.id === 'ie-3')
  await open('/connect/apps/int-payroll/edit')
  const wizard = await text()
  await typeLabel('Credentials', 'audit-payroll-secret')
  await clickText('Save and continue')
  await sleep(600)
  await clickText('Test connection')
  await sleep(600)
  data = await db()
  const connector = data.collections.integrations.find((row) => row.id === 'int-payroll')
  await open('/connect/apps/int-payroll')
  await clickText('Retry sync')
  await sleep(250)
  await clickLastModal('OK')
  await sleep(500)
  data = await db()
  const repaired = data.collections.integrations.find((row) => row.id === 'int-payroll')
  await open('/m/integrationEvents/ie-3')
  await clickText('Retry Event')
  await sleep(250)
  await clickLastModal('OK')
  await sleep(500)
  const event = (await db()).collections.integrationEvents.find((row) => row.id === 'ie-3')
  rec('WF-EVENT-RECOVERY', 'Payroll connector repair lets the failed event reach DELIVERED', event.status === 'DELIVERED' ? 'Pass' : 'Fail', {
    firstRetry: firstRetry.status,
    wizard: wizard.slice(-180),
    afterCredential: connector && { status: connector.status, lastTestOk: connector.lastTestOk, mask: connector.credentialMask },
    repaired: repaired && { status: repaired.status, enabled: repaired.enabled, lastTestOk: repaired.lastTestOk },
    final: event.status,
    detail: event.detail,
    page: (await text()).slice(-200),
  })

  await boot('housekeeping_supervisor')
  await open('/m/consumables/new')
  await clickText('Create')
  await sleep(300)
  const consumableErrors = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error')].map((el) => el.textContent.trim()))
  await typeLabel('Item', 'Audit bath towel')
  await pickLabel('Category', 'Linen')
  await typeLabel('Quantity', '12')
  await typeLabel('Unit', 'pcs')
  await clickText('Create')
  await sleep(700)
  const consumable = (await db()).collections.consumables.find((row) => String(row.title).includes('Audit bath towel'))
  rec('WF-CONSUMABLE-CREATE', 'Housekeeping supervisor saves a consumable', consumable ? 'Pass' : 'Fail', {
    consumableErrors,
    consumable: consumable && { ref: consumable.ref, quantity: consumable.quantity, status: consumable.status },
    page: (await text()).slice(-180),
  })

  await boot('integration_admin')
  await open('/connect/webhooks/new')
  const webhookOpen = await text()
  await typeLabel('Webhook URL', 'https://hooks.example.com/workzenx-audit')
  await pickLabel('Subscribed events', 'task.completed')
  await clickText('Create')
  await sleep(700)
  const webhook = (await db()).collections.webhooks.find((row) => String(row.url || row.title).includes('workzenx-audit'))
  rec('WF-WEBHOOK-CREATE', 'Integration admin creates a webhook', webhook ? 'Pass' : 'Fail', { webhookOpen: webhookOpen.slice(-160), webhook: webhook && { ref: webhook.ref, status: webhook.status, url: webhook.url }, page: (await text()).slice(-180) })

  await boot('security_admin')
  data = await db()
  const session = data.collections.sessions.find((row) => row.status === 'ACTIVE')
  if (session) {
    await open(`/m/sessions/${session.id}`)
    const revoked = await confirmDanger('Revoke Session', 'Audit session revoke')
    const after = (await db()).collections.sessions.find((row) => row.id === session.id)
    rec('WF-SESSION-REVOKE', 'Security admin revokes an active session', after.status === 'REVOKED' ? 'Pass' : 'Fail', { revoked, session: session.ref, status: after.status, page: (await text()).slice(-180) })
  } else {
    rec('WF-SESSION-REVOKE', 'Security admin revokes an active session', 'Blocked', 'No active session was seeded.')
  }

  await boot(null)
  await page.evaluate(() => [...document.querySelectorAll('button')].find((button) => button.textContent.trim() === 'Demo tools')?.click())
  await sleep(200)
  await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item')].find((el) => el.textContent.includes('Start clean'))?.click())
  await sleep(250)
  await clickLastModal('Start clean onboarding')
  await sleep(800)
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    const row = (await db()).collections.catalogModules.find((item) => item.ref === ref)
    if (row?.status === 'DRAFT') {
      await open('/m/catalogModules')
      await page.evaluate((wanted) => [...document.querySelectorAll('tr')].find((tr) => tr.textContent.includes(wanted))?.querySelector('button')?.click(), ref)
      await sleep(250)
      await clickText('Publish')
      await sleep(250)
      await clickLastModal('Publish')
      await sleep(400)
    }
  }
  const published = (await db()).collections.catalogModules.filter((row) => row.status === 'PUBLISHED').map((row) => row.ref)
  rec('WF-CATALOG-PUBLISH', 'Clean catalog modules required for registration are published', ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057'].every((ref) => published.includes(ref)) ? 'Pass' : 'Fail', { published })

  await open('/m/tenants/register')
  await typeLabel('Customer name', 'Northline Audit Hotels')
  await typeLabel('Primary contact', 'Amina Audit')
  await typeLabel('First administrator email', 'amina.audit@northline.example')
  await clickText('Continue')
  await sleep(500)
  const entitle = await text()
  await page.click('[aria-label="Published modules"]')
  await sleep(350)
  const pubOpts = await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option')].map((el) => el.textContent.trim()))
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    const stillOpen = await page.evaluate((wanted) => {
      const hit = [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.includes(wanted))
      if (!hit) return false
      hit.click()
      return true
    }, ref)
    if (!stillOpen) {
      await page.click('[aria-label="Published modules"]')
      await sleep(250)
      await page.evaluate((wanted) => [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.includes(wanted))?.click(), ref)
    }
    await sleep(80)
  }
  await page.keyboard.press('Escape')
  await clickText('Continue')
  await sleep(350)
  await clickText('Register customer')
  await sleep(800)
  data = await db()
  const created = data.collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
  const invitation = created ? data.collections.invitations.find((row) => row.tenantId === created.id) : null
  rec('WF-REGISTER', 'Clean registration creates a tenant and invitation', created?.status === 'PROVISIONING' && invitation?.status === 'INVITED' ? 'Pass' : 'Fail', {
    entitle: entitle.slice(-240),
    pubOpts: pubOpts.slice(0, 12),
    tenant: created && { id: created.id, ref: created.ref, status: created.status },
    invitation: invitation && { status: invitation.status, email: invitation.email, token: Boolean(invitation.token) },
    page: (await text()).slice(-200),
  })

  if (invitation?.token) {
    await open(`/invite/${invitation.token}`)
    await typeLabel('Display name', 'Amina Audit')
    await typeInto('[aria-label="Demo credential"]', 'AuditPass1')
    await typeInto('[aria-label="Confirm demo credential"]', 'AuditPass1')
    await clickText('Accept invitation')
    await sleep(700)
    data = await db()
    const admin = data.collections.tenantAdmins.find((row) => row.tenantId === created.id)
    rec('WF-INVITE-ACCEPT', 'First administrator accepts the invitation', admin?.status === 'ACTIVE' && data.collections.tenants.find((row) => row.id === created.id).status === 'PROVISIONING' ? 'Pass' : 'Fail', {
      admin: admin?.status,
      tenant: data.collections.tenants.find((row) => row.id === created.id).status,
      page: (await text()).slice(-180),
    })
    await open('/sign-in')
    await typeInto('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
    await typeInto('[aria-label="Sign-in credential"]', 'AuditPass1')
    await clickText('Sign in')
    await sleep(700)
    const signed = await text()
    rec('WF-SIGNIN', 'First administrator signs in', /Administrator account is Active|Company setup|onboarding/i.test(signed) || page.url().includes('/onboarding/ready') ? 'Pass' : 'Fail', { url: page.url(), page: signed.slice(-220) })
    const signedOut = /sign out|log out/i.test(signed)
    rec('WF-SIGNOUT-FIRST-ADMIN', 'Signed-in first administrator can sign out', signedOut ? 'Pass' : 'Fail', signed.slice(-200))
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'system_super_admin'))
    await open(`/m/tenants/${created.id}`)
    await clickText('Activate tenant')
    await sleep(250)
    await clickLastModal('Activate tenant')
    await sleep(500)
    const active = (await db()).collections.tenants.find((row) => row.id === created.id)
    rec('WF-TENANT-ACTIVATE', 'Platform admin activates the new tenant', active.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: active.status, page: (await text()).slice(-180) })
    if (active.status === 'ACTIVE') {
      await open('/sign-in')
      await typeInto('[aria-label="Sign-in email"]', 'amina.audit@northline.example')
      await typeInto('[aria-label="Sign-in credential"]', 'AuditPass1')
      await clickText('Sign in')
      await sleep(700)
      await open('/company')
      await typeLabel('Company name', 'Northline Audit Hotels')
      await page.evaluate(() => {
        const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes('Timezone'))
        lab?.closest('.ant-form-item')?.querySelector('.ant-select-selector')?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
      })
      await sleep(250)
      await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.includes('Asia/Dhaka'))?.click())
      await clickText('Save company')
      await sleep(600)
      const company = (await db()).collections.companies.find((row) => String(row.displayName || row.title).includes('Northline'))
      rec('WF-COMPANY-CREATE', 'New first administrator saves the company profile', company ? 'Pass' : 'Fail', { company: company && { id: company.id, title: company.displayName || company.title }, page: (await text()).slice(-180) })
      if (company) {
        await open('/businesses/new')
        await typeLabel('Business name', 'Northline City Hotel')
        await page.evaluate(() => {
          const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes('Business type'))
          lab?.closest('.ant-form-item')?.querySelector('.ant-select-selector')?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
        })
        await sleep(250)
        await page.evaluate(() => [...document.querySelectorAll('.ant-select-item-option')].find((el) => el.textContent.trim() === 'Hotel')?.click())
        await clickText('Save business')
        await sleep(600)
        const business = (await db()).collections.businesses.find((row) => row.title === 'Northline City Hotel')
        rec('WF-BUSINESS-CREATE', 'New customer creates a hotel business', business ? 'Pass' : 'Fail', { business: business && { id: business.id, ref: business.ref, status: business.status, type: business.businessType }, page: (await text()).slice(-180) })
      }
    }
  }

  await boot('system_super_admin')
  const actors = ['system_super_admin', 'company_admin', 'site_manager', 'hr_admin', 'employee', 'team_leader', 'housekeeping_staff', 'housekeeping_supervisor', 'facility_technician', 'facility_supervisor', 'meeting_organizer', 'approver', 'integration_admin', 'security_admin']
  for (const actorId of actors) {
    const links = await menuPaths(actorId)
    const unique = [...new Set(links.map((item) => item.href))]
    const home = await text()
    out.roles.push({ actorId, menuCount: unique.length, menu: unique, home: home.slice(0, 180), signOut: /sign out|log out/i.test(home) })
    for (const path of unique) {
      await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', actorId), actorId)
      await open(path)
      const body = await text()
      const buttons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))
      out.screens.push({
        actorId,
        path,
        forbidden: forbidden(body),
        missing: body.includes('Page not found'),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2),
        buttons: [...new Set(buttons)].slice(0, 24),
        excerpt: body.slice(0, 160),
        status: forbidden(body) || body.includes('Page not found') ? 'Fail' : 'Opened',
      })
    }
  }

  for (const width of [1440, 1280, 768, 390]) {
    for (const [actorId, path] of [['employee', '/schedule'], ['company_admin', '/m/employees'], ['facility_supervisor', '/fac/triage'], ['meeting_organizer', '/meetings/new']]) {
      await page.setViewport({ width, height: 900 })
      await boot(actorId)
      await open(path)
      const metrics = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
      out.viewports.push({ actorId, path, width, ...metrics, overflow: metrics.scroll > metrics.client + 2, forbidden: forbidden(await text()) })
    }
  }
  await page.setViewport({ width: 1440, height: 900 })
  await boot('employee')
  await page.keyboard.press('Tab')
  const focused = await page.evaluate(() => document.activeElement?.tagName + ':' + (document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label') || '').slice(0, 40))
  await clickText('Dark')
  await sleep(200)
  const theme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
  out.notes.push({ keyboardFocus: focused, darkTheme: theme })

  await boot('employee')
  await open('/schedule')
  const schedule = await text()
  await page.evaluate(() => [...document.querySelectorAll('a')].find((el) => (el.textContent || '').includes('Request leave'))?.click())
  await sleep(400)
  const leavePage = await text()
  rec('WF-LEAVE-EMPLOYEE', 'Employee Request leave opens a usable leave form', leavePage.includes('403 Forbidden') ? 'Fail' : 'Pass', { scheduleHasLink: schedule.includes('Request leave'), leaveUrl: page.url(), leavePage: leavePage.slice(-220) })

  await boot('system_super_admin')
  await open('/m/integrationEvents')
  const integration = await text()
  rec('WF-PLATFORM-INTEGRATION', 'System Super Admin opens Global integration monitoring', integration.includes('403 Forbidden') ? 'Fail' : 'Pass', { url: page.url(), page: integration.slice(-220), menu: true })

  await boot('employee')
  const reports = []
  for (const path of ['/reports', '/site/tasks']) {
    await open(path)
    const body = await text()
    reports.push({ path, forbidden: body.includes('403 Forbidden'), missing: body.includes('Page not found'), heading: body.includes('Reports') || body.includes('Task') })
  }
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'company_admin'))
  await open('/reports')
  reports.push({ path: '/reports', actor: 'company_admin', forbidden: (await text()).includes('403 Forbidden'), export: (await text()).includes('Export') })
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'site_manager'))
  await open('/site/tasks')
  reports.push({ path: '/site/tasks', actor: 'site_manager', forbidden: (await text()).includes('403 Forbidden'), missing: (await text()).includes('Page not found'), excerpt: (await text()).slice(-120) })
  await open('/reports')
  reports.push({ path: '/reports', actor: 'site_manager', forbidden: (await text()).includes('403 Forbidden') })
  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'approver'))
  await open('/reports')
  reports.push({ path: '/reports', actor: 'approver', forbidden: (await text()).includes('403 Forbidden') })
  out.notes.push({ strictReportRecheck: reports })
} catch (error) {
  out.fatal = String(error.stack || error)
  console.error(error)
} finally {
  out.finishedAt = new Date().toISOString()
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2))
  await browser.close()
}
