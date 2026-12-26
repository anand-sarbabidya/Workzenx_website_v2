import { createSeed } from '../data/seed'
import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'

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
    if (parsed.schemaVersion !== 1 || !parsed.collections) throw new Error('schema')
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
