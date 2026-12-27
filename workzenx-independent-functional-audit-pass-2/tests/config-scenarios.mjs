import {
  bodyText, chooseLabel, clickText, confirm, db, dismissWelcome, fillLabel, goto, launch,
  sessionMeta, setSwitch, sleep, startScenario, switchActor, writeJson,
} from './harness.mjs'

const SECRET = 'Config-audit-credential'
const results = []
function record(id, status, detail) {
  results.push({ id, status, detail, at: new Date().toISOString() })
  writeJson('configuration-scenarios.json', { timezone: 'Asia/Dhaka', results })
  console.log(status, id, JSON.stringify(detail).slice(0, 260))
}

async function toast(page) {
  return page.evaluate(() => [...document.querySelectorAll('.ant-message-notice, .ant-alert, .ant-form-item-explain-error')].map((el) => el.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 6))
}

async function publish(page, ref) {
  await goto(page, '/m/catalogModules')
  const opened = await page.evaluate((wanted) => {
    const row = [...document.querySelectorAll('tr')].find((el) => (el.querySelector('td')?.textContent || '').trim() === wanted)
    const button = row && [...row.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Preview')
    if (!button) return false
    button.click()
    return true
  }, ref)
  if (!opened) return false
  await sleep(200)
  await clickText(page, 'Publish')
  await sleep(150)
  await confirm(page, 'Publish')
  await sleep(350)
  return (await db(page)).collections.catalogModules.find((row) => row.ref === ref)?.status === 'PUBLISHED'
}

async function selectModules(page, refs) {
  const opened = await page.evaluate(() => {
    const select = document.querySelector('[aria-label="Published modules"]')
    if (!select) return false
    select.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select.click()
    return true
  })
  if (!opened) return false
  for (const ref of refs) {
    await sleep(100)
    await page.keyboard.type(ref, { delay: 6 })
    await sleep(150)
    const picked = await page.evaluate((wanted) => {
      const options = [...document.querySelectorAll('.ant-select-item-option')].filter((el) => el.getClientRects().length)
      const node = options.find((el) => (el.textContent || '').trim().startsWith(wanted))
      if (!node) return false
      node.click()
      return true
    }, ref)
    if (!picked) return false
    await page.keyboard.down('Control')
    await page.keyboard.press('KeyA')
    await page.keyboard.up('Control')
    await page.keyboard.press('Backspace')
  }
  await page.keyboard.press('Escape')
  return true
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
    if (!button) return false
    button.click()
    return true
  }, id)
  if (!clicked) return { ok: false, reason: 'Activate missing', page: (await bodyText(page)).slice(0, 240) }
  await sleep(200)
  await confirm(page, 'Confirm')
  await sleep(400)
  const business = (await db(page)).collections.businesses.find((row) => row.title === businessTitle)
  const active = Array.isArray(business?.activatedModules) ? business.activatedModules.map(String) : []
  return { ok: active.includes(id), active, messages: await toast(page) }
}

async function onboard(page, spec) {
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  await startScenario(page, 'Start clean onboarding', 'Start clean onboarding')
  const published = []
  for (const ref of spec.modules) published.push({ ref, ok: await publish(page, ref) })
  await goto(page, '/m/tenants/register')
  await fillLabel(page, 'Customer name', spec.customer)
  await fillLabel(page, 'Primary contact', spec.adminName)
  await fillLabel(page, 'First administrator email', spec.email)
  await chooseLabel(page, 'Plan reference', 'Enterprise')
  await clickText(page, 'Continue')
  await sleep(250)
  const selected = await selectModules(page, spec.modules)
  await clickText(page, 'Continue')
  await sleep(200)
  await clickText(page, 'Register customer')
  await sleep(600)
  let store = await db(page)
  const tenant = store.collections.tenants.find((row) => row.title === spec.customer)
  const entitlement = store.collections.entitlements.find((row) => row.tenantId === tenant?.id)
  if (!tenant) {
    return { published, selected, tenant: null, page: (await bodyText(page)).slice(0, 280), registerFailed: true }
  }
  await goto(page, '/platform/invitations')
  const inviteOpened = await clickText(page, 'Open simulated invitation') || await page.evaluate(() => {
    const node = [...document.querySelectorAll('a,button')].find((el) => (el.textContent || '').includes('Open simulated invitation'))
    node?.click()
    return Boolean(node)
  })
  await sleep(400)
  if (!inviteOpened || !(await page.$('[aria-label="Demo credential"]'))) {
    return { published, selected, tenant: { id: tenant.id, ref: tenant.ref, status: tenant.status }, inviteOpened, page: (await bodyText(page)).slice(0, 280), invitationFailed: true }
  }
  await fillLabel(page, 'Display name', spec.adminName)
  await page.type('[aria-label="Demo credential"]', SECRET, { delay: 4 })
  await page.type('[aria-label="Confirm demo credential"]', SECRET, { delay: 4 })
  await clickText(page, 'Accept invitation')
  await sleep(400)
  await goto(page, '/')
  await switchActor(page, 'System Super Admin')
  if (tenant) {
    await goto(page, `/m/tenants/${tenant.id}`)
    await clickText(page, 'Activate tenant')
    await sleep(150)
    await confirm(page, 'Activate tenant')
    await sleep(400)
  }
  await goto(page, '/sign-in')
  const signInCopy = await bodyText(page)
  await page.type('[aria-label="Sign-in email"]', spec.email, { delay: 4 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
  await clickText(page, 'Sign in')
  await sleep(600)
  const firstLanding = await page.evaluate(() => location.pathname)
  const ready = await bodyText(page)
  await goto(page, '/company')
  await fillLabel(page, 'Company name', spec.customer)
  await chooseLabel(page, 'Timezone', 'Asia/Dhaka')
  await fillLabel(page, 'Legal entity name', `${spec.customer} Ltd`)
  await setSwitch(page, 'Enable organization structure', true)
  await clickText(page, 'Save company')
  await sleep(400)
  await goto(page, '/businesses/new')
  await fillLabel(page, 'Business name', spec.business)
  await chooseLabel(page, 'Business type', spec.businessType)
  await fillLabel(page, 'Local business code', spec.code)
  await clickText(page, 'Save business')
  await sleep(500)
  store = await db(page)
  const business = store.collections.businesses.find((row) => row.title === spec.business)
  if (business) {
    await goto(page, `/businesses/${business.id}`)
    await clickText(page, 'Switch')
    await sleep(300)
    await goto(page, '/m/sites/new')
    await fillLabel(page, 'Site code', spec.siteCode)
    await fillLabel(page, 'Site name', spec.siteName)
    await chooseLabel(page, 'Timezone', 'Asia/Dhaka')
    await chooseLabel(page, 'Currency', 'BDT')
    await fillLabel(page, 'Address', '8 Scenario Road, Dhaka')
    await clickText(page, 'Create')
    await sleep(400)
  }
  store = await db(page)
  const admin = store.collections.tenantAdmins.find((row) => row.email === spec.email)
  const tenantNow = store.collections.tenants.find((row) => row.id === tenant?.id)
  return {
    published,
    selected,
    tenant: tenantNow && { id: tenantNow.id, ref: tenantNow.ref, status: tenantNow.status },
    entitlement: entitlement && { moduleRefs: entitlement.moduleRefs, status: entitlement.status },
    admin: admin && { status: admin.status, hashed: Boolean(admin.credentialHash) && !admin.credential },
    business: business && { id: business.id, ref: business.ref, title: business.title, type: business.businessType },
    site: store.collections.sites.find((row) => row.businessId === business?.id) && { ref: store.collections.sites.find((row) => row.businessId === business.id).ref },
    firstLanding,
    readyMentionsAttendanceUnavailable: ready.includes('Attendance stays unavailable'),
    signInMentionsFirstAdministrator: signInCopy.includes('first administrator'),
    session: await sessionMeta(page),
  }
}

const { browser, page } = await launch('config-scenarios')
try {
  const attendanceModules = ['MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
  const scenarioA = await onboard(page, {
    customer: 'Northbank Attendance', adminName: 'Salma North', email: 'salma.north@northbank.example',
    modules: attendanceModules, business: 'Northbank Time', businessType: 'Attendance only', code: 'NBK',
    siteCode: 'NBK1', siteName: 'Northbank Dhaka',
  })
  if (scenarioA.business) {
    await goto(page, `/businesses/${scenarioA.business.id}/setup`)
    const applied = await page.evaluate(() => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('Attendance only'))
      const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Apply template')
      button?.click()
      return Boolean(button)
    })
    await sleep(400)
    await goto(page, `/businesses/${scenarioA.business.id}/builder`)
    const activations = []
    for (const id of ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057', 'MOD-031']) activations.push({ id, ...(await activateCard(page, id, 'Northbank Time')) })
    const sub = await activateCard(page, 'SUB-0046', 'Northbank Time')
    const store = await db(page)
    const business = store.collections.businesses.find((row) => row.title === 'Northbank Time')
    record('A', scenarioA.tenant?.status === 'ACTIVE' && activations.every((row) => row.ok) ? 'Pass' : 'Fail', {
      ...scenarioA, applied, activations, sub, activatedModules: business?.activatedModules, activeSubmodules: business?.activeSubmodules,
      membership: store.collections.memberships?.filter((row) => row.businessId === business?.id).map((row) => ({ userId: row.userId, status: row.status })) ?? [],
    })
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'salma.north@northbank.example', { delay: 4 })
    await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
    await clickText(page, 'Sign in')
    await sleep(500)
    const returning = await page.evaluate(() => location.pathname)
    const returningText = await bodyText(page)
    record('F-06', returning === '/onboarding/ready' ? 'Confirmed' : 'Not reproducible', { returningLanding: returning, excerpt: returningText.slice(0, 180) })
    record('F-05', scenarioA.entitlement?.moduleRefs?.includes('MOD-031') && returningText.includes('Attendance stays unavailable') ? 'Confirmed' : 'Not reproducible', {
      entitledAttendance: scenarioA.entitlement?.moduleRefs?.includes('MOD-031') ?? false,
      readyCopy: returningText.includes('Attendance stays unavailable'),
      activated: business?.activatedModules ?? [],
    })
  } else record('A', 'Fail', scenarioA)

  const hotelModules = ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
  const scenarioB = await onboard(page, {
    customer: 'Lakeside Hotels', adminName: 'Imran Lake', email: 'imran.lake@lakeside.example',
    modules: hotelModules, business: 'Lakeside Hotel', businessType: 'Hotel', code: 'LAK',
    siteCode: 'LAK1', siteName: 'Lakeside Dhaka',
  })
  if (scenarioB.business) {
    await goto(page, `/businesses/${scenarioB.business.id}/setup`)
    await page.evaluate(() => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('Hotel ·'))
      ;[...(card?.querySelectorAll('button') || [])].find((el) => (el.textContent || '').trim() === 'Apply template')?.click()
    })
    await sleep(400)
    await goto(page, `/businesses/${scenarioB.business.id}/builder`)
    await clickText(page, 'modules')
    await sleep(200)
    const included = await page.evaluate(() => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('MOD-031'))
      const box = card && [...card.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('Include in draft'))
      if (box && !box.classList.contains('ant-checkbox-wrapper-checked')) box.click()
      return Boolean(box)
    })
    const store = await db(page)
    record('B', scenarioB.entitlement?.moduleRefs?.includes('MOD-031') && scenarioB.tenant?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
      ...scenarioB, includedAttendanceInDraft: included,
      draft: store.collections.workspaceDrafts.find((row) => row.businessId === scenarioB.business.id)?.moduleIds ?? null,
      note: 'Hotel customer entitled Attendance. Full room activation was not repeated here; Cedarline remains the completed hotel lifecycle.',
    })
  } else record('B', 'Fail', scenarioB)

  const scenarioCModules = ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
  const scenarioC = await onboard(page, {
    customer: 'Hillside Hotels', adminName: 'Nila Hill', email: 'nila.hill@hillside.example',
    modules: scenarioCModules, business: 'Hillside Hotel', businessType: 'Hotel', code: 'HIL',
    siteCode: 'HIL1', siteName: 'Hillside Dhaka',
  })
  await goto(page, '/clock')
  const clock = await bodyText(page)
  record('C', scenarioC.tenant?.status === 'ACTIVE' && !scenarioC.entitlement?.moduleRefs?.includes('MOD-031') ? 'Pass' : 'Fail', {
    ...scenarioC, clockExcerpt: clock.slice(0, 200),
    attendanceEntitled: scenarioC.entitlement?.moduleRefs?.includes('MOD-031') ?? false,
  })

  if (scenarioC.business) {
    await goto(page, `/businesses/${scenarioC.business.id}/setup`)
    await clickText(page, 'Start blank')
    await sleep(300)
    await goto(page, `/businesses/${scenarioC.business.id}/builder`)
    await clickText(page, 'modules')
    await sleep(200)
    const manual = await page.evaluate(() => {
      const wanted = ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057']
      return wanted.map((id) => {
        const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').includes(id) || (el.textContent || '').includes(`${id} ·`))
        const box = card && [...card.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('Include in draft'))
        if (box && !box.classList.contains('ant-checkbox-wrapper-checked')) box.click()
        return { id, clicked: Boolean(box) }
      })
    })
    await clickText(page, 'Save draft')
    await sleep(300)
    let store = await db(page)
    record('D', manual.every((row) => row.clicked) ? 'Pass' : 'Fail', {
      manual, draft: store.collections.workspaceDrafts.find((row) => row.businessId === scenarioC.business.id)?.moduleIds ?? null,
      activated: store.collections.businesses.find((row) => row.id === scenarioC.business.id)?.activatedModules ?? [],
    })

    await goto(page, `/businesses/${scenarioC.business.id}/setup`)
    const templated = await page.evaluate(() => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('Hotel ·'))
      const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Apply template')
      button?.click()
      return Boolean(button)
    })
    await sleep(400)
    store = await db(page)
    const draft = store.collections.workspaceDrafts.find((row) => row.businessId === scenarioC.business.id)
    record('E', templated && Array.isArray(draft?.moduleIds) && draft.moduleIds.includes('MOD-001') ? 'Pass' : 'Fail', {
      templated, draftModules: draft?.moduleIds ?? null, activated: store.collections.businesses.find((row) => row.id === scenarioC.business.id)?.activatedModules ?? [],
      omittedAttendance: !(draft?.moduleIds || []).includes('MOD-031'),
    })

    await switchActor(page, 'System Super Admin')
    await goto(page, `/m/tenants/${scenarioC.tenant.id}`)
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
    await page.type('[aria-label="Grant reason"]', 'Pass 2 entitlement change after registration', { delay: 4 })
    await clickText(page, 'Grant module')
    await sleep(400)
    store = await db(page)
    const entitlement = store.collections.entitlements.find((row) => row.tenantId === scenarioC.tenant.id && row.status === 'RECORDED')
    const business = store.collections.businesses.find((row) => row.id === scenarioC.business.id)
    record('F', Array.isArray(entitlement?.moduleRefs) && entitlement.moduleRefs.includes('MOD-031') && !(business?.activatedModules || []).includes('MOD-031') ? 'Pass' : 'Fail', {
      moduleRefs: entitlement?.moduleRefs ?? null, activated: business?.activatedModules ?? [], messages: await toast(page),
    })
    record('WF-70', Array.isArray(entitlement?.moduleRefs) && entitlement.moduleRefs.includes('MOD-031') ? 'Pass' : 'Fail', {
      moduleRefs: entitlement?.moduleRefs ?? null, activatedAfterGrant: business?.activatedModules ?? [],
      note: 'Grant records entitlement. Activation remains a separate company action.',
    })

    await switchActor(page, 'Company Admin')
    await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'nila.hill@hillside.example', { delay: 4 })
    await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
    await clickText(page, 'Sign in')
    await sleep(500)
    await goto(page, `/businesses/${scenarioC.business.id}/builder`)
    for (const id of ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057', 'MOD-031']) await activateCard(page, id, 'Hillside Hotel')
    await activateCard(page, 'SUB-0046', 'Hillside Hotel')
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
    const afterOff = store.collections.businesses.find((row) => row.id === scenarioC.business.id)
    await page.evaluate(() => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('SUB-0046'))
      const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Reactivate')
      button?.click()
    })
    await sleep(150)
    await confirm(page, 'Confirm')
    await sleep(350)
    store = await db(page)
    const afterOn = store.collections.businesses.find((row) => row.id === scenarioC.business.id)
    record('G', deactivated && !(afterOff?.activeSubmodules || []).includes('SUB-0046') && (afterOn?.activeSubmodules || []).includes('SUB-0046') ? 'Pass' : 'Fail', {
      afterDeactivate: afterOff?.activeSubmodules ?? null, afterReactivate: afterOn?.activeSubmodules ?? null, messages: await toast(page),
    })

    const removal = await page.evaluate(() => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes('MOD-049'))
      const box = card && [...card.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('Include in draft'))
      const locked = Boolean(box?.classList.contains('ant-checkbox-wrapper-disabled') || card?.textContent?.includes('Locked'))
      if (box && !locked) box.click()
      return { locked, text: card?.textContent?.slice(0, 180) || '' }
    })
    await clickText(page, 'Save draft')
    await sleep(300)
    store = await db(page)
    const draftAfter = store.collections.workspaceDrafts.find((row) => row.businessId === scenarioC.business.id)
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
    const first = store.collections.businesses.find((row) => row.id === scenarioC.business.id)
    record('I', Boolean(second) && second.businessType === 'Attendance only' && first?.businessType === 'Hotel' ? 'Pass' : 'Fail', {
      hotel: first && { id: first.id, type: first.businessType, modules: first.activatedModules },
      attendance: second && { id: second.id, type: second.businessType, modules: second.activatedModules },
      messages: await toast(page),
    })
  }

  await switchActor(page, 'System Super Admin')
  const hillside = (await db(page)).collections.tenants.find((row) => row.title === 'Hillside Hotels')
  if (hillside) {
    await goto(page, `/m/tenants/${hillside.id}`)
    await clickText(page, 'Suspend')
    await sleep(150)
    await page.type('[aria-label="Suspend reason"]', 'Pass 2 suspended sign-in check', { delay: 4 })
    await confirm(page, 'Suspend')
    await sleep(400)
    await page.evaluate(() => localStorage.removeItem('workzenx.demo.session'))
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', 'nila.hill@hillside.example', { delay: 4 })
    await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 4 })
    await clickText(page, 'Sign in')
    await sleep(500)
    const suspendedText = await bodyText(page)
    const suspendedStatus = (await db(page)).collections.tenants.find((row) => row.id === hillside.id)?.status
    record('ROLE-X07', suspendedStatus === 'SUSPENDED' && /suspend|not Active|Sign-in failed|failed/i.test(suspendedText) ? 'Pass' : 'Fail', {
      tenantStatus: suspendedStatus, excerpt: suspendedText.slice(0, 220), session: await sessionMeta(page),
    })
  }

  record('J', 'Requires additional evidence', { note: 'Custom role save was executed on Harborline. Assignment and removal are checked on the Cedarline operational user if a removal control exists.' })
} catch (error) {
  record('CONFIG-RUN', 'Fail', { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => '') })
} finally {
  await browser.close()
}
