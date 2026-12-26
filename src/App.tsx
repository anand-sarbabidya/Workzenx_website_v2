import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layout/AppShell'
import { CompanySetupPage, ModuleConfigPage, ReportsPage } from './pages/CompanyPages'
import { DashboardPage } from './pages/DashboardPage'
import { ModuleCreatePage, ModuleDetailRoute, ModuleEditPage, ModuleListPage } from './pages/ModulePages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/company" element={<CompanySetupPage />} />
          <Route path="/modules" element={<ModuleConfigPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/m/:moduleKey" element={<ModuleListPage />} />
          <Route path="/m/:moduleKey/new" element={<ModuleCreatePage />} />
          <Route path="/m/:moduleKey/:id" element={<ModuleDetailRoute />} />
          <Route path="/m/:moduleKey/:id/edit" element={<ModuleEditPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
