import type { Actor, ApiResult, CollectionName, DemoDb, DemoRecord } from '../../types/domain'
import * as api from '../../store/api'
import * as governance from '../../store/governance'
import { getStorageError, loadDb } from '../../store/db'
import { callApi } from './client'
import { getQaMode } from './modes'

export type WorkspaceCache = {
  actorId: string
  db: DemoDb
  lists: Partial<Record<CollectionName, DemoRecord[]>>
  forbidden: string | null
}

let cache: WorkspaceCache | null = null
const listeners = new Set<() => void>()

export function subscribeCache(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getCache(): WorkspaceCache | null {
  return cache
}

export async function refreshCache(actor: Actor): Promise<ApiResult<WorkspaceCache>> {
  const mode = getQaMode()
  const loaded = await callApi(() => {
    const data = loadDb()
    const error = getStorageError()
    if (error) return { ok: false as const, error: { status: 500 as const, message: error } }
    return { ok: true as const, data }
  })
  if (!loaded.ok) {
    cache = null
    listeners.forEach((listener) => listener())
    return loaded
  }
  const lists: Partial<Record<CollectionName, DemoRecord[]>> = {}
  for (const name of Object.keys(loaded.data.collections) as CollectionName[]) {
    const rows = api.listAll(actor, name)
    lists[name] = mode === 'empty' ? [] : rows
  }
  cache = { actorId: actor.id, db: loaded.data, lists, forbidden: null }
  listeners.forEach((listener) => listener())
  return { ok: true, data: cache }
}

export function cachedList(actor: Actor, collection: CollectionName): DemoRecord[] {
  if (cache && cache.actorId === actor.id) return cache.lists[collection] ?? []
  return api.listAll(actor, collection)
}

export function cachedRecord(actor: Actor, collection: CollectionName, id: string): ApiResult<DemoRecord> {
  if (getQaMode() === 'forbidden') return { ok: false, error: { status: 403, message: 'This workspace is forbidden for the current QA simulation.' } }
  return api.getRecord(actor, collection, id, { recordDenial: false })
}

export function cachedDb(): DemoDb {
  return cache?.db ?? loadDb()
}

export function cachedClock(actor: Actor) {
  return api.clockSnapshot(actor)
}

export function cachedQueue(actor: Actor) {
  const rows = governance.approvalQueue(actor)
  return getQaMode() === 'empty' ? [] : rows
}

export function cachedHistory(actor: Actor) {
  const rows = governance.decisionHistory(actor)
  return getQaMode() === 'empty' ? [] : rows
}
