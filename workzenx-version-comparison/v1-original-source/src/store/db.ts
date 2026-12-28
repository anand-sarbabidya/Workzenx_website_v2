import { createSeed } from '../data/seed'
import type { ApiResult, CollectionName, DemoDb, DemoRecord } from '../types/domain'

const DB_KEY = 'workzenx.demo.db.v1'
const ACTOR_KEY = 'workzenx.demo.actor'

type Listener = () => void

const listeners = new Set<Listener>()

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function loadDb(): DemoDb {
  const raw = localStorage.getItem(DB_KEY)
  if (!raw) {
    const seed = createSeed()
    localStorage.setItem(DB_KEY, JSON.stringify(seed))
    return seed
  }
  try {
    const parsed = JSON.parse(raw) as DemoDb
    if (parsed.schemaVersion !== 9 || !parsed.collections) throw new Error('schema')
    if (!parsed.idempotency) parsed.idempotency = {}
    const seed = createSeed()
    for (const name of Object.keys(seed.collections) as CollectionName[]) {
      if (!parsed.collections[name]) parsed.collections[name] = seed.collections[name]
    }
    return parsed
  } catch {
    const seed = createSeed()
    localStorage.setItem(DB_KEY, JSON.stringify(seed))
    return seed
  }
}

export function saveDb(db: DemoDb): void {
  localStorage.setItem(DB_KEY, JSON.stringify(db))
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
  if (!key) return
  const db = loadDb()
  db.idempotency[key] = { fingerprint, result, createdAt: nowIso() }
  saveDb(db)
}

export function resetDb(): DemoDb {
  const seed = createSeed()
  localStorage.setItem(DB_KEY, JSON.stringify(seed))
  listeners.forEach((listener) => listener())
  return seed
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

export function nowIso(): string {
  return new Date().toISOString()
}

export function newId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`
}
