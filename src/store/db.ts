import { createHarborSeed } from '../data/harborSeed'
import { createCleanSeed, createSeed } from '../data/seed'
import { migrateBusinessOwnership } from './migration'
import { seedWorkspaceTemplates } from '../data/templateSeed'
import type { ApiResult, CollectionName, DemoDb, DemoRecord, DemoScenario } from '../types/domain'

const DB_KEY = 'workzenx.demo.db.v1'
const BACKUP_KEY = 'workzenx.demo.db.v1.backup'
const ACTOR_KEY = 'workzenx.demo.actor'
const SESSION_KEY = 'workzenx.demo.session'

type Listener = () => void

const listeners = new Set<Listener>()

let storageError: string | null = null
let memoryDb: DemoDb | null = null

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function getStorageError(): string | null {
  return storageError
}

export function readOriginalBackup(): string | null {
  return localStorage.getItem(BACKUP_KEY)
}

function preserveOriginal(raw: string): void {
  if (!localStorage.getItem(BACKUP_KEY)) localStorage.setItem(BACKUP_KEY, raw)
}

function failClosed(raw: string, message: string): DemoDb {
  preserveOriginal(raw)
  storageError = message
  if (!memoryDb) memoryDb = createSeed()
  return memoryDb
}

function collectionCounts(db: DemoDb): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const [name, rows] of Object.entries(db.collections ?? {})) counts[name] = Array.isArray(rows) ? rows.length : -1
  return counts
}

function verifyLinks(db: DemoDb): string | null {
  const plans = new Set((db.collections.plans ?? []).map((row) => row.id))
  const tenants = new Set((db.collections.tenants ?? []).map((row) => row.id))
  for (const tenant of db.collections.tenants ?? []) {
    if (tenant.planId && !plans.has(String(tenant.planId))) return `Tenant ${tenant.ref} points at a missing plan.`
  }
  for (const subscription of db.collections.subscriptions ?? []) {
    if (subscription.tenantId && !tenants.has(String(subscription.tenantId))) return `Subscription ${subscription.ref} points at a missing tenant.`
    if (subscription.planId && !plans.has(String(subscription.planId))) return `Subscription ${subscription.ref} points at a missing plan.`
  }
  return null
}

function ensureCollections(db: DemoDb): DemoDb {
  const seed = db.scenario === 'clean' ? createCleanSeed() : db.scenario === 'harbor' ? createHarborSeed() : createSeed()
  for (const name of Object.keys(seed.collections) as CollectionName[]) {
    if (!db.collections[name]) {
      const fresh = name === 'entitlements' || name === 'invitations' || name === 'tenantAdmins' || name === 'businesses' || name === 'memberships' || name === 'workspaces' || name === 'legalEntities' || name === 'workspaceTemplates' || name === 'workspaceDrafts' || name === 'properties' || name === 'accommodationTypes' || name === 'roomTypes' || name === 'occupancyCapacities' || name === 'amenities' || name === 'amenityAssignments' || name === 'ratePlans' || name === 'rateSchedules' || name === 'ratePackages' || name === 'sellLimits' || name === 'stayRestrictions' || name === 'reservationPolicies' || name === 'groupPolicies' || name === 'propertyPolicies' || name === 'configurationExceptions' || name === 'housekeepingStatuses' || name === 'cleaningSchedules' || name === 'housekeepingPriorities' || name === 'roomRestrictions' || name === 'housekeepingEligibility' || name === 'chargeTypes'
      db.collections[name] = fresh ? [] : seed.collections[name]
    }
  }
  if (!db.idempotency) db.idempotency = {}
  if (!db.scenario) db.scenario = 'harborline'
  return db
}

function migrateFrom9(raw: string, parsed: DemoDb): DemoDb {
  preserveOriginal(raw)
  const before = collectionCounts(parsed)
  const next = clone(parsed)
  next.schemaVersion = 10
  next.scenario = parsed.scenario === 'clean' ? 'clean' : 'harborline'
  ensureCollections(next)
  const after = collectionCounts(next)
  for (const [name, count] of Object.entries(before)) {
    if (after[name] !== count) throw new Error(`Migration changed the ${name} count.`)
  }
  return migrateFrom10(raw, next, false)
}

function migrateFrom10(raw: string, parsed: DemoDb, preserve = true): DemoDb {
  if (preserve) preserveOriginal(raw)
  const before = collectionCounts(parsed)
  const next = clone(parsed)
  next.schemaVersion = 11
  next.scenario = parsed.scenario === 'clean' ? 'clean' : 'harborline'
  ensureCollections(next)
  migrateBusinessOwnership(next)
  const after = collectionCounts(next)
  for (const [name, count] of Object.entries(before)) {
    if (name === 'businesses' || name === 'memberships' || name === 'workspaces' || name === 'legalEntities') continue
    if (after[name] !== count) throw new Error(`Migration changed the ${name} count.`)
  }
  return migrateFrom11(raw, next, false)
}

function ensureWorkspaceCollections(db: DemoDb): void {
  if (!db.collections.workspaceTemplates?.length) db.collections.workspaceTemplates = seedWorkspaceTemplates()
  if (!db.collections.workspaceDrafts) db.collections.workspaceDrafts = []
}

function migrateFrom11(raw: string, parsed: DemoDb, preserve = true): DemoDb {
  if (preserve) preserveOriginal(raw)
  const before = collectionCounts(parsed)
  const next = clone(parsed)
  next.schemaVersion = 15
  next.scenario = parsed.scenario === 'clean' ? 'clean' : 'harborline'
  ensureCollections(next)
  if (next.migrationVersion !== 1) migrateBusinessOwnership(next)
  ensureWorkspaceCollections(next)
  const after = collectionCounts(next)
  for (const [name, count] of Object.entries(before)) {
    if (name === 'workspaceTemplates' || name === 'workspaceDrafts') continue
    if (after[name] !== count) throw new Error(`Migration changed the ${name} count.`)
  }
  const linkError = verifyLinks(next)
  if (linkError) throw new Error(linkError)
  localStorage.setItem(DB_KEY, JSON.stringify(next))
  storageError = null
  memoryDb = next
  return next
}

export function loadDb(): DemoDb {
  const raw = localStorage.getItem(DB_KEY)
  if (!raw) {
    const seed = createSeed()
    localStorage.setItem(DB_KEY, JSON.stringify(seed))
    storageError = null
    memoryDb = seed
    return seed
  }
  try {
    const parsed = JSON.parse(raw) as DemoDb
    if (!parsed || typeof parsed !== 'object' || !parsed.collections) throw new Error('The saved demo data is unreadable.')
    if (parsed.schemaVersion === 15) {
      const ready = ensureCollections(parsed)
      if (ready.migrationVersion !== 1) migrateBusinessOwnership(ready)
      ensureWorkspaceCollections(ready)
      const linkError = verifyLinks(ready)
      if (linkError) throw new Error(linkError)
      storageError = null
      memoryDb = ready
      return ready
    }
    if (parsed.schemaVersion === 14) {
      preserveOriginal(raw)
      const next = clone(parsed)
      next.schemaVersion = 15
      const ready = ensureCollections(next)
      if (ready.migrationVersion !== 1) migrateBusinessOwnership(ready)
      ensureWorkspaceCollections(ready)
      const linkError = verifyLinks(ready)
      if (linkError) throw new Error(linkError)
      localStorage.setItem(DB_KEY, JSON.stringify(ready))
      storageError = null
      memoryDb = ready
      return ready
    }
    if (parsed.schemaVersion === 13) {
      preserveOriginal(raw)
      const next = clone(parsed)
      next.schemaVersion = 15
      const ready = ensureCollections(next)
      if (ready.migrationVersion !== 1) migrateBusinessOwnership(ready)
      ensureWorkspaceCollections(ready)
      const linkError = verifyLinks(ready)
      if (linkError) throw new Error(linkError)
      localStorage.setItem(DB_KEY, JSON.stringify(ready))
      storageError = null
      memoryDb = ready
      return ready
    }
    if (parsed.schemaVersion === 12) {
      preserveOriginal(raw)
      const next = clone(parsed)
      next.schemaVersion = 15
      const ready = ensureCollections(next)
      if (ready.migrationVersion !== 1) migrateBusinessOwnership(ready)
      ensureWorkspaceCollections(ready)
      const linkError = verifyLinks(ready)
      if (linkError) throw new Error(linkError)
      localStorage.setItem(DB_KEY, JSON.stringify(ready))
      storageError = null
      memoryDb = ready
      return ready
    }
    if (parsed.schemaVersion === 11) return migrateFrom11(raw, parsed)
    if (parsed.schemaVersion === 10) return migrateFrom10(raw, parsed)
    if (parsed.schemaVersion === 9) return migrateFrom9(raw, parsed)
    throw new Error('The saved demo data uses an unsupported schema.')
  } catch (error) {
    const message = error instanceof Error ? error.message : 'The saved demo data could not be read.'
    return failClosed(raw, `${message} The original bytes were kept. Nothing was replaced.`)
  }
}

export function saveDb(db: DemoDb): void {
  if (storageError) return
  localStorage.setItem(DB_KEY, JSON.stringify(db))
  memoryDb = db
  listeners.forEach((listener) => listener())
}

export function replayIdempotency<T>(key: string | undefined, fingerprint: string): ApiResult<T> | null {
  if (!key) return null
  const db = loadDb()
  const stored = db.idempotency[key]
  if (!stored) return null
  if (stored.fingerprint !== fingerprint) {
    return { ok: false, error: { status: 409, message: 'This idempotency key was already used for a different request. Refresh before retry.' } }
  }
  return stored.result as ApiResult<T>
}

export function rememberIdempotency(key: string | undefined, fingerprint: string, result: unknown): void {
  if (!key || storageError) return
  const db = loadDb()
  db.idempotency[key] = { fingerprint, result, createdAt: nowIso() }
  saveDb(db)
}

export function currentScenario(): DemoScenario {
  const scenario = loadDb().scenario
  return scenario === 'clean' || scenario === 'harbor' ? scenario : 'harborline'
}

function snapshotKey(scenario: DemoScenario): string {
  return `${DB_KEY}.scenario.${scenario}`
}

export function stashScenario(scenario: DemoScenario = currentScenario()): void {
  const raw = localStorage.getItem(DB_KEY)
  if (!raw || storageError) return
  localStorage.setItem(snapshotKey(scenario), raw)
}

export function restoreScenario(scenario: DemoScenario): DemoDb | null {
  const raw = localStorage.getItem(snapshotKey(scenario))
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as DemoDb
    if (!parsed?.collections || parsed.scenario !== scenario) return null
    localStorage.setItem(DB_KEY, raw)
    storageError = null
    memoryDb = parsed
    listeners.forEach((listener) => listener())
    return parsed
  } catch {
    return null
  }
}

export function resetDb(scenario: DemoScenario = currentScenario()): DemoDb {
  const seed = scenario === 'clean' ? createCleanSeed() : scenario === 'harbor' ? createHarborSeed() : createSeed()
  storageError = null
  localStorage.removeItem(snapshotKey(scenario))
  localStorage.setItem(DB_KEY, JSON.stringify(seed))
  memoryDb = seed
  listeners.forEach((listener) => listener())
  return seed
}

export function restoreBackup(): DemoDb | null {
  const backup = localStorage.getItem(BACKUP_KEY)
  if (!backup) return null
  localStorage.setItem(DB_KEY, backup)
  storageError = null
  memoryDb = null
  listeners.forEach((listener) => listener())
  return loadDb()
}

export function subscribeDb(listener: Listener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function readCollection(db: DemoDb, name: CollectionName): DemoRecord[] {
  return db.collections[name] ?? []
}

export function writeCollection(db: DemoDb, name: CollectionName, rows: DemoRecord[]): DemoDb {
  const next = clone(db)
  next.collections[name] = rows
  return next
}

export function loadActorId(): string | null {
  return localStorage.getItem(ACTOR_KEY)
}

export function saveActorId(id: string): void {
  localStorage.setItem(ACTOR_KEY, id)
}

export type DemoSession = { kind: 'first-admin'; adminId: string; tenantId: string } | { kind: 'operational'; userId: string; companyId: string }

export function loadSession(): DemoSession | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as DemoSession
    if (parsed?.kind === 'first-admin' && parsed.adminId && parsed.tenantId) return parsed
    if (parsed?.kind === 'operational' && parsed.userId && parsed.companyId) return parsed
    return null
  } catch {
    return null
  }
}

export function saveSession(session: DemoSession | null): void {
  if (!session) localStorage.removeItem(SESSION_KEY)
  else localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  listeners.forEach((listener) => listener())
}

export function nowIso(): string {
  return new Date().toISOString()
}

export function newId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`
}
