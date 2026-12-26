import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ACTORS, getActor } from '../auth/actors'
import { loadActorId, loadDb, resetDb, saveActorId, subscribeDb } from '../store/db'
import { refreshCache } from '../services/api/cache'
import { clearOfflineQueue } from '../store/offline'
import { subscribeQaMode } from '../services/api/modes'
import type { Actor, ActorId } from '../types/domain'

type AppContextValue = {
  actor: Actor
  setActorId: (id: ActorId) => void
  revision: number
  cacheReady: boolean
  forbidden: string | null
  resetDemo: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [actorId, setActorIdState] = useState<ActorId>(() => {
    const stored = loadActorId()
    return ACTORS.some((actor) => actor.id === stored) ? (stored as ActorId) : 'company_admin'
  })
  const [revision, setRevision] = useState(0)
  const [cacheReady, setCacheReady] = useState(false)
  const [forbidden, setForbidden] = useState<string | null>(null)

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
    setCacheReady(false)
    refreshCache(getActor(actorId)).then((result) => {
      if (cancelled) return
      setForbidden(result.ok ? null : result.error.message)
      setCacheReady(true)
    })
    return () => { cancelled = true }
  }, [actorId, revision])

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

export function useActor(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('App context missing')
  return value
}
