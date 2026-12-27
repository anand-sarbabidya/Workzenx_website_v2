import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ACTORS, getActor } from '../auth/actors'
import { currentScenario, getStorageError, loadActorId, loadDb, loadSession, resetDb, restoreScenario, saveActorId, saveSession, stashScenario, subscribeDb } from '../store/db'
import { firstAdminActor } from '../store/onboarding'
import { operationalActor } from '../store/invitations'
import { refreshCache } from '../services/api/cache'
import { clearOfflineQueue } from '../store/offline'
import { subscribeQaMode } from '../services/api/modes'
import { clearBusinessSelection, selectBusiness, subscribeContext } from '../store/context'
import type { Actor, ActorId, DemoScenario } from '../types/domain'
import { AppContext, type AppContextValue } from './actorContext'

function resolveActor(actorId: ActorId): Actor {
  const session = loadSession()
  if (session?.kind === 'first-admin') {
    const admin = firstAdminActor(loadDb(), session.adminId)
    if (admin) return admin
  }
  if (session?.kind === 'operational') {
    const operational = operationalActor(session.userId)
    if (operational) return operational
  }
  const base = getActor(actorId)
  if (base.id === 'system_super_admin' && currentScenario() === 'clean') {
    return { ...base, name: 'Amina Rahman', userId: 'user-amina' }
  }
  const fixture = loadDb().collections.workspaces.some((row) => row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
  if (fixture && ['housekeeping_supervisor', 'housekeeping_staff', 'facility_supervisor', 'facility_technician'].includes(base.id)) {
    return { ...base, siteIds: [...new Set([...base.siteIds, 'site-hbr'])] }
  }
  return base
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [actorId, setActorIdState] = useState<ActorId>(() => {
    const stored = loadActorId()
    return ACTORS.some((actor) => actor.id === stored) ? (stored as ActorId) : 'company_admin'
  })
  const [revision, setRevision] = useState(0)
  const [cache, setCache] = useState({ key: '', forbidden: null as string | null })
  const actor = useMemo(() => {
    void revision
    return resolveActor(actorId)
  }, [actorId, revision])
  const cacheKey = `${actor.id}:${actor.userId}:${revision}`

  useEffect(() => {
    loadDb()
    const bump = () => setRevision((value) => value + 1)
    const stopDb = subscribeDb(bump)
    const stopQa = subscribeQaMode(bump)
    const stopContext = subscribeContext(bump)
    return () => {
      stopDb()
      stopQa()
      stopContext()
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    refreshCache(actor).then((result) => {
      if (cancelled) return
      setCache({ key: `${actor.id}:${actor.userId}:${revision}`, forbidden: result.ok ? null : result.error.message })
    })
    return () => { cancelled = true }
  }, [actor, revision])

  const cacheScope = `${actor.id}:${actor.userId}:`
  const cacheReady = cache.key === cacheKey || cache.key.startsWith(cacheScope)
  const forbidden = cache.key.startsWith(cacheScope) ? cache.forbidden : null
  const storageError = getStorageError()
  const scenario = storageError ? 'harborline' : currentScenario()

  const value = useMemo<AppContextValue>(
    () => ({
      actor,
      revision,
      cacheReady,
      forbidden,
      storageError,
      scenario,
      setActorId: (id) => {
        saveSession(null)
        saveActorId(id)
        setActorIdState(id)
      },
      resetDemo: () => {
        const scenarioNow = currentScenario()
        clearOfflineQueue()
        clearBusinessSelection()
        saveSession(null)
        resetDb()
        if (scenarioNow === 'harbor') {
          saveSession({ kind: 'first-admin', adminId: 'admin-nadia', tenantId: 'tnt-2001' })
          saveActorId('first_admin')
          setActorIdState('first_admin')
          const admin = firstAdminActor(loadDb(), 'admin-nadia')
          if (admin) selectBusiness(admin, 'bus-2001')
        }
      },
      startScenario: (next: DemoScenario) => {
        clearOfflineQueue()
        clearBusinessSelection()
        saveSession(null)
        stashScenario(currentScenario())
        if (!restoreScenario(next)) resetDb(next)
        if (next === 'clean') {
          saveActorId('system_super_admin')
          setActorIdState('system_super_admin')
        }
        if (next === 'harbor') {
          saveSession({ kind: 'first-admin', adminId: 'admin-nadia', tenantId: 'tnt-2001' })
          saveActorId('first_admin')
          setActorIdState('first_admin')
          const admin = firstAdminActor(loadDb(), 'admin-nadia')
          if (admin) selectBusiness(admin, 'bus-2001')
        }
      },
      enterFirstAdmin: () => setRevision((value) => value + 1),
    }),
    [actor, revision, cacheReady, forbidden, storageError, scenario],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
