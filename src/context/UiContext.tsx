import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type ThemeMode = 'light' | 'dark'

type UiContextValue = {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  mobilePreview: boolean
  setMobilePreview: (value: boolean) => void
}

const THEME_KEY = 'workzenx.ui.theme'
const MOBILE_KEY = 'workzenx.ui.mobile'

const UiContext = createContext<UiContextValue | null>(null)

export function UiProvider({ children }: { children: ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light')
  const [mobilePreview, setMobilePreviewState] = useState(() => localStorage.getItem(MOBILE_KEY) === '1')

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode
    localStorage.setItem(THEME_KEY, themeMode)
  }, [themeMode])

  useEffect(() => {
    localStorage.setItem(MOBILE_KEY, mobilePreview ? '1' : '0')
  }, [mobilePreview])

  const value = useMemo<UiContextValue>(() => ({
    themeMode,
    mobilePreview,
    setThemeMode: setThemeModeState,
    setMobilePreview: setMobilePreviewState,
  }), [themeMode, mobilePreview])

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>
}

export function useUi(): UiContextValue {
  const value = useContext(UiContext)
  if (!value) throw new Error('UI context missing')
  return value
}

export const MOBILE_ACTORS = ['employee', 'housekeeping_staff', 'facility_technician'] as const

export function isMobileActor(actorId: string): boolean {
  return (MOBILE_ACTORS as readonly string[]).includes(actorId)
}
