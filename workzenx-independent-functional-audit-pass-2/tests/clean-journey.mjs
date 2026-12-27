import {
  bodyText, chooseAria, chooseLabel, clickIncludes, clickText, confirm, db, dismissWelcome,
  fillAria, fillDate, fillLabel, goto, launch, sessionMeta, setSwitch, sleep, snapshotIds,
  startScenario, switchActor, writeJson,
} from './harness.mjs'

const CUSTOMER = 'Cedarline Hospitality'
const ADMIN_EMAIL = 'farhana.rahman@cedarline.example'
const ADMIN_NAME = 'Farhana Rahman'
const SECRET = 'Cedarline-audit-credential'
const OPS_EMAIL = 'rafi.chowdhury@cedarline.example'
const OPS_NAME = 'Rafi Chowdhury'
const MODULES = ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']

const out = {
  startedAt: new Date().toISOString(),
  timezone: 'Asia/Dhaka',
  customer: CUSTOMER,
  harborFixtureUsedAsProof: false,
  localStorageBusinessInjection: false,
  steps: [],
  identifiers: {},
  blocker: null,
  prerequisiteOrder: [],
}

function scrub(value) {
  const text = JSON.stringify(value)
  return JSON.parse(text
    .replace(/\/invite\/[A-Za-z0-9_-]+/g, '/invite/[redacted]')
    .replace(/"credential"\s*:\s*"[^"]*"/g, '"credential":"[redacted]"')
    .replace(/"inviteToken"\s*:\s*"[^"]*"/g, '"inviteToken":"[redacted]"'))
}

function step(id, title, status, evidence) {
  evidence = scrub(evidence)
  out.steps.push({ id, title, status, evidence, at: new Date().toISOString() })
  writeJson('clean-journey.json', out)
  console.log(status, id, typeof evidence === 'string' ? evidence.slice(0, 220) : JSON.stringify(evidence).slice(0, 220))
}

async function toast(page) {
  return page.evaluate(() => [...document.querySelectorAll('.ant-message-notice, .ant-form-item-explain-error, .ant-alert')].map((el) => el.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 8))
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
  if (!opened) return { ok: false, reason: 'Preview not found' }
  await sleep(250)
  await clickText(page, 'Publish')
  await sleep(200)
  await confirm(page, 'Publish')
  await sleep(400)
  const store = await db(page)
  const row = store.collections.catalogModules.find((item) => item.ref === ref)
  return { ok: row?.status === 'PUBLISHED', status: row?.status }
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
    await sleep(120)
    await page.keyboard.type(ref, { delay: 8 })
    await sleep(180)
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

async function activateCard(page, id) {
  const clicked = await page.evaluate((wanted) => {
    const cards = [...document.querySelectorAll('.ant-card')]
    const card = cards.find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').trim().startsWith(`${wanted} ·`))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Activate')
    if (!button) return false
    button.click()
    return true
  }, id)
  if (!clicked) return { ok: false, reason: 'Activate control missing', text: (await bodyText(page)).slice(0, 400) }
  await sleep(250)
  await confirm(page, 'Confirm')
  await sleep(450)
  const store = await db(page)
  const business = store.collections.businesses.find((row) => row.companyId !== 'co-harborline' && String(row.title).includes('Cedarline'))
    || store.collections.businesses.find((row) => row.companyId === store.collections.companies.find((company) => String(company.title || company.displayName || '').includes('Cedarline'))?.id)
  const active = Array.isArray(business?.activatedModules) ? business.activatedModules.map(String) : []
  return { ok: active.includes(id), active, messages: await toast(page) }
}

async function setPermission(page, code, on) {
  return page.evaluate((wanted, desired) => {
    const boxes = [...document.querySelectorAll('.permission-matrix .ant-checkbox-wrapper, .permission-matrix label')]
    const box = boxes.find((el) => (el.textContent || '').includes(wanted))
    if (!box) return false
    const checked = box.classList.contains('ant-checkbox-wrapper-checked') || Boolean(box.querySelector('.ant-checkbox-checked'))
    if (checked !== desired) box.click()
    return true
  }, code, on)
}

async function saveRole(page, name, codes) {
  await goto(page, '/m/roles')
  await fillAria(page, 'Role name', name)
  await chooseAria(page, 'Role scope', 'COMPANY')
  await setPermission(page, 'attendance.clock.execute', false)
  for (const code of codes) {
    const ok = await setPermission(page, code, true)
    if (!ok) return { ok: false, reason: `Permission control missing: ${code}` }
  }
  await clickText(page, 'Save role')
  await sleep(200)
  await confirm(page, 'Save')
  await sleep(400)
  const store = await db(page)
  const role = store.collections.roles.find((row) => row.title === name)
  return { ok: Boolean(role), role: role && { id: role.id, title: role.title, permissions: role.permissions, businessId: role.businessId }, messages: await toast(page) }
}

const { browser, page } = await launch('clean-journey')
try {
  await startScenario(page, 'Reset Demo Data', 'Reset demo data')
  const started = await startScenario(page, 'Start clean onboarding', 'Start clean onboarding')
  let store = await db(page)
  step('CJ-00', 'Start clean onboarding from Demo tools', started && store?.scenario === 'clean' && store.collections.tenants.length === 0 ? 'Pass' : 'Fail', {
    started, scenario: store?.scenario, tenants: store?.collections.tenants.length, catalog: store?.collections.catalogModules.map((row) => row.status),
  })

  const published = []
  for (const ref of MODULES) published.push({ ref, ...(await publish(page, ref)) })
  store = await db(page)
  step('CJ-01', 'Publish hotel and shared catalog modules', published.every((row) => row.ok) ? 'Pass' : 'Fail', published)

  await goto(page, '/m/tenants/register')
  await fillLabel(page, 'Customer name', CUSTOMER)
  await fillLabel(page, 'Primary contact', ADMIN_NAME)
  await fillLabel(page, 'First administrator email', ADMIN_EMAIL)
  await chooseLabel(page, 'Plan reference', 'Enterprise')
  await clickText(page, 'Continue')
  await sleep(300)
  const selected = await selectModules(page, MODULES)
  await clickText(page, 'Continue')
  await sleep(250)
  await clickText(page, 'Register customer')
  await sleep(700)
  store = await db(page)
  const tenant = store.collections.tenants.find((row) => row.title === CUSTOMER)
  const entitlement = store.collections.entitlements.find((row) => row.tenantId === tenant?.id)
  step('CJ-02', 'Register the new customer and record entitlement', tenant?.status === 'PROVISIONING' ? 'Pass' : 'Fail', {
    selected, tenant: tenant && { id: tenant.id, ref: tenant.ref, status: tenant.status },
    entitlement: entitlement && { ref: entitlement.ref, status: entitlement.status, moduleRefs: entitlement.moduleRefs },
    page: (await bodyText(page)).slice(0, 240),
  })
  if (!tenant) {
    out.blocker = { step: 'CJ-02', message: 'Registration did not create the customer' }
    throw new Error('Registration did not create the customer')
  }

  await goto(page, '/platform/invitations')
  const inviteOpened = await clickIncludes(page, 'Open simulated invitation')
  await sleep(400)
  await fillLabel(page, 'Display name', ADMIN_NAME)
  await page.type('[aria-label="Demo credential"]', SECRET, { delay: 6 })
  await page.type('[aria-label="Confirm demo credential"]', SECRET, { delay: 6 })
  await clickText(page, 'Accept invitation')
  await sleep(500)
  store = await db(page)
  const admin = store.collections.tenantAdmins.find((row) => row.email === ADMIN_EMAIL)
  step('CJ-03', 'Accept the first-administrator invitation', admin?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    inviteOpened, admin: admin && { id: admin.id, status: admin.status, permissions: admin.permissions, credentialStoredAsHash: Boolean(admin.credentialHash) && !admin.credential },
    page: (await bodyText(page)).slice(0, 220),
  })

  await goto(page, '/')
  await dismissWelcome(page)
  const platform = await switchActor(page, 'System Super Admin')
  await goto(page, `/m/tenants/${tenant.id}`)
  const activateVisible = (await bodyText(page)).includes('Activate tenant')
  await clickText(page, 'Activate tenant')
  await sleep(200)
  await confirm(page, 'Activate tenant')
  await sleep(500)
  store = await db(page)
  const activeTenant = store.collections.tenants.find((row) => row.id === tenant.id)
  step('CJ-04', 'Activate the tenant as the platform administrator', activeTenant?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    platformSwitched: platform, activateVisible, status: activeTenant?.status, page: (await bodyText(page)).slice(0, 220),
  })

  await goto(page, '/sign-in')
  const signInCopy = await bodyText(page)
  await page.type('[aria-label="Sign-in email"]', ADMIN_EMAIL, { delay: 6 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 6 })
  await clickText(page, 'Sign in')
  await sleep(700)
  const landing = await page.evaluate(() => location.pathname)
  const readyCopy = await bodyText(page)
  step('CJ-05', 'Sign in as the new first administrator', landing === '/onboarding/ready' ? 'Pass' : 'Fail', {
    landing, signInMentionsFirstAdministrator: signInCopy.includes('first administrator'),
    readyCopyAttendance: readyCopy.includes('Attendance stays unavailable'),
    session: await sessionMeta(page),
  })

  await goto(page, '/company')
  await fillLabel(page, 'Company name', CUSTOMER)
  await chooseLabel(page, 'Timezone', 'Asia/Dhaka')
  await fillLabel(page, 'Legal entity name', 'Cedarline Hospitality Ltd')
  await setSwitch(page, 'Enable organization structure', true)
  await clickText(page, 'Save company')
  await sleep(500)
  store = await db(page)
  const company = store.collections.companies.find((row) => row.id === activeTenant.companyId || row.tenantId === activeTenant.id)
  step('CJ-06', 'Save the company profile with organization structure enabled', company?.organizationStructureEnabled === true && String(company.title || company.displayName) === CUSTOMER ? 'Pass' : 'Fail', {
    company: company && { id: company.id, title: company.title || company.displayName, timezone: company.timezone, organizationStructureEnabled: company.organizationStructureEnabled },
    messages: await toast(page),
  })

  await goto(page, '/businesses/new')
  await fillLabel(page, 'Business name', 'Cedarline Hotels')
  await chooseLabel(page, 'Business type', 'Hotel')
  await fillLabel(page, 'Local business code', 'CDL')
  await clickText(page, 'Save business')
  await sleep(600)
  store = await db(page)
  const business = store.collections.businesses.find((row) => row.title === 'Cedarline Hotels')
  if (business) {
    await goto(page, `/businesses/${business.id}`)
    const switched = await clickText(page, 'Switch')
    await sleep(500)
    const context = await page.evaluate(() => JSON.parse(localStorage.getItem('workzenx.demo.context') || 'null'))
    step('CJ-07', 'Create the hotel business and make it current', context?.businessId === business.id ? 'Pass' : 'Fail', { business: { id: business.id, ref: business.ref }, switched, contextBusinessId: context?.businessId ?? null, path: await page.evaluate(() => location.pathname) })
  } else {
    step('CJ-07', 'Create the hotel business and make it current', 'Fail', { messages: await toast(page), page: (await bodyText(page)).slice(0, 240) })
    throw new Error('Business was not created')
  }

  await goto(page, '/m/sites/new')
  await fillLabel(page, 'Site code', 'CDL1')
  await fillLabel(page, 'Site name', 'Cedarline Court Dhaka')
  await chooseLabel(page, 'Timezone', 'Asia/Dhaka')
  await chooseLabel(page, 'Currency', 'BDT')
  await fillLabel(page, 'Address', '12 Audit Road, Dhaka')
  await clickText(page, 'Create')
  await sleep(500)
  store = await db(page)
  const site = store.collections.sites.find((row) => row.businessId === business.id)
  step('CJ-08', 'Create the site for the hotel business', site ? 'Pass' : 'Fail', {
    site: site && { id: site.id, ref: site.ref, title: site.title, businessId: site.businessId },
    messages: await toast(page), page: (await bodyText(page)).slice(0, 240),
  })

  await goto(page, `/businesses/${business.id}/setup`)
  const applied = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.ant-card')]
    const card = cards.find((el) => (el.querySelector('.ant-card-head-title')?.textContent || '').startsWith('Hotel ·'))
    const button = card && [...card.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Apply template')
    if (!button) return false
    button.click()
    return true
  })
  await sleep(600)
  store = await db(page)
  const draft = store.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  step('CJ-09', 'Apply the hotel template without activating modules', applied && Array.isArray(draft?.moduleIds) ? 'Pass' : 'Fail', {
    applied, draftModules: draft?.moduleIds, activated: (await db(page)).collections.businesses.find((row) => row.id === business.id)?.activatedModules,
  })

  await goto(page, `/businesses/${business.id}/builder`)
  for (let i = 0; i < 3; i += 1) {
    await clickText(page, 'Next')
    await sleep(250)
  }
  const dependencyText = await bodyText(page)
  const optionalBefore = dependencyText.includes('Optional:')
  await clickText(page, 'Add required')
  await sleep(300)
  await clickText(page, 'Save draft')
  await sleep(300)
  store = await db(page)
  const draftAfter = store.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  const optionalStayedOptional = !((draftAfter?.moduleIds || []).includes('MOD-029'))
  await clickText(page, 'modules')
  await sleep(250)
  const addedShared = []
  for (const id of ['MOD-048', 'MOD-057']) {
    if ((draftAfter?.moduleIds || []).includes(id)) {
      addedShared.push({ id, already: true })
      continue
    }
    const included = await page.evaluate((wanted) => {
      const card = [...document.querySelectorAll('.ant-card')].find((el) => (el.textContent || '').includes(`${wanted} ·`))
      const box = card && [...card.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('Include in draft'))
      if (!box) return false
      if (!box.classList.contains('ant-checkbox-wrapper-checked')) box.click()
      return true
    }, id)
    addedShared.push({ id, included })
  }
  await clickText(page, 'Save draft')
  await sleep(300)
  store = await db(page)
  const draftShared = store.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  step('CJ-10', 'Resolve required dependencies and leave optional modules unselected', optionalBefore && optionalStayedOptional && ['MOD-048', 'MOD-057'].every((id) => (draftShared?.moduleIds || []).includes(id)) ? 'Pass' : 'Fail', {
    addedShared,
    draftAfterShared: draftShared?.moduleIds,
    dependencyExcerpt: dependencyText.slice(dependencyText.indexOf('Required:'), dependencyText.indexOf('Required:') + 280),
    draftModules: draftAfter?.moduleIds,
    optionalHumanResourcesSelected: (draftAfter?.moduleIds || []).includes('MOD-029'),
  })
  out.prerequisiteOrder.push('Hotel modules cannot all be activated before property, room type, and room records exist. MOD-002 needs an Active property. MOD-003 needs a room type. MOD-004 needs a room.')

  await clickText(page, 'review')
  await sleep(350)
  const sharedOrder = ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057', 'MOD-001']
  const activations = []
  for (const id of sharedOrder) activations.push({ id, ...(await activateCard(page, id)) })
  step('CJ-11', 'Activate shared services and hotel property management', activations.every((row) => row.ok) ? 'Pass' : 'Fail', activations)

  await goto(page, '/m/roles')
  await clickText(page, 'Apply setup allowlist')
  await sleep(400)
  store = await db(page)
  const adminAfterAllow = store.collections.tenantAdmins.find((row) => row.email === ADMIN_EMAIL)
  step('CJ-12', 'Apply the setup allowlist after MOD-001 is active', Array.isArray(adminAfterAllow?.permissions) && adminAfterAllow.permissions.includes('property.configure') ? 'Pass' : 'Fail', {
    permissions: adminAfterAllow?.permissions, messages: await toast(page),
  })

  await goto(page, '/hotel/properties')
  await clickText(page, 'Create')
  await sleep(300)
  await fillLabel(page, 'Property name', 'Cedarline Court')
  await chooseLabel(page, 'Site', 'CDL1')
  await chooseLabel(page, 'Timezone', 'Asia/Dhaka')
  await clickText(page, 'Save')
  await sleep(450)
  store = await db(page)
  let property = store.collections.properties.find((row) => row.businessId === business.id)
  if (property) {
    await page.evaluate(() => {
      const button = [...document.querySelectorAll('button')].find((el) => (el.textContent || '').trim() === 'Activate')
      button?.click()
    })
    await sleep(200)
    await confirm(page, 'Activate')
    await sleep(450)
  }
  store = await db(page)
  property = store.collections.properties.find((row) => row.businessId === business.id)
  step('CJ-13', 'Create and activate the property', property?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    property: property && { id: property.id, ref: property.ref, status: property.status, businessDate: property.businessDate },
    messages: await toast(page), page: (await bodyText(page)).slice(0, 240),
  })

  await goto(page, `/businesses/${business.id}/builder`)
  await clickText(page, 'Review changes')
  await sleep(300)
  if (!(await bodyText(page)).includes('Step 5 of 5')) {
    for (let i = 0; i < 5; i += 1) {
      if ((await bodyText(page)).includes('Step 5 of 5')) break
      await clickText(page, 'Next')
      await sleep(200)
    }
  }
  const mod2 = await activateCard(page, 'MOD-002')
  step('CJ-14', 'Activate room management after the property is Active', mod2.ok ? 'Pass' : 'Fail', mod2)

  const roomRole = await saveRole(page, 'Hotel configuration administrator', ['property.configure', 'rooms.configure'])
  await goto(page, '/m/roles')
  await clickText(page, 'Assign to Nadia')
  await sleep(400)
  store = await db(page)
  const adminRooms = store.collections.tenantAdmins.find((row) => row.email === ADMIN_EMAIL)
  step('CJ-15', 'Create and assign the hotel configuration role for room setup', roomRole.ok && adminRooms?.permissions?.includes?.('rooms.configure') ? 'Pass' : 'Fail', {
    roomRole, permissions: adminRooms?.permissions, messages: await toast(page),
    assignLabel: 'Assign to Nadia',
  })

  await goto(page, '/hotel/locations')
  await fillLabel(page, 'Location name', 'Cedarline Building')
  await chooseLabel(page, 'Location type', 'Building')
  await clickText(page, 'Save location')
  await sleep(350)
  await fillLabel(page, 'Location name', 'Floor 2')
  await chooseLabel(page, 'Location type', 'Floor')
  await chooseLabel(page, 'Parent location', 'Cedarline Building')
  await clickText(page, 'Save location')
  await sleep(350)
  store = await db(page)
  const locations = store.collections.locations.filter((row) => row.businessId === business.id || row.siteId === site?.id)
  step('CJ-16', 'Configure a building and a floor', locations.length >= 2 ? 'Pass' : 'Fail', {
    locations: locations.map((row) => ({ id: row.id, title: row.title, locationType: row.locationType })),
    messages: await toast(page),
  })

  await goto(page, '/hotel/accommodation')
  await fillAria(page, 'Accommodation code', 'ACC-KING')
  await fillAria(page, 'Accommodation name', 'King')
  await clickText(page, 'Save accommodation')
  await sleep(350)
  await goto(page, '/hotel/room-types')
  await fillLabel(page, 'Room type code', 'KING')
  await fillLabel(page, 'Name', 'King room')
  await fillLabel(page, 'Category', 'Standard')
  await chooseLabel(page, 'Accommodation type', 'ACC-KING')
  await clickText(page, 'Save room type')
  await sleep(400)
  store = await db(page)
  const roomType = store.collections.roomTypes.find((row) => row.businessId === business.id && row.ref === 'KING')
  if (roomType) {
    await goto(page, `/hotel/room-types/${roomType.id}/capacity`)
    await fillAria(page, 'Maximum adults', '2')
    await fillAria(page, 'Maximum children', '1')
    await fillAria(page, 'Maximum occupancy', '3')
    await clickText(page, 'Save capacity')
    await sleep(400)
  }
  store = await db(page)
  const capacity = store.collections.occupancyCapacities.find((row) => row.roomTypeId === roomType?.id)
  step('CJ-17', 'Create accommodation, room type, and capacity', roomType && capacity ? 'Pass' : 'Fail', {
    roomType: roomType && { id: roomType.id, ref: roomType.ref },
    capacity: capacity && { maxAdults: capacity.maxAdults, maxOccupancy: capacity.maxOccupancy },
    messages: await toast(page),
  })

  const floor = (await db(page)).collections.locations.find((row) => row.title === 'Floor 2')
  await goto(page, '/hotel/rooms')
  await fillLabel(page, 'Room number', '201')
  await chooseLabel(page, 'Room type', 'KING')
  await chooseLabel(page, 'Floor', 'Floor 2')
  await clickText(page, 'Save room')
  await sleep(400)
  store = await db(page)
  const room = store.collections.rooms.find((row) => row.businessId === business.id && String(row.ref) === '201')
  step('CJ-18', 'Create an individual room', room ? 'Pass' : 'Fail', {
    room: room && { id: room.id, ref: room.ref, status: room.status }, floor: floor?.id, messages: await toast(page), page: (await bodyText(page)).slice(0, 200),
  })

  await goto(page, '/hotel/amenities')
  await fillAria(page, 'Amenity code', 'AM-AC')
  await fillAria(page, 'Amenity name', 'Air conditioning')
  await clickText(page, 'Save amenity')
  await sleep(300)
  await chooseAria(page, 'Amenity room', '201')
  await page.evaluate(() => {
    const box = [...document.querySelectorAll('.ant-checkbox-wrapper')].find((el) => (el.textContent || '').includes('Air conditioning'))
    if (box && !box.classList.contains('ant-checkbox-wrapper-checked')) box.click()
  })
  await clickText(page, 'Save assignment')
  await sleep(300)
  store = await db(page)
  step('CJ-19', 'Configure an amenity and assign it to the room', store.collections.amenities.some((row) => row.businessId === business.id) ? 'Pass' : 'Fail', {
    amenities: store.collections.amenities.filter((row) => row.businessId === business.id).map((row) => row.ref),
    messages: await toast(page),
  })

  await goto(page, `/businesses/${business.id}/builder`)
  for (let i = 0; i < 5; i += 1) {
    if ((await bodyText(page)).includes('Step 5 of 5')) break
    await clickText(page, 'Next')
    await sleep(180)
  }
  const mod3 = await activateCard(page, 'MOD-003')
  step('CJ-20', 'Activate reservation management after the room type exists', mod3.ok ? 'Pass' : 'Fail', mod3)

  const rateRole = await saveRole(page, 'Hotel commercial administrator', ['rates.configure', 'reservations.policy.configure', 'rooms.configure', 'property.configure'])
  await goto(page, '/m/roles')
  await page.evaluate(() => {
    const select = document.querySelector('[aria-label="Edit role"]')
    select?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select?.click()
  })
  await sleep(200)
  await clickIncludes(page, 'Hotel commercial administrator')
  await sleep(200)
  await clickText(page, 'Assign to Nadia')
  await sleep(400)
  step('CJ-21', 'Grant rate and reservation-policy configuration', rateRole.ok ? 'Pass' : 'Fail', { rateRole, messages: await toast(page) })

  const businessDate = (await db(page)).collections.properties.find((row) => row.id === property.id)?.businessDate || '2026-12-27'
  await goto(page, '/hotel/rate-plans')
  await clickText(page, 'Create')
  await sleep(300)
  await fillLabel(page, 'Rate plan code', 'BAR')
  await fillLabel(page, 'Rate plan name', 'Best available')
  await fillDate(page, 'Sell from', businessDate)
  await fillDate(page, 'Sell to', '2027-12-31')
  await chooseLabel(page, 'Eligible room types', 'KING')
  await clickText(page, 'Save draft')
  await sleep(500)
  store = await db(page)
  const plan = store.collections.ratePlans.find((row) => row.businessId === business.id)
  if (plan) {
    await goto(page, `/hotel/rate-plans/${plan.id}?tab=Pricing`)
    await chooseLabel(page, 'Room type', 'KING')
    await fillAria(page, 'Stay from', businessDate)
    await fillAria(page, 'Stay to', '2027-12-31')
    await fillAria(page, 'Nightly amount', '8500')
    await clickText(page, 'Save pricing')
    await sleep(400)
    await clickText(page, 'Activate')
    await sleep(200)
    await confirm(page, 'OK')
    await sleep(400)
  }
  store = await db(page)
  const activePlan = store.collections.ratePlans.find((row) => row.id === plan?.id)
  step('CJ-22', 'Create, price, and activate a rate plan', activePlan?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    plan: activePlan && { id: activePlan.id, ref: activePlan.ref, status: activePlan.status },
    schedules: store.collections.rateSchedules.filter((row) => row.ratePlanId === plan?.id).map((row) => ({ amount: row.amount, stayFrom: row.stayFrom })),
    messages: await toast(page), page: (await bodyText(page)).slice(0, 220),
  })

  await goto(page, '/hotel/availability')
  await chooseLabel(page, 'Room type', 'KING')
  await fillAria(page, 'Sell limit date', businessDate)
  await fillAria(page, 'Sell limit', '1')
  await clickText(page, 'Save sell limit')
  await sleep(400)
  store = await db(page)
  step('CJ-23', 'Save a sell limit for the property business date', store.collections.sellLimits.some((row) => row.businessId === business.id && row.date === businessDate) ? 'Pass' : 'Fail', {
    businessDate, limits: store.collections.sellLimits.filter((row) => row.businessId === business.id).map((row) => ({ ref: row.ref, date: row.date, limit: row.limit })),
    messages: await toast(page),
  })

  await goto(page, '/hotel/reservation-policies')
  await page.evaluate(() => document.querySelector('[aria-label="Guarantee required"]')?.click())
  await sleep(150)
  await page.evaluate(() => {
    const select = document.querySelector('[aria-label="Changeable fields"]')?.closest('.ant-select')
    select?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    select?.click()
  })
  await sleep(250)
  await page.evaluate(() => {
    const option = [...document.querySelectorAll('.ant-select-item-option')].find((el) => (el.textContent || '').includes('Dates') && el.getClientRects().length)
    option?.click()
  })
  await page.keyboard.press('Escape')
  await sleep(150)
  await clickText(page, 'Save')
  await sleep(200)
  await confirm(page, 'OK')
  await sleep(350)
  await goto(page, '/hotel/group-policy')
  await fillAria(page, 'Group policy note', 'Cedarline group blocks stay within the sell limit.')
  await clickText(page, 'Save')
  await sleep(350)
  await goto(page, '/hotel/property-policies')
  for (const [label, value] of [['Standard check-in time', '14:00'], ['Standard checkout time', '12:00']]) {
    const input = await page.$(`[aria-label="${label}"]`)
    if (!input) continue
    await input.click()
    await sleep(150)
    await page.keyboard.down('Control')
    await page.keyboard.press('KeyA')
    await page.keyboard.up('Control')
    await page.keyboard.type(value, { delay: 16 })
    await page.keyboard.press('Enter')
    await sleep(180)
  }
  await clickText(page, 'Save')
  await sleep(200)
  await confirm(page, 'OK')
  await sleep(350)
  store = await db(page)
  step('CJ-24', 'Save reservation, group, and property policies', store.collections.reservationPolicies.some((row) => row.businessId === business.id) && store.collections.groupPolicies.some((row) => row.businessId === business.id) && store.collections.propertyPolicies.some((row) => row.businessId === business.id) ? 'Pass' : 'Fail', {
    reservation: store.collections.reservationPolicies.filter((row) => row.businessId === business.id).length,
    group: store.collections.groupPolicies.filter((row) => row.businessId === business.id).length,
    propertyPolicy: store.collections.propertyPolicies.filter((row) => row.businessId === business.id).length,
    messages: await toast(page),
  })

  await goto(page, `/businesses/${business.id}/builder`)
  for (let i = 0; i < 5; i += 1) {
    if ((await bodyText(page)).includes('Step 5 of 5')) break
    await clickText(page, 'Next')
    await sleep(180)
  }
  const later = []
  for (const id of ['MOD-004', 'MOD-005', 'MOD-006']) later.push({ id, ...(await activateCard(page, id)) })
  step('CJ-25', 'Activate front desk, folio, and housekeeping after their prerequisites', later.every((row) => row.ok) ? 'Pass' : 'Fail', later)

  await goto(page, '/hk/configuration')
  if ((await bodyText(page)).includes('Add housekeeping.configure')) {
    await clickText(page, 'Add housekeeping.configure')
    await sleep(350)
  }
  await clickText(page, 'Save demonstration codes')
  await sleep(400)
  await clickText(page, 'Schedules')
  await sleep(200)
  await clickText(page, 'Save schedule')
  await sleep(350)
  await goto(page, '/hk/checklists')
  await clickText(page, 'Save checklist')
  await sleep(350)
  store = await db(page)
  step('CJ-26', 'Configure housekeeping codes, departure schedule, and checklist', store.collections.housekeepingStatuses.some((row) => row.businessId === business.id) && store.collections.cleaningSchedules.some((row) => row.businessId === business.id) && store.collections.checklistTemplates.some((row) => row.businessId === business.id) ? 'Pass' : 'Fail', {
    statuses: store.collections.housekeepingStatuses.filter((row) => row.businessId === business.id).length,
    schedules: store.collections.cleaningSchedules.filter((row) => row.businessId === business.id).length,
    checklists: store.collections.checklistTemplates.filter((row) => row.businessId === business.id).length,
    messages: await toast(page),
  })

  await goto(page, '/folio/charge-types')
  if ((await bodyText(page)).includes('Add folio.configure')) {
    await clickText(page, 'Add folio.configure')
    await sleep(350)
  }
  await fillLabel(page, 'Charge type code', 'ROOM')
  await fillLabel(page, 'Charge type name', 'Room charge')
  await clickText(page, 'Save charge type')
  await sleep(350)
  store = await db(page)
  step('CJ-27', 'Configure a folio charge type', store.collections.chargeTypes.some((row) => row.businessId === business.id) ? 'Pass' : 'Fail', {
    charges: store.collections.chargeTypes.filter((row) => row.businessId === business.id).map((row) => row.ref),
    messages: await toast(page),
  })

  await goto(page, '/organization/people')
  await fillLabel(page, 'Person identifier', 'EMP-CL-01')
  await fillLabel(page, 'Display name', OPS_NAME)
  await chooseLabel(page, 'Property', 'Cedarline Court')
  await fillLabel(page, 'Department', 'Front Office')
  await clickText(page, 'Save person')
  await sleep(400)
  store = await db(page)
  const employee = store.collections.employees.find((row) => row.businessId === business.id && row.ref === 'EMP-CL-01')
  step('CJ-28', 'Create the operational employee as a minimum person record', employee?.status === 'ACTIVE' ? 'Pass' : 'Fail', {
    employee: employee && { id: employee.id, ref: employee.ref, title: employee.title, status: employee.status },
    messages: await toast(page),
  })

  await goto(page, '/hk/personnel')
  const eligible = await clickText(page, 'Make eligible')
  await sleep(350)
  store = await db(page)
  step('CJ-29', 'Mark the employee eligible for housekeeping', store.collections.housekeepingEligibility.some((row) => row.businessId === business.id && row.eligible === true) ? 'Pass' : 'Fail', {
    eligibleClicked: eligible, messages: await toast(page),
  })

  const reservationRole = await saveRole(page, 'Reservation clerk', ['reservations.manage'])
  step('CJ-30', 'Create the reservation clerk role', reservationRole.ok ? 'Pass' : 'Fail', reservationRole)

  await goto(page, '/hotel/readiness')
  await clickText(page, 'Recheck')
  await sleep(300)
  const readinessText = await bodyText(page)
  const failed = [...readinessText.matchAll(/Failed[^\n]{0,40}/g)].slice(0, 3)
  await clickText(page, 'Mark ready')
  await sleep(200)
  await confirm(page, 'Mark ready')
  await sleep(400)
  await clickText(page, 'Activate workspace')
  await sleep(200)
  await confirm(page, 'Activate workspace')
  await sleep(500)
  store = await db(page)
  const workspace = store.collections.workspaces.find((row) => row.businessId === business.id)
  step('CJ-31', 'Resolve readiness, mark ready, and activate the workspace', workspace?.state === 'ACTIVE' ? 'Pass' : 'Fail', {
    workspace: workspace && { id: workspace.id, state: workspace.state },
    readinessExcerpt: readinessText.slice(0, 500),
    failed,
    messages: await toast(page),
  })

  await goto(page, '/users/operational')
  await fillAria(page, 'Display name', OPS_NAME)
  await fillAria(page, 'User email', OPS_EMAIL)
  await chooseAria(page, 'Linked employee', 'EMP-CL-01')
  await clickText(page, 'Create user')
  await sleep(350)
  await chooseAria(page, 'Intended role', 'Reservation clerk')
  await chooseAria(page, 'Invitation scope', 'SITE')
  await chooseAria(page, 'Scope site', 'CDL1')
  await clickText(page, 'Send invitation')
  await sleep(400)
  store = await db(page)
  const ops = store.collections.users.find((row) => row.email === OPS_EMAIL)
  step('CJ-32', 'Create the operational user and send the invitation', ops?.status === 'INVITED' ? 'Pass' : 'Fail', {
    user: ops && { id: ops.id, status: ops.status, grantEffective: ops.grantEffective },
    messages: await toast(page), page: (await bodyText(page)).slice(0, 240),
  })

  const tokenPresent = Boolean(ops?.inviteToken)
  if (tokenPresent) {
    await goto(page, `/invite/${ops.inviteToken}`)
    await fillLabel(page, 'Display name', OPS_NAME)
    await page.type('[aria-label="Demo credential"]', SECRET, { delay: 6 })
    await page.type('[aria-label="Confirm demo credential"]', SECRET, { delay: 6 })
    await clickText(page, 'Accept invitation')
    await sleep(450)
  }
  store = await db(page)
  const opsActive = store.collections.users.find((row) => row.email === OPS_EMAIL)
  const plaintext = typeof opsActive?.credential === 'string' && opsActive.credential.length > 0
  step('CJ-33', 'Accept the operational invitation', opsActive?.status === 'ACTIVE' && opsActive.grantEffective !== true ? 'Pass' : 'Fail', {
    status: opsActive?.status, grantEffective: opsActive?.grantEffective, credentialFieldPresent: plaintext, credentialValueRecorded: false,
  })

  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', OPS_EMAIL, { delay: 6 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 6 })
  await clickText(page, 'Sign in')
  await sleep(600)
  const pendingPath = await page.evaluate(() => location.pathname)
  const pendingText = await bodyText(page)
  await goto(page, '/reservations')
  const pendingReservations = await bodyText(page)
  step('CJ-34', 'Sign in before role assignment and confirm the reservation workspace stays closed', pendingReservations.includes('closed') || pendingReservations.includes('ineffective') || pendingText.includes('pending') ? 'Pass' : 'Fail', {
    pendingPath, pendingText: pendingText.slice(0, 240), reservations: pendingReservations.slice(0, 240),
  })

  if ((await sessionMeta(page))?.kind !== 'first-admin') {
    await goto(page, '/sign-in')
    await page.type('[aria-label="Sign-in email"]', ADMIN_EMAIL, { delay: 6 })
    await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 6 })
    await clickText(page, 'Sign in')
    await sleep(500)
  }
  await goto(page, '/users/operational')
  await clickText(page, 'Assign role')
  await sleep(200)
  await confirm(page, 'Confirm')
  await sleep(400)
  store = await db(page)
  const granted = store.collections.users.find((row) => row.email === OPS_EMAIL)
  step('CJ-35', 'Assign the intended operational role', granted?.grantEffective === true ? 'Pass' : 'Fail', {
    grantEffective: granted?.grantEffective, roles: granted?.roles, messages: await toast(page),
  })

  await goto(page, '/sign-in')
  await page.type('[aria-label="Sign-in email"]', OPS_EMAIL, { delay: 6 })
  await page.type('[aria-label="Sign-in credential"]', SECRET, { delay: 6 })
  await clickText(page, 'Sign in')
  await sleep(700)
  const opsPath = await page.evaluate(() => location.pathname)
  const opsText = await bodyText(page)
  if (opsPath !== '/reservations') await goto(page, '/reservations')
  const reservationText = await bodyText(page)
  store = await db(page)
  const accessAudit = store.collections.auditEvents.find((row) => row.action === 'workspace.access' && row.targetId === granted?.id)
  step('CJ-36', 'Sign in as the operational user and open the reservation workspace', reservationText.includes('Reservation workspace') && !reservationText.includes('closed') ? 'Pass' : 'Fail', {
    opsPath, reservationText: reservationText.slice(0, 360),
    mentionsHarborCourt: reservationText.includes('Harbor Court') || opsText.includes('Harbor Court'),
    accessAudit: Boolean(accessAudit),
    reservationCreated: store.collections.reservations?.length ?? null,
  })

  store = await db(page)
  out.identifiers = snapshotIds(store, CUSTOMER)
  out.identifiers.adminEmail = ADMIN_EMAIL
  out.identifiers.operationalEmail = OPS_EMAIL
  out.finishedAt = new Date().toISOString()
  out.completed = out.steps.every((row) => row.status === 'Pass')
  writeJson('clean-journey.json', out)
} catch (error) {
  out.blocker = { message: error instanceof Error ? error.message : String(error), page: await bodyText(page).catch(() => ''), path: await page.evaluate(() => location.pathname).catch(() => '') }
  out.finishedAt = new Date().toISOString()
  writeJson('clean-journey.json', out)
  console.error('BLOCKED', out.blocker)
} finally {
  await browser.close()
}
