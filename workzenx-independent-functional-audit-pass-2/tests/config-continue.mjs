import fs from 'node:fs'
import {
  bodyText, clickText, confirm, db, fillLabel, goto, launch, sessionMeta, sleep, switchActor, writeJson, chooseLabel,
} from './harness.mjs'

const SECRET = 'Config-audit-credential'
const previous = JSON.parse(fs.readFileSync(new URL('../evidence/configuration-scenarios.json', import.meta.url), 'utf8'))
const results = previous.results.filter((row) => ['A', 'B', 'C', 'D', 'F-05', 'F-06'].includes(row.id))

function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString() })
  writeJson('configuration-scenarios.json', { timezone: 'Asia/Dhaka', continuedAfterHang: true, results })
  console.log(status, id, JSON.stringify(detail).slice(0, 240))
}

async function activateCard(page, id, businessTitle) {
  await clickText(page, 'review')
  await sleep(250)
  for (let i = 0; i < 5 && !(await bodyText(page)).includes(`${id} ·`); i += 1) {
    await clickText(page, 'Next')
    await sleep(200)
  }
  const clicked = await page.evaluate((wanted) => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').trim().startsWith(`${wanted} ·`))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Activate')
    button?.click()
    return Boolean(button)
  }, id)
  if (!clicked) return { ok: false, reason: 'Activate missing' }
  await sleep(200)
  await confirm(page, 'Confirm')
  await sleep(400)
  const business = (await db(page)).collections.businesses.find((row) => row.title === businessTitle)
  return { ok: Array.isArray(business?.activatedModules) && business.activatedModules.map(String).includes(id), active: business?.activatedModules ?? [] }
}

const { browser, page } = await launch('config-scenarios')
try {
  await goto(page, '/')
  let store = await db(page)
  const business = store.collections.businesses.find((row) => row.title === 'Hillside Hotel')
  const tenant = store.collections.tenants.find((row) => row.title === 'Hillside Hotels')
  if (!business || !tenant) throw new Error('Hillside records from scenario C were not present')

  await goto(page, `/businesses/${business.id}/setup`)
  const templated = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('Hotel ·'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Apply template')
    button?.click()
    return Boolean(button)
  })
  await sleep(500)
  store = await db(page)
  const draft = store.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  record('E', templated && Array.isArray(draft?.moduleIds) && draft.moduleIds.includes('MOD-001') ? 'Pass' : 'Fail', {
    templated, draftModules: draft?.moduleIds ?? null, activated: store.collections.businesses.find((row) => row.id === business.id)?.activatedModules ?? [],
    omittedAttendance: !(draft?.moduleIds || []).includes('MOD-031'),
  })

  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/')
  await switchActor(page, 'System Super Admin')
  await goto(page, `/m/tenants/${tenant.id}`)
  await clickText(page, 'Entitlements')
  await sleep(250)
  await page.evaluate(() => {
    const select = document.querySelector('[aria-label="Module to entitle"]')
    select?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select?.click()
  })
  await sleep(200)
  await page.evaluate(() => {
    const option = [...document.querySelectorAll('.ant-select-item-option')].find((el) => (el.textContent || '').includes('MOD-031'))
    option?.click()
  })
  const reason = await page.$('[aria-label="Grant reason"]')
  if (reason) await reason.type('Pass 2 entitlement change after registration', { delay: 4 })
  await clickText(page, 'Grant module')
  await sleep(400)
  store = await db(page)
  const entitlement = store.collections.entitlements.find((row) => row.tenantId === tenant.id)
  const businessAfterGrant = store.collections.businesses.find((row) => row.id === business.id)
  record('F', Array.isArray(entitlement?.moduleRefs) && entitlement.moduleRefs.includes('MOD-031') && !(businessAfterGrant?.activatedModules || []).includes('MOD-031') ? 'Pass' : 'Fail', {
    moduleRefs: entitlement?.moduleRefs ?? null, activated: businessAfterGrant?.activatedModules ?? [], entitlementStatus: entitlement?.status ?? null,
  })
  record('WF-70', Array.isArray(entitlement?.moduleRefs) && entitlement.moduleRefs.includes('MOD-031') ? 'Pass' : 'Fail', {
    moduleRefs: entitlement?.moduleRefs ?? null, activatedAfterGrant: businessAfterGrant?.activatedModules ?? [],
    note: 'Grant records entitlement. Activation remains a separate company action.',
  })

  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', 'nila.hill@hillside.example', { delay: 4 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
  await clickText(page, 'Sign in')
  await sleep(500)
  await goto(page, `/businesses/${business.id}/builder`)
  const activations = []
  for (const id of ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057', 'MOD-031']) activations.push({ id, ...(await activateCard(page, id, 'Hillside Hotel')) })
  const sub = await activateCard(page, 'SUB-0046', 'Hillside Hotel')
  await clickText(page, 'review')
  await sleep(200)
  const deactivated = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('SUB-0046'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Deactivate')
    button?.click()
    return Boolean(button)
  })
  await sleep(150)
  await confirm(page, 'Confirm deactivation')
  await sleep(350)
  store = await db(page)
  const afterOff = store.collections.businesses.find((row) => row.id === business.id)
  await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('SUB-0046'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Reactivate')
    button?.click()
  })
  await sleep(150)
  await confirm(page, 'Confirm')
  await sleep(350)
  store = await db(page)
  const afterOn = store.collections.businesses.find((row) => row.id === business.id)
  record('G', deactivated && !(afterOff?.activeSubmodules || []).includes('SUB-0046') && (afterOn?.activeSubmodules || []).includes('SUB-0046') ? 'Pass' : 'Fail', {
    activations, sub, afterDeactivate: afterOff?.activeSubmodules ?? null, afterReactivate: afterOn?.activeSubmodules ?? null,
  })

  await goto(page, `/businesses/${business.id}/builder`)
  await clickText(page, 'modules')
  await sleep(200)
  const removal = await page.evaluate(() => {
    const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('MOD-049'))
    const box = card && [...card.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('Include in draft'))
    const locked = Boolean(box?.classList.contains('ant-checkbox-wrapper-disabled') || card?.textContent?.includes('Locked') || card?.textContent?.includes('Required'))
    if (box && !box.classList.contains('ant-checkbox-wrapper-disabled')) box.click()
    return { locked, checkedAfter: box?.classList.contains('ant-checkbox-wrapper-checked') ?? null, text: card?.textContent?.slice(0, 180) || '' }
  })
  await clickText(page, 'Save draft')
  await sleep(300)
  store = await db(page)
  const draftAfter = store.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  record('H', removal.locked || (draftAfter?.moduleIds || []).includes('MOD-049') ? 'Pass' : 'Fail', {
    removal, draftModules: draftAfter?.moduleIds ?? null,
    note: 'A mandatory shared service should stay selected or the removal should be refused.',
  })

  await goto(page, '/businesses/new')
  await fillLabel(page, 'Business name', 'Hillside Attendance')
  await chooseLabel(page, 'Business type', 'Attendance only')
  await fillLabel(page, 'Local business code', 'HLA')
  await clickText(page, 'Save business')
  await sleep(400)
  store = await db(page)
  const second = store.collections.businesses.find((row) => row.title === 'Hillside Attendance')
  const first = store.collections.businesses.find((row) => row.id === business.id)
  record('I', Boolean(second) && second.businessType === 'Attendance only' && first?.businessType === 'Hotel' ? 'Pass' : 'Fail', {
    hotel: first && { id: first.id, type: first.businessType, modules: first.activatedModules, submodules: first.activeSubmodules },
    attendance: second && { id: second.id, type: second.businessType, modules: second.activatedModules },
  })

  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/')
  await switchActor(page, 'System Super Admin')
  await goto(page, `/m/tenants/${tenant.id}`)
  await clickText(page, 'Suspend')
  await sleep(150)
  const suspendReason = await page.$('[aria-label="Suspend reason"]')
  if (suspendReason) await suspendReason.type('Pass 2 suspended sign-in check', { delay: 4 })
  await confirm(page, 'Suspend')
  await sleep(400)
  await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', 'nila.hill@hillside.example', { delay: 4 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
  await clickText(page, 'Sign in')
  await sleep(500)
  const suspendedText = await bodyText(page)
  const suspendedStatus = (await db(page)).collections.tenants.find((row) => row.id === tenant.id)?.status
  record('ROLE-X07', suspendedStatus === 'SUSPENDED' && /suspend|not Active|Sign-in failed|failed/i.test(suspendedText) ? 'Pass' : 'Fail', {
    tenantStatus: suspendedStatus, excerpt: suspendedText.slice(0, 220), session: await sessionMeta(page),
  })
} catch (error) {
  record('CONFIG-CONTINUE', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
