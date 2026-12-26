import { createContext, useContext } from 'react'

export type ThemeMode = 'light' | 'dark'

export type UiContextValue = {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  mobilePreview: boolean
  setMobilePreview: (value: boolean) => void
}

export const UiContext = createContext<UiContextValue | null>(null)

export function useUi(): UiContextValue {
  const value = useContext(UiContext)
  if (!value) throw new Error('UI context missing')
  return value
}

export const MOBILE_ACTORS = ['employee', 'housekeeping_staff', 'facility_technician'] as const

export function isMobileActor(actorId: string): boolean {
  return (MOBILE_ACTORS as readonly string[]).includes(actorId)
}
