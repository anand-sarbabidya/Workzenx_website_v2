import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { UiContext, type ThemeMode, type UiContextValue } from './uiState'

const THEME_KEY = 'workzenx.ui.theme'
const MOBILE_KEY = 'workzenx.ui.mobile'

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
