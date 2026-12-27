import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from '/tmp/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const HERE = path.dirname(fileURLToPath(import.meta.url))
export const PASS2 = path.resolve(HERE, '..')
export const PROJECT = path.resolve(PASS2, '..')
export const EVIDENCE = path.join(PASS2, 'evidence')
export const DOWNLOADS = path.join(EVIDENCE, 'downloads')
export const BASE = process.env.WORKZENX_BASE_URL || 'http://127.0.0.1:4317'
export const CHROME = process.env.WORKZENX_CHROME || '/usr/bin/google-chrome'

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function waitForDownload(prefix, timeoutMs = 8000) {
  const started = Date.now()
  while (Date.now() - started < timeoutMs) {
    const files = fs.readdirSync(DOWNLOADS).filter((name) => name.startsWith(prefix) && !name.endsWith('.crdownload'))
    if (files.length) {
      const latest = files.map((name) => ({ name, time: fs.statSync(path.join(DOWNLOADS, name)).mtimeMs })).sort((a, b) => b.time - a.time)[0]
      return path.join(DOWNLOADS, latest.name)
    }
    await sleep(200)
  }
  return null
}

export function dhakaDate(offsetDays = 0) {
  const now = new Date(Date.now() + 6 * 3600000)
  now.setUTCDate(now.getUTCDate() + offsetDays)
  return now.toISOString().slice(0, 10)
}

export function evidencePath(name) {
  fs.mkdirSync(EVIDENCE, { recursive: true })
  return path.join(EVIDENCE, name)
}

export function writeJson(name, value) {
  const target = evidencePath(name)
  fs.writeFileSync(target, JSON.stringify(value, null, 2))
  return target
}

export async function launch(profile) {
  fs.mkdirSync(DOWNLOADS, { recursive: true })
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
    userDataDir: `/tmp/workzenx-pass2-${profile}`,
  })
  const page = await browser.newPage()
  page.setDefaultTimeout(20000)
  page.on('dialog', async (dialog) => {
    await dialog.accept()
  })
  await page.setViewport({ width: 1440, height: 960 })
  await page.emulateTimezone('Asia/Dhaka')
  const client = await page.createCDPSession()
  await client.send('Browser.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: DOWNLOADS,
    eventsEnabled: true,
  })
  return { browser, page }
}

export async function bodyText(page) {
  return page.evaluate(() => (document.body?.innerText || '').replace(/\s+/g, ' ').trim())
}

export async function db(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.db.v1') || 'null'))
}

export async function sessionMeta(page) {
  return page.evaluate(() => {
    const raw = localStorage.getItem('workzenx.demo.session')
    if (!raw) return null
    try {
      const parsed = JSON.parse(raw)
      return { kind: parsed.kind, adminId: parsed.adminId || null, userId: parsed.userId || null, tenantId: parsed.tenantId || null, companyId: parsed.companyId || null }
    } catch {
      return { kind: 'unreadable' }
    }
  })
}

export async function goto(page, route) {
  await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 30000 })
  try {
    await page.waitForFunction(() => document.body && document.body.innerText.length > 20, { timeout: 8000 })
  } catch {
    await sleep(400)
  }
  await sleep(450)
}

export async function dismissWelcome(page) {
  const clicked = await clickText(page, 'Start exploring')
  if (clicked) await sleep(200)
}

export async function clickText(page, label) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('button, a, [role="button"], .ant-dropdown-menu-item, .ant-tabs-tab, label, .ant-checkbox-wrapper')]
    const node = nodes.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    if (!node) return false
    node.click()
    return true
  }, label)
}

export async function clickIncludes(page, label) {
  return page.evaluate((wanted) => {
    const nodes = [...document.querySelectorAll('button, a, [role="button"], .ant-dropdown-menu-item, .ant-select-item-option, .ant-tabs-tab')]
    const node = nodes.find((el) => (el.textContent || '').replace(/\s+/g, ' ').includes(wanted) && el.getClientRects().length)
    if (!node) return false
    node.click()
    return true
  }, label)
}

export async function confirm(page, okText) {
  await sleep(250)
  return page.evaluate((wanted) => {
    const confirmButtons = [...document.querySelectorAll('.ant-modal-confirm-btns button, .ant-popconfirm-buttons button')].filter((el) => el.getClientRects().length)
    const modalButtons = [...document.querySelectorAll('.ant-modal-footer button, .ant-modal button')].filter((el) => el.getClientRects().length)
    const pool = confirmButtons.length ? confirmButtons : modalButtons
    const matches = pool.filter((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === wanted)
    const node = matches.at(-1) || pool.find((el) => (el.textContent || '').replace(/\s+/g, ' ').trim() === 'OK')
    if (!node) return false
    node.click()
    return true
  }, okText)
}

export async function fillLabel(page, label, value) {
  const focused = await page.evaluate((wanted) => {
    const items = [...document.querySelectorAll('.ant-form-item')]
    const item = items.find((el) => (el.querySelector('label')?.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const input = item?.querySelector('textarea, input:not([type="hidden"]):not([type="checkbox"])')
    if (!input) return false
    input.focus()
    input.click()
    return true
  }, label)
  if (!focused) return false
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyA')
  await page.keyboard.up('Control')
  await page.keyboard.press('Backspace')
  await page.keyboard.type(String(value), { delay: 6 })
  await page.keyboard.press('Tab')
  return true
}

export async function fillAria(page, aria, value) {
  const handle = await page.$(`[aria-label="${aria}"]`)
  if (!handle) return false
  await handle.click({ clickCount: 3 })
  await page.keyboard.press('Backspace')
  await handle.type(String(value), { delay: 6 })
  return true
}

export async function chooseLabel(page, label, option) {
  const opened = await page.evaluate((wanted) => {
    const items = [...document.querySelectorAll('.ant-form-item')]
    const item = items.find((el) => (el.querySelector('label')?.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const select = item?.querySelector('.ant-select')
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select.click()
    return true
  }, label)
  if (!opened) return false
  await sleep(280)
  const picked = await page.evaluate((wanted) => {
    const options = [...document.querySelectorAll('.ant-select-item-option')].filter((el) => el.getClientRects().length)
    const node = options.find((el) => (el.textContent || '').includes(wanted))
    if (!node) return false
    node.click()
    return true
  }, option)
  await sleep(150)
  return picked
}

export async function chooseAria(page, aria, option) {
  const opened = await page.evaluate((wanted) => {
    const node = document.querySelector(`[aria-label="${wanted}"]`)
    const select = node?.closest('.ant-select') || node
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select.click()
    return true
  }, aria)
  if (!opened) return false
  await sleep(280)
  const picked = await page.evaluate((wanted) => {
    const options = [...document.querySelectorAll('.ant-select-item-option')].filter((el) => el.getClientRects().length)
    const node = options.find((el) => (el.textContent || '').includes(wanted))
    if (!node) return false
    node.click()
    return true
  }, option)
  await sleep(150)
  await page.keyboard.press('Escape')
  return picked
}

export async function fillDate(page, label, value) {
  const focused = await page.evaluate((wanted) => {
    const items = [...document.querySelectorAll('.ant-form-item')]
    const item = items.find((el) => (el.querySelector('label')?.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const input = item?.querySelector('.ant-picker input, input')
    if (!input) return false
    input.focus()
    input.click()
    return true
  }, label)
  if (!focused) return false
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyA')
  await page.keyboard.up('Control')
  await page.keyboard.type(String(value), { delay: 8 })
  await page.keyboard.press('Enter')
  await sleep(120)
  return true
}

export async function setSwitch(page, label, on) {
  return page.evaluate((wanted, desired) => {
    const items = [...document.querySelectorAll('.ant-form-item')]
    const item = items.find((el) => (el.querySelector('label')?.textContent || '').replace(/\s+/g, ' ').includes(wanted))
    const sw = item?.querySelector('.ant-switch')
    if (!sw) return false
    const checked = sw.classList.contains('ant-switch-checked')
    if (checked !== desired) sw.click()
    return true
  }, label, on)
}

export async function openDemo(page, item) {
  await clickText(page, 'Demo tools')
  await sleep(250)
  const clicked = await clickText(page, item)
  await sleep(250)
  return clicked
}

export async function startScenario(page, item, okText) {
  await goto(page, '/')
  await dismissWelcome(page)
  const opened = await openDemo(page, item)
  if (!opened) return false
  const confirmed = await confirm(page, okText)
  await sleep(700)
  await dismissWelcome(page)
  return confirmed
}

export async function switchActor(page, titlePart) {
  const opened = await page.evaluate(() => {
    const select = document.querySelector('[aria-label="Actor"]')
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select.click()
    return true
  })
  if (!opened) return false
  await sleep(250)
  let picked = false
  for (let attempt = 0; attempt < 20 && !picked; attempt += 1) {
    picked = await page.evaluate((wanted) => {
      const options = [...document.querySelectorAll('.ant-select-item-option')]
      const node = options.find((el) => (el.textContent || '').includes(wanted))
      if (!node) return false
      node.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
      node.click()
      return true
    }, titlePart)
    if (!picked) {
      await page.keyboard.press('ArrowDown')
      await sleep(80)
    }
  }
  await sleep(700)
  const shown = await page.evaluate(() => document.querySelector('[aria-label="Actor"]')?.closest('.ant-select')?.textContent || '')
  return picked && shown.includes(titlePart)
}

export function redact(value) {
  if (value == null) return value
  if (typeof value === 'string') {
    return value
      .replace(/credential"\s*:\s*"[^"]*"/g, 'credential":"[redacted]"')
      .replace(/"token"\s*:\s*"[^"]+"/g, '"token":"[redacted]"')
  }
  return value
}

export function snapshotIds(store, customerName) {
  if (!store) return null
  const tenant = store.collections.tenants.find((row) => String(row.title) === customerName) || store.collections.tenants[0]
  const company = store.collections.companies.find((row) => row.id === tenant?.companyId)
  const business = store.collections.businesses.find((row) => row.companyId === company?.id)
  const workspace = store.collections.workspaces.find((row) => row.businessId === business?.id)
  const site = store.collections.sites.find((row) => row.businessId === business?.id)
  const property = store.collections.properties.find((row) => row.businessId === business?.id)
  const room = store.collections.rooms.find((row) => row.businessId === business?.id)
  const employee = store.collections.employees.find((row) => row.businessId === business?.id)
  return {
    tenant: tenant && { id: tenant.id, ref: tenant.ref, status: tenant.status, title: tenant.title },
    company: company && { id: company.id, title: company.title || company.displayName },
    business: business && { id: business.id, ref: business.ref, title: business.title, workspaceState: business.workspaceState, activatedModules: business.activatedModules },
    workspace: workspace && { id: workspace.id, ref: workspace.ref, state: workspace.state },
    site: site && { id: site.id, ref: site.ref, title: site.title },
    property: property && { id: property.id, ref: property.ref, status: property.status, businessDate: property.businessDate },
    room: room && { id: room.id, ref: room.ref, status: room.status },
    employee: employee && { id: employee.id, ref: employee.ref, title: employee.title, status: employee.status },
  }
}
