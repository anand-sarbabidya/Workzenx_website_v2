import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ACTORS, getActor } from '../auth/actors'
import { loadActorId, loadDb, resetDb, saveActorId, subscribeDb } from '../store/db'
import { refreshCache } from '../services/api/cache'
import { clearOfflineQueue } from '../store/offline'
import { subscribeQaMode } from '../services/api/modes'
import type { ActorId } from '../types/domain'
import { AppContext, type AppContextValue } from './actorContext'

export function AppProvider({ children }: { children: ReactNode }) {
  const [actorId, setActorIdState] = useState<ActorId>(() => {
    const stored = loadActorId()
    return ACTORS.some((actor) => actor.id === stored) ? (stored as ActorId) : 'company_admin'
  })
  const [revision, setRevision] = useState(0)
  const [cache, setCache] = useState({ key: '', forbidden: null as string | null })
  const cacheKey = `${actorId}:${revision}`

  useEffect(() => {
    loadDb()
    const bump = () => setRevision((value) => value + 1)
    const stopDb = subscribeDb(bump)
    const stopQa = subscribeQaMode(bump)
    return () => {
      stopDb()
      stopQa()
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    refreshCache(getActor(actorId)).then((result) => {
      if (cancelled) return
      setCache({ key: `${actorId}:${revision}`, forbidden: result.ok ? null : result.error.message })
    })
    return () => { cancelled = true }
  }, [actorId, revision])

  const cacheReady = cache.key === cacheKey
  const forbidden = cacheReady ? cache.forbidden : null

  const value = useMemo<AppContextValue>(
    () => ({
      actor: getActor(actorId),
      revision,
      cacheReady,
      forbidden,
      setActorId: (id) => {
        saveActorId(id)
        setActorIdState(id)
      },
      resetDemo: () => {
        clearOfflineQueue()
        resetDb()
      },
    }),
    [actorId, revision, cacheReady, forbidden],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
