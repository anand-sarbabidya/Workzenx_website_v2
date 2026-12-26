import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ACTORS, getActor } from '../auth/actors'
import { loadActorId, loadDb, resetDb, saveActorId, subscribeDb } from '../store/db'
import type { Actor, ActorId } from '../types/domain'

type AppContextValue = {
  actor: Actor
  setActorId: (id: ActorId) => void
  revision: number
  resetDemo: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [actorId, setActorIdState] = useState<ActorId>(() => {
    const stored = loadActorId()
    return ACTORS.some((actor) => actor.id === stored) ? (stored as ActorId) : 'company_admin'
  })
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    loadDb()
    return subscribeDb(() => setRevision((value) => value + 1))
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      actor: getActor(actorId),
      revision,
      setActorId: (id) => {
        saveActorId(id)
        setActorIdState(id)
      },
      resetDemo: () => {
        resetDb()
      },
    }),
    [actorId, revision],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useActor(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('App context missing')
  return value
}
