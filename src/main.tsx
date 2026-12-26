import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider, App as AntApp } from 'antd'
import App from './App'
import { AppProvider } from './context/AppContext'
import { workzenTheme } from './theme'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider theme={workzenTheme}>
      <AntApp>
        <AppProvider>
          <App />
        </AppProvider>
      </AntApp>
    </ConfigProvider>
  </StrictMode>,
)
