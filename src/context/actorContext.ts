import { createContext, useContext } from 'react'
import type { Actor, ActorId, DemoScenario } from '../types/domain'

export type AppContextValue = {
  actor: Actor
  setActorId: (id: ActorId) => void
  revision: number
  cacheReady: boolean
  forbidden: string | null
  storageError: string | null
  scenario: DemoScenario
  resetDemo: () => void
  startScenario: (scenario: DemoScenario) => void
  enterFirstAdmin: () => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useActor(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('App context missing')
  return value
}
