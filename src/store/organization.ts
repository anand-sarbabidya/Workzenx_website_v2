import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoRecord } from '../types/domain'
import { loadDb, newId, nowIso, saveDb } from './db'
import { allowedBusinesses, resolveWorkContext, selectBusiness } from './context'

export const BUSINESS_TYPES = ['Hotel', 'Restaurant', 'Software', 'Attendance only', 'Other'] as const
export const TIMEZONES = ['Asia/Dhaka', 'Asia/Dubai', 'Europe/London', 'UTC'] as const

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function normalizeName(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase()
}

function audit(db: ReturnType<typeof loadDb>, actor: Actor, action: string, record: DemoRecord, comment: string): void {
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: record.companyId,
    businessId: record.businessId ?? null,
    siteId: record.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${Math.floor(Math.random() * 9000 + 1000)}`,
    title: `${action} · ${record.ref}`,
    actorName: actor.name,
    action,
    module: 'organization',
    targetCollection: 'businesses',
    targetId: record.id,
    occurredAt: nowIso(),
    comment,
  })
}

function tenantForActor(actor: Actor) {
  const db = loadDb()
  if (actor.id === 'first_admin') {
    const admin = db.collections.tenantAdmins.find((row) => row.id === actor.userId)
    return db.collections.tenants.find((row) => row.id === admin?.tenantId) ?? null
  }
  return db.collections.tenants.find((row) => row.companyId === actor.companyId) ?? null
}

export function saveCompanyProfile(actor: Actor, input: {
  displayName: string
  timezone: string
  legalEntityName?: string
  organizationStructureEnabled: boolean
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.tenant.configure')) return fail(403, 'Company setup needs tenant configuration authority.')
  const displayName = input.displayName.trim()
  if (!displayName) return fail(422, 'Enter a company name.', { displayName: 'Enter a company name.' })
  if (displayName.length > 160) return fail(422, 'Company name must be 160 characters or fewer.', { displayName: 'Company name must be 160 characters or fewer.' })
  if (!TIMEZONES.includes(input.timezone as typeof TIMEZONES[number])) {
    return fail(422, 'Select a listed IANA timezone.', { timezone: 'Select a listed IANA timezone.' })
  }
  const tenant = tenantForActor(actor)
  if (!tenant) return fail(403, 'No tenant is linked to this account.')
  if (tenant.status === 'SUSPENDED') return fail(403, 'This tenant is suspended.')
  if (tenant.status !== 'ACTIVE') return fail(409, 'Company setup opens after the tenant is Active.')
  const db = loadDb()
  const live = db.collections.tenants.find((row) => row.id === tenant.id)
  if (!live) return fail(404, 'Tenant not found.')
  let company = db.collections.companies.find((row) => row.id === live.companyId || row.tenantId === live.id)
  const stamp = nowIso()
  if (!company) {
    company = {
      id: newId('co'),
      companyId: '',
      tenantId: live.id,
      siteId: null,
      createdAt: stamp,
      updatedAt: stamp,
      createdBy: actor.userId,
      version: 1,
      status: 'ACTIVE',
      ref: `CO-${db.collections.companies.length + 1}`,
      title: displayName,
      displayName,
      tradeName: displayName,
      timezone: input.timezone,
      organizationStructureEnabled: input.organizationStructureEnabled,
    }
    company.companyId = company.id
    db.collections.companies.unshift(company)
    live.companyId = company.id
  } else {
    company.displayName = displayName
    company.tradeName = displayName
    company.title = displayName
    company.timezone = input.timezone
    company.organizationStructureEnabled = input.organizationStructureEnabled
    company.updatedAt = stamp
    company.version = Number(company.version) + 1
    live.companyId = company.id
  }
  const legalName = (input.legalEntityName ?? '').trim()
  let legal = db.collections.legalEntities.find((row) => row.companyId === company?.id)
  if (legalName) {
    if (!legal) {
      legal = {
        id: newId('le'),
        companyId: company.id,
        tenantId: live.id,
        siteId: null,
        createdAt: stamp,
        updatedAt: stamp,
        createdBy: actor.userId,
        version: 1,
        status: 'ACTIVE',
        ref: `LE-${db.collections.legalEntities.length + 1}`,
        title: legalName,
        name: legalName,
      }
      db.collections.legalEntities.unshift(legal)
    } else {
      legal.name = legalName
      legal.title = legalName
      legal.updatedAt = stamp
      legal.version = Number(legal.version) + 1
    }
    company.legalEntityId = legal.id
  }
  audit(db, actor, 'company.save', company, 'Company profile saved. Legal entity stays a separate record.')
  saveDb(db)
  return { ok: true, data: company }
}

export function createBusiness(actor: Actor, input: {
  name: string
  businessType: string
  siteId?: string
  localCode?: string
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.tenant.configure')) return fail(403, 'Creating a business needs tenant configuration authority.')
  const tenant = tenantForActor(actor)
  if (!tenant) return fail(403, 'No tenant is linked to this account.')
  if (tenant.status === 'SUSPENDED') return fail(403, 'This tenant is suspended.')
  if (tenant.status !== 'ACTIVE') return fail(409, 'A business can be created only while the tenant is Active.')
  const db = loadDb()
  const company = db.collections.companies.find((row) => row.id === tenant.companyId || row.id === actor.companyId)
  if (!company) return fail(409, 'Save the company profile before creating a business.')
  const name = input.name.trim().replace(/\s+/g, ' ')
  if (!name) return fail(422, 'Enter a business name.', { name: 'Enter a business name.' })
  if (!BUSINESS_TYPES.includes(input.businessType as typeof BUSINESS_TYPES[number])) {
    return fail(422, 'Select a business type.', { businessType: 'Select a business type.' })
  }
  const duplicate = db.collections.businesses.find((row) => row.companyId === company.id && normalizeName(String(row.name ?? row.title)) === normalizeName(name))
  if (duplicate) return fail(409, 'A business with this name already exists in this tenant.', { name: 'A business with this name already exists in this tenant.' })
  if (input.siteId) {
    const site = db.collections.sites.find((row) => row.id === input.siteId)
    if (!site || site.companyId !== company.id) return fail(422, 'The selected site must belong to this tenant.', { siteId: 'The selected site must belong to this tenant.' })
  }
  const stamp = nowIso()
  const harborFixture = normalizeName(name) === 'harbor hotels' && !db.collections.businesses.some((row) => row.ref === 'BUS-2001')
  const business: DemoRecord = {
    id: newId('bus'),
    companyId: company.id,
    tenantId: tenant.id,
    siteId: input.siteId ?? null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'SETUP',
    ref: harborFixture ? 'BUS-2001' : `BUS-${1000 + db.collections.businesses.length + 1}`,
    title: name,
    name,
    businessType: input.businessType,
    localCode: (input.localCode ?? '').trim().toUpperCase(),
    workspaceState: 'NOT_STARTED',
    activatedModules: [],
    hotelGrants: [],
    readiness: 'INCOMPLETE',
  }
  business.businessId = business.id
  const workspace: DemoRecord = {
    id: newId('ws'),
    companyId: company.id,
    tenantId: tenant.id,
    businessId: business.id,
    siteId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'NOT_STARTED',
    ref: `WS-${business.ref}`,
    title: `${name} workspace`,
    state: 'NOT_STARTED',
  }
  const membership: DemoRecord = {
    id: newId('mem'),
    companyId: company.id,
    tenantId: tenant.id,
    businessId: business.id,
    siteId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `MEM-${db.collections.memberships.length + 1}`,
    title: `${actor.name} setup membership`,
    userId: actor.userId,
    role: 'Setup',
    scope: 'BUSINESS',
    demoChoice: 'Per-business membership is a labeled demo choice. MBD-004 remains open.',
  }
  db.collections.businesses.unshift(business)
  db.collections.workspaces.unshift(workspace)
  db.collections.memberships.unshift(membership)
  audit(db, actor, 'business.create', business, 'Business created in Setup. The type did not activate a module bundle.')
  saveDb(db)
  selectBusiness({ ...actor, companyId: company.id }, business.id)
  return { ok: true, data: business }
}

export function createHarborSite(actor: Actor, input: {
  siteCode: string
  name: string
  timezone: string
  currency: string
  address?: string
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.tenant.configure')) return fail(403, 'Site setup needs tenant configuration authority.')
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  if (!context.businessId || !context.companyId) return fail(409, 'Select a business before creating a site.')
  const company = db.collections.companies.find((row) => row.id === context.companyId)
  if (company && company.organizationStructureEnabled === false) {
    return fail(409, 'Turn on organization structure before creating a site.')
  }
  const siteCode = input.siteCode.trim().toUpperCase()
  const name = input.name.trim()
  if (!siteCode) return fail(422, 'Site code is required.', { siteCode: 'Site code is required.' })
  if (!name) return fail(422, 'Site name is required.', { name: 'Site name is required.' })
  if (!TIMEZONES.includes(input.timezone as typeof TIMEZONES[number])) return fail(422, 'Select a listed IANA timezone.', { timezone: 'Select a listed IANA timezone.' })
  const duplicate = db.collections.sites.find((row) => row.businessId === context.businessId && String(row.siteCode).toUpperCase() === siteCode)
  if (duplicate) return fail(409, 'Site code must be unique in this business.', { siteCode: 'Site code must be unique in this business.' })
  const stamp = nowIso()
  const id = newId('site')
  const site: DemoRecord = {
    id,
    companyId: context.companyId,
    tenantId: context.tenantId,
    businessId: context.businessId,
    siteId: id,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: siteCode,
    title: name,
    name,
    siteCode,
    timezone: input.timezone,
    currency: input.currency.trim().toUpperCase() || 'BDT',
    address: input.address?.trim() ?? '',
    isActive: true,
  }
  db.collections.sites.unshift(site)
  const business = db.collections.businesses.find((row) => row.id === context.businessId)
  if (business) {
    business.updatedAt = stamp
    business.version = Number(business.version) + 1
  }
  audit(db, actor, 'site.create', site, 'Site saved in the current business.')
  saveDb(db)
  return { ok: true, data: site }
}

export function saveLocation(actor: Actor, input: {
  id?: string
  title: string
  locationType: string
  parentId?: string | null
  siteId: string
  isActive: boolean
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.tenant.configure') && !actorHas(actor, 'property.configure')) return fail(403, 'Location setup needs tenant configuration authority.')
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const site = db.collections.sites.find((row) => row.id === input.siteId)
  if (!site || site.businessId !== context.businessId) return fail(403, 'The site is outside the current business.')
  const title = input.title.trim()
  if (!title) return fail(422, 'Location name is required.', { title: 'Location name is required.' })
  const floor = input.locationType === 'Floor' || input.locationType === 'FLOOR'
  const property = db.collections.properties.find((row) => row.businessId === context.businessId && row.siteId === site.id)
  if (property && floor && !input.parentId) return fail(422, 'A floor needs a parent building on this site.', { parentId: 'A floor needs a parent building on this site.' })
  if (input.parentId) {
    const parent = db.collections.locations.find((row) => row.id === input.parentId)
    if (!parent || parent.siteId !== site.id || parent.businessId !== context.businessId) {
      return fail(422, `Parent ${input.parentId} is not on this site.`, { parentId: `Parent ${input.parentId} is not on this site.` })
    }
    if (input.id && createsCycle(db.collections.locations, input.id, input.parentId)) {
      return fail(422, `Parent ${input.parentId} would create a cycle.`, { parentId: `Parent ${input.parentId} would create a cycle.` })
    }
  }
  const stamp = nowIso()
  if (input.id) {
    const current = db.collections.locations.find((row) => row.id === input.id)
    if (!current || current.businessId !== context.businessId) return fail(403, 'This location is outside the current business.')
    current.title = title
    current.locationType = input.locationType
    current.parentId = input.parentId ?? null
    current.isActive = input.isActive
    current.status = input.isActive ? 'ACTIVE' : 'INACTIVE'
    current.updatedAt = stamp
    current.version = Number(current.version) + 1
    audit(db, actor, 'location.save', current, 'Location updated.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const location: DemoRecord = {
    id: newId('loc'),
    companyId: context.companyId,
    tenantId: context.tenantId,
    businessId: context.businessId,
    siteId: site.id,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: input.isActive ? 'ACTIVE' : 'INACTIVE',
    ref: `LOC-${db.collections.locations.length + 1}`,
    title,
    locationType: input.locationType,
    parentId: input.parentId ?? null,
    isActive: input.isActive,
  }
  db.collections.locations.unshift(location)
  audit(db, actor, 'location.create', location, 'Location added.')
  saveDb(db)
  return { ok: true, data: location }
}

function createsCycle(rows: DemoRecord[], id: string, parentId: string): boolean {
  let current = rows.find((row) => row.id === parentId)
  const seen = new Set<string>()
  while (current) {
    if (current.id === id) return true
    if (seen.has(current.id)) return true
    seen.add(current.id)
    current = rows.find((row) => row.id === current?.parentId)
  }
  return false
}

export function removeSite(actor: Actor, siteId: string): ApiResult<{ removed: boolean }> {
  if (!actorHas(actor, 'core.tenant.configure')) return fail(403, 'Site removal needs tenant configuration authority.')
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const site = db.collections.sites.find((row) => row.id === siteId)
  if (!site || site.businessId !== context.businessId) return fail(403, 'This site is outside the current business.')
  const blockers: string[] = []
  const checks: Array<[string, DemoRecord[]]> = [
    ['locations', db.collections.locations],
    ['rooms', db.collections.rooms],
    ['employees', db.collections.employees],
    ['tasks', db.collections.tasks],
  ]
  for (const [name, rows] of checks) {
    rows.filter((row) => row.siteId === siteId).forEach((row) => blockers.push(`${name}:${row.id}`))
  }
  if (blockers.length) {
    return fail(409, `This site is still referenced: ${blockers.join(', ')}.`)
  }
  db.collections.sites = db.collections.sites.filter((row) => row.id !== siteId)
  saveDb(db)
  return { ok: true, data: { removed: true } }
}

export function siteCount(businessId: string): number {
  return loadDb().collections.sites.filter((row) => row.businessId === businessId).length
}

export function businessChoices(actor: Actor): DemoRecord[] {
  return allowedBusinesses(actor)
}

export function moveLocation(actor: Actor, locationId: string, parentId: string | null): ApiResult<DemoRecord> {
  const db = loadDb()
  const location = db.collections.locations.find((row) => row.id === locationId)
  if (!location) return fail(404, 'Location not found.')
  return saveLocation(actor, {
    id: location.id,
    title: String(location.title),
    locationType: String(location.locationType ?? 'Area'),
    parentId,
    siteId: String(location.siteId),
    isActive: location.isActive !== false,
  })
}
