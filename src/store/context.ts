import type { Actor, DemoDb, DemoRecord, WorkContext } from '../types/domain'
import { LEGACY_BUSINESS_ID } from '../data/seed'
import { loadDb } from './db'

const CONTEXT_KEY = 'workzenx.demo.context'
const DIRTY_KEY = 'workzenx.demo.editorDirty'

type StoredContext = {
  userId: string
  businessId: string | null
  version: number
}

const listeners = new Set<() => void>()

export function subscribeContext(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function emit(): void {
  listeners.forEach((listener) => listener())
}

function readStored(): StoredContext | null {
  const raw = localStorage.getItem(CONTEXT_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as StoredContext
    if (!parsed || typeof parsed.userId !== 'string' || typeof parsed.version !== 'number') return null
    return parsed
  } catch {
    return null
  }
}

function writeStored(next: StoredContext): void {
  localStorage.setItem(CONTEXT_KEY, JSON.stringify(next))
  emit()
}

export function clearBusinessSelection(): void {
  localStorage.removeItem(CONTEXT_KEY)
  localStorage.removeItem(DIRTY_KEY)
  emit()
}

export function contextVersion(): number {
  return readStored()?.version ?? 0
}

export function setEditorDirty(dirty: boolean): void {
  if (dirty) localStorage.setItem(DIRTY_KEY, '1')
  else localStorage.removeItem(DIRTY_KEY)
}

export function editorDirty(): boolean {
  return localStorage.getItem(DIRTY_KEY) === '1'
}

function membershipsFor(db: DemoDb, actor: Actor, businessId: string): DemoRecord[] {
  return db.collections.memberships.filter((row) => row.businessId === businessId && row.userId === actor.userId)
}

export function activeMembership(actor: Actor, businessId: string, db: DemoDb = loadDb()): DemoRecord | null {
  return membershipsFor(db, actor, businessId).find((row) => row.status === 'ACTIVE') ?? null
}

export function canAdministerBusinesses(actor: Actor): boolean {
  return actor.id === 'company_admin' || actor.id === 'first_admin'
}

export function allowedBusinesses(actor: Actor, db: DemoDb = loadDb()): DemoRecord[] {
  if (actor.scope === 'SYSTEM' || !actor.companyId) return []
  const rows = db.collections.businesses.filter((row) => row.companyId === actor.companyId)
  if (canAdministerBusinesses(actor)) return rows
  const fixture = db.collections.workspaces.some((row) => row.businessId === 'bus-2001' && row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
  const fixtureActor = ['housekeeping_supervisor', 'housekeeping_staff', 'facility_supervisor', 'facility_technician'].includes(actor.id)
  const fixtureBusiness = fixture && fixtureActor ? db.collections.businesses.filter((row) => row.id === 'bus-2001') : []
  return [...rows.filter((business) => {
    if (business.id === LEGACY_BUSINESS_ID && actor.companyId === 'co-harborline') return true
    return Boolean(activeMembership(actor, business.id, db))
  }), ...fixtureBusiness]
}

function tenantFor(actor: Actor, db: DemoDb): DemoRecord | undefined {
  if (!actor.companyId) return undefined
  return db.collections.tenants.find((row) => row.companyId === actor.companyId)
}

export function resolveWorkContext(actor: Actor, db: DemoDb = loadDb()): WorkContext {
  const tenant = tenantFor(actor, db)
  const legal = actor.companyId
    ? db.collections.legalEntities.find((row) => row.companyId === actor.companyId) ?? null
    : null
  const allowed = allowedBusinesses(actor, db)
  const stored = readStored()
  let businessId: string | null = null
  if (stored && stored.userId === actor.userId && stored.businessId && allowed.some((row) => row.id === stored.businessId)) {
    businessId = stored.businessId
  } else if (allowed.length === 1) {
    businessId = allowed[0].id
  } else if (allowed.some((row) => row.id === LEGACY_BUSINESS_ID) && actor.companyId === 'co-harborline') {
    businessId = LEGACY_BUSINESS_ID
  }
  const business = businessId ? allowed.find((row) => row.id === businessId) ?? null : null
  const workspace = business
    ? db.collections.workspaces.find((row) => row.businessId === business.id) ?? null
    : null
  const membership = business ? activeMembership(actor, business.id, db) : null
  return {
    tenantId: tenant?.id ?? (business?.tenantId ? String(business.tenantId) : null),
    companyId: actor.companyId,
    legalEntityId: legal?.id ?? null,
    businessId: business?.id ?? null,
    workspaceId: workspace?.id ?? null,
    userId: actor.userId,
    membershipId: membership?.id ?? null,
    allowedScopes: allowed.map((row) => row.id),
    contextVersion: stored?.userId === actor.userId ? stored.version : 0,
  }
}

export function selectBusiness(actor: Actor, businessId: string): { ok: true; context: WorkContext } | { ok: false; message: string } {
  const db = loadDb()
  const allowed = allowedBusinesses(actor, db)
  const business = allowed.find((row) => row.id === businessId)
  if (!business) return { ok: false, message: 'This business is not available to the current account.' }
  const previous = readStored()
  const version = (previous?.userId === actor.userId ? previous.version : 0) + 1
  writeStored({ userId: actor.userId, businessId, version })
  setEditorDirty(false)
  return { ok: true, context: resolveWorkContext(actor, db) }
}

export function acceptIfCurrent(startedVersion: number, actor: Actor): boolean {
  const current = resolveWorkContext(actor)
  return current.contextVersion === startedVersion
}

export const TENANT_WIDE_COLLECTIONS = new Set([
  'companies',
  'businesses',
  'memberships',
  'legalEntities',
])
