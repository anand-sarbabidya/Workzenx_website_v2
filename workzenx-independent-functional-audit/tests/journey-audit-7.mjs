import fs from 'node:fs'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const OUT = '/agent/repos/tmp-581a7d263b7262b8/workzenx-independent-functional-audit/evidence/journey-audit-7.json'
const BASE = 'http://127.0.0.1:4317'
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const out = { startedAt: new Date().toISOString(), journeys: [], screens: [], roles: [], notes: [] }
const save = () => fs.writeFileSync(OUT, JSON.stringify(out, null, 2))

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox'],
  userDataDir: '/tmp/workzenx-audit-7',
})
const page = await browser.newPage()
page.setDefaultTimeout(15000)
await page.setViewport({ width: 1440, height: 900 })
const text = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim())
const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
const rec = (id, title, status, evidence) => {
  out.journeys.push({ id, title, status, evidence })
  save()
  console.log(status, id)
}

async function boot(actor) {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await page.evaluate((id) => {
    localStorage.clear()
    sessionStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    if (id) localStorage.setItem('workzenx.demo.actor', id)
  }, actor || null)
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await sleep(500)
}
async function open(path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' })
  await sleep(450)
}
async function clickText(label) {
  return page.evaluate((wanted) => {
    const node = [...document.querySelectorAll('button, a')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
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
async function typeLabel(label, value) {
  const handle = await page.evaluateHandle((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    return lab?.closest('.ant-form-item')?.querySelector('textarea, input:not([type="hidden"]):not([type="checkbox"])') || null
  }, label)
  const element = handle.asElement()
  if (!element) return false
  await element.click({ clickCount: 3 })
  await element.type(String(value), { delay: 8 })
  return true
}
async function openLabel(label) {
  await page.keyboard.press('Escape')
  await sleep(100)
  await page.evaluate((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const item = lab?.closest('.ant-form-item')
    const selector = item?.querySelector('.ant-select-selector, .ant-select, .ant-tree-select')
    selector?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    selector?.click()
    item?.querySelector('input')?.focus()
  }, label)
  await sleep(450)
}
async function options() {
  return page.evaluate(() => [...document.querySelectorAll('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option-content, .ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-tree-title, .ant-tree-select-dropdown .ant-select-tree-title')].map((el) => (el.textContent || '').trim()).filter(Boolean))
}
async function pick(option) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('.ant-select-item-option, .ant-select-tree-title, .ant-select-tree-node-content-wrapper')]
    const hit = nodes.find((el) => (el.textContent || '').includes(wanted) && el.getClientRects().length)
    if (!hit) return false
    hit.click()
    return true
  }, option)
}
async function setDate(label, value) {
  const handle = await page.evaluateHandle((wanted) => {
    const lab = [...document.querySelectorAll('label')].find((el) => (el.textContent || '').includes(wanted))
    return lab?.closest('.ant-form-item')?.querySelector('.ant-picker input') || null
  }, label)
  const element = handle.asElement()
  if (!element) return false
  await element.click({ clickCount: 3 })
  await element.type(value, { delay: 10 })
  await page.keyboard.press('Enter')
  return true
}

try {
  await boot('employee')
  await open('/m/serviceRequests/new')
  await openLabel('Category')
  const categoryOptions = await options()
  await pick('HVAC')
  await typeLabel('Issue', 'Audit lobby air handler noise')
  await typeLabel('Details', 'The lobby unit is rattling during the evening shift.')
  await openLabel('Location')
  const locationOptions = await options()
  const locationPicked = await pick('Lobby') || (locationOptions[0] ? await pick(locationOptions[0]) : false)
  const filled = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item')].map((item) => ({
    label: item.querySelector('label')?.textContent?.trim(),
    value: item.querySelector('input, textarea')?.value || item.querySelector('.ant-select-selection-item, .ant-select-content')?.textContent || '',
  })).filter((row) => row.label))
  await clickText('Create')
  await sleep(800)
  const formErrors = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error')].map((el) => el.textContent.trim()))
  let data = await db()
  const request = data.collections.serviceRequests.find((row) => String(row.title).includes('Audit lobby'))
  rec('WF-FAC-REQUEST', 'Employee creates a service request', request ? 'Pass' : 'Fail', { categoryOptions, locationOptions, locationPicked, filled, formErrors, request: request && { ref: request.ref, status: request.status, locationId: request.locationId }, page: (await text()).slice(-200) })

  await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
  await open('/fac/triage/sr-1')
  await clickText('Apply decision')
  await sleep(700)
  data = await db()
  const converted = data.collections.serviceRequests.find((row) => row.id === 'sr-1')
  let workOrder = data.collections.workOrders.find((row) => row.requestId === 'sr-1' || row.id === converted.workOrderId)
  const dispatchButtons = []
  if (workOrder) {
    await open(`/fac/dispatch/${workOrder.id}`)
    dispatchButtons.push(...await page.evaluate(() => [...document.querySelectorAll('button, label')].map((el) => el.textContent.trim()).filter(Boolean).slice(0, 30)))
    await openLabel('Technician')
    const techOptions = await options()
    await pick('Tanvir')
    await clickText('Assign')
    await sleep(600)
    out.notes.push({ techOptions, dispatchPage: (await text()).slice(-180) })
  }
  data = await db()
  workOrder = workOrder ? data.collections.workOrders.find((row) => row.id === workOrder.id) : null
  rec('WF-FAC-DISPATCH', 'Supervisor converts SR-1182 and assigns Tanvir', converted.status === 'CONVERTED' && workOrder?.assigneeEmployeeId === 'emp-08' ? 'Pass' : 'Fail', {
    request: converted.status,
    workOrder: workOrder && { id: workOrder.id, ref: workOrder.ref, status: workOrder.status, assignee: workOrder.assigneeEmployeeId },
    dispatchButtons,
    page: (await text()).slice(-180),
  })
  if (workOrder?.assigneeEmployeeId === 'emp-08') {
    const steps = []
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_technician'))
    for (const step of ['Accept', 'Arrive', 'Start']) {
      await open(`/fac/work/${workOrder.id}`)
      const clicked = await clickText(step)
      await sleep(400)
      steps.push({ step, clicked, status: (await db()).collections.workOrders.find((row) => row.id === workOrder.id).status, page: (await text()).slice(-120) })
    }
    await open(`/fac/work/${workOrder.id}`)
    await typeLabel('Hold reason', 'Waiting for a replacement filter')
    await clickText('Save progress')
    await sleep(250)
    await clickText('Hold')
    await sleep(400)
    steps.push({ step: 'Hold', status: (await db()).collections.workOrders.find((row) => row.id === workOrder.id).status, page: (await text()).slice(-140) })
    await open(`/fac/work/${workOrder.id}`)
    await clickText('Resume')
    await sleep(400)
    steps.push({ step: 'Resume', status: (await db()).collections.workOrders.find((row) => row.id === workOrder.id).status })
    await open(`/fac/work/${workOrder.id}`)
    await page.evaluate(() => { for (const box of document.querySelectorAll('input[type="checkbox"]')) if (!box.checked) box.click() })
    await typeLabel('Resolution', 'Replaced the filter and confirmed quiet operation')
    await clickText('Save progress')
    await sleep(250)
    await clickText('Submit complete')
    await sleep(500)
    steps.push({ step: 'Submit complete', status: (await db()).collections.workOrders.find((row) => row.id === workOrder.id).status, page: (await text()).slice(-160) })
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'facility_supervisor'))
    await open(`/fac/verify/${workOrder.id}`)
    const verifyButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean))
    const passClicked = await clickText('Pass')
    await sleep(250)
    await clickLast('Pass')
    await sleep(200)
    const area = await page.$('.ant-modal textarea')
    if (area) await area.type('Verified quiet operation.', { delay: 5 })
    await clickLast('OK')
    await sleep(200)
    await clickLast('Pass verification')
    await clickLast('Pass')
    await sleep(500)
    const closed = (await db()).collections.workOrders.find((row) => row.id === workOrder.id)
    const source = (await db()).collections.serviceRequests.find((row) => row.id === 'sr-1')
    rec('WF-FAC-CLOSE', 'Hold, resume, complete, and verify SR-1182 work order', closed.status === 'CLOSED' ? 'Pass' : 'Fail', { steps, verifyButtons, passClicked, closed: closed.status, request: source.status, page: (await text()).slice(-200) })
  } else {
    rec('WF-FAC-CLOSE', 'Hold, resume, complete, and verify SR-1182 work order', 'Blocked', 'Assignment did not complete.')
  }

  await boot('meeting_organizer')
  await open('/meetings/new')
  await typeLabel('Meeting title', 'Audit board booking')
  const startSet = await setDate('Start', '2027-01-12 10:00')
  const endSet = await setDate('End', '2027-01-12 11:00')
  await openLabel('Meeting room')
  const roomOptions = await options()
  const roomPicked = await pick('Boardroom')
  const meetingFilled = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item')].slice(0, 8).map((item) => ({
    label: item.querySelector('label')?.textContent?.trim(),
    value: item.querySelector('input')?.value || item.innerText.replace(/\s+/g, ' ').slice(0, 80),
  })))
  await clickText('Create meeting')
  await sleep(800)
  const meetingErrors = await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error')].map((el) => el.textContent.trim()))
  data = await db()
  const meeting = data.collections.meetings.find((row) => String(row.title).includes('Audit board booking'))
  rec('WF-MEET-CREATE-ROOM', 'Meeting saves with the Boardroom', meeting?.locationId === 'loc-mgd-board' ? 'Pass' : 'Fail', { startSet, endSet, roomOptions, roomPicked, meetingFilled, meetingErrors, meeting: meeting && { ref: meeting.ref, locationId: meeting.locationId, startsAt: meeting.startsAt }, page: (await text()).slice(-180) })

  if (meeting) {
    await open(`/meetings/${meeting.id}`)
    const detail = await text()
    const minutes = await page.$('textarea')
    if (minutes) {
      await minutes.click()
      await minutes.type('Board decision recorded for the audit.', { delay: 5 })
    }
    await clickText('Save minutes')
    await sleep(350)
    const titleInput = await page.$('input[placeholder="Action item title"]')
    if (titleInput) await titleInput.type('Send revised rate note')
    await page.evaluate(() => {
      const select = [...document.querySelectorAll('.ant-select')].find((el) => (el.textContent || '').includes('Assignee'))
      select?.querySelector('.ant-select-selector')?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    await sleep(300)
    const people = await options()
    await pick('Rafiul')
    const dueInputs = await page.$$('.ant-picker input')
    if (dueInputs.length) {
      await dueInputs[dueInputs.length - 1].click()
      await dueInputs[dueInputs.length - 1].type('2027-01-15 17:00')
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
    rec('WF-MEET-TASK', 'Minutes and action item convert to a task for Rafiul', task ? 'Pass' : 'Fail', { detail: detail.slice(-160), people, converted, minutes: saved?.minutes, actions: saved?.actionItems, task: task && { ref: task.ref, status: task.status, assignees: task.assigneeEmployeeIds }, page: (await text()).slice(-180) })
    if (meeting.locationId === 'loc-mgd-board') {
      await open('/meetings/new')
      await typeLabel('Meeting title', 'Audit board conflict')
      await setDate('Start', '2027-01-12 10:30')
      await setDate('End', '2027-01-12 11:15')
      await openLabel('Meeting room')
      await pick('Boardroom')
      await sleep(250)
      const live = await text()
      const before = (await db()).collections.meetings.length
      await clickText('Create meeting')
      await sleep(500)
      const after = (await db()).collections.meetings.length
      rec('WF-MEET-CONFLICT', 'Overlapping Boardroom booking is refused', after === before ? 'Pass' : 'Fail', { before, after, live: live.slice(-200), errors: await page.evaluate(() => [...document.querySelectorAll('.ant-form-item-explain-error, .ant-alert')].map((el) => el.textContent.trim()).slice(0, 4)) })
    }
  }

  await boot(null)
  await page.evaluate(() => [...document.querySelectorAll('button')].find((button) => (button.textContent || '').trim() === 'Demo tools')?.click())
  await sleep(250)
  const tools = await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item')].map((el) => el.textContent.trim()))
  await page.evaluate(() => [...document.querySelectorAll('.ant-dropdown-menu-item')].find((el) => el.textContent.includes('Start clean'))?.click())
  await sleep(250)
  const confirmText = await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].map((el) => el.textContent.trim()))
  await clickLast('Start clean onboarding')
  await sleep(800)
  data = await db()
  rec('WF-CLEAN-START', 'Clean onboarding starts with zero tenants', data?.scenario === 'clean' && data.collections.tenants.length === 0 ? 'Pass' : 'Fail', { tools, confirmText, scenario: data?.scenario, tenants: data?.collections.tenants.length, catalog: data?.collections.catalogModules.map((row) => row.ref + ':' + row.status) })

  await open('/m/catalogModules')
  const publishLog = []
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    await open('/m/catalogModules')
    const opened = await page.evaluate((wanted) => {
      const row = [...document.querySelectorAll('tr')].find((item) => item.textContent.includes(wanted))
      const button = row?.querySelector('button')
      if (!button) return false
      button.click()
      return true
    }, ref)
    await sleep(300)
    const modalButtons = await page.evaluate(() => [...document.querySelectorAll('.ant-modal button')].map((el) => el.textContent.trim()))
    await clickText('Publish')
    await sleep(250)
    const confirmed = await clickLast('Publish')
    await sleep(450)
    const status = (await db()).collections.catalogModules.find((row) => row.ref === ref)?.status
    publishLog.push({ ref, opened, modalButtons, confirmed, status })
  }
  rec('WF-CATALOG-PUBLISH', 'Required clean modules are published', publishLog.every((row) => row.status === 'PUBLISHED') ? 'Pass' : 'Fail', publishLog)

  await open('/m/tenants/register')
  await typeLabel('Customer name', 'Northline Audit Hotels')
  await typeLabel('Primary contact', 'Amina Audit')
  await typeLabel('First administrator email', 'amina.audit@northline.example')
  const customerFilled = await page.evaluate(() => [...document.querySelectorAll('input')].map((el) => el.value).filter(Boolean))
  await clickText('Continue')
  await sleep(500)
  await page.click('[aria-label="Published modules"]').catch(() => {})
  await sleep(350)
  const publishedOptions = await options()
  for (const ref of ['MOD-001', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']) {
    const ok = await pick(ref)
    if (!ok) {
      await page.click('[aria-label="Published modules"]').catch(() => {})
      await sleep(200)
      await pick(ref)
    }
  }
  await page.keyboard.press('Escape')
  const entitlementText = await text()
  await clickText('Continue')
  await sleep(300)
  await clickText('Register customer')
  await sleep(800)
  data = await db()
  const created = data.collections.tenants.find((row) => row.title === 'Northline Audit Hotels')
  const invitation = created ? data.collections.invitations.find((row) => row.tenantId === created.id) : null
  rec('WF-REGISTER', 'Clean registration creates a tenant and invitation', created && invitation ? 'Pass' : 'Fail', {
    customerFilled,
    publishedOptions,
    entitlementText: entitlementText.slice(-240),
    tenant: created && { id: created.id, ref: created.ref, status: created.status },
    invitation: invitation && { status: invitation.status },
    alerts: await page.evaluate(() => [...document.querySelectorAll('.ant-alert, .ant-form-item-explain-error, .ant-message')].map((el) => el.textContent.trim()).slice(0, 6)),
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
    rec('WF-SIGNIN', 'First administrator signs in', /sign-in/.test(page.url()) ? 'Fail' : 'Pass', { url: page.url(), page: (await text()).slice(-180) })
    rec('WF-SIGNOUT-FIRST-ADMIN', 'Signed-in first administrator can sign out', /sign out|log out/i.test(await text()) ? 'Pass' : 'Fail', (await text()).slice(-180))
    await page.evaluate(() => localStorage.setItem('workzenx.demo.actor', 'system_super_admin'))
    await open(`/m/tenants/${created.id}`)
    await clickText('Activate tenant')
    await sleep(250)
    await clickLast('Activate tenant')
    await sleep(500)
    const active = (await db()).collections.tenants.find((row) => row.id === created.id)
    rec('WF-TENANT-ACTIVATE', 'Platform admin activates the new tenant', active.status === 'ACTIVE' ? 'Pass' : 'Fail', { status: active.status, buttons: await page.evaluate(() => [...document.querySelectorAll('button')].map((el) => el.textContent.trim()).filter(Boolean)), page: (await text()).slice(-160) })
  }

  await boot('employee')
  const actors = ['system_super_admin', 'company_admin', 'site_manager', 'hr_admin', 'employee', 'team_leader', 'housekeeping_staff', 'housekeeping_supervisor', 'facility_technician', 'facility_supervisor', 'meeting_organizer', 'approver', 'integration_admin', 'security_admin']
  for (const actorId of actors) {
    await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
    await open('/')
    const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('.ant-menu a, aside a, nav a')].map((el) => el.getAttribute('href') || '').filter((href) => href.startsWith('/')))])
    const home = await text()
    out.roles.push({ actorId, menuCount: links.length, menu: links, signOut: /sign out|log out/i.test(home), home: home.slice(0, 150) })
    console.log('role', actorId, links.length)
    for (const path of links) {
      await page.evaluate((id) => localStorage.setItem('workzenx.demo.actor', id), actorId)
      await open(path)
      const body = await text()
      const denied = body.includes('403 Forbidden') || body.includes('Access denied')
      out.screens.push({
        actorId,
        path,
        forbidden: denied,
        missing: body.includes('Page not found'),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2),
        buttons: await page.evaluate(() => [...new Set([...document.querySelectorAll('button')].map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean))].slice(0, 18)),
        excerpt: body.slice(0, 130),
        status: denied || body.includes('Page not found') ? 'Fail' : 'Opened',
      })
    }
    save()
  }
} catch (error) {
  out.fatal = String(error.stack || error)
  console.error(error)
} finally {
  out.finishedAt = new Date().toISOString()
  save()
  await browser.close()
}
