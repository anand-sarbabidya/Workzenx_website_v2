import { ConfigProvider, App as AntApp, theme } from 'antd'
import App from './App'
import { AppProvider } from './context/AppContext'
import { UiProvider } from './context/UiContext'
import { useUi } from './context/uiState'
import { darkTheme, lightTheme } from './theme'
import { MessageBinder } from './ui/MessageBinder'

function ThemedApp() {
  const { themeMode } = useUi()
  return (
    <ConfigProvider theme={{ ...(themeMode === 'dark' ? darkTheme : lightTheme), algorithm: themeMode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm }}>
      <AntApp>
        <MessageBinder />
        <AppProvider>
          <App />
        </AppProvider>
      </AntApp>
    </ConfigProvider>
  )
}

export function Root() {
  return (
    <UiProvider>
      <ThemedApp />
    </UiProvider>
  )
}
