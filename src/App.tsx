import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layout/AppShell'
import { CompanySetupPage, ModuleConfigPage, ReportsPage } from './pages/CompanyPages'
import { DashboardPage } from './pages/DashboardPage'
import { ModuleCreatePage, ModuleDetailRoute, ModuleEditPage, ModuleListPage } from './pages/ModulePages'
import {
  ClockPage,
  CorrectionQueuePage,
  CorrectionRequestPage,
  CorrectionReviewPage,
  InboxPage,
  MyAttendancePage,
  ProfilePage,
  SchedulePage,
  ShiftsRostersPage,
  TeamAttendancePage,
  TeamReportsPage,
  VerificationQueuePage,
  WorkloadPage,
  WorkforceReportsPage,
} from './pages/WorkforcePages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/company" element={<CompanySetupPage />} />
          <Route path="/modules" element={<ModuleConfigPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/shifts" element={<ShiftsRostersPage />} />
          <Route path="/clock" element={<ClockPage />} />
          <Route path="/attendance" element={<MyAttendancePage />} />
          <Route path="/attendance/correct" element={<CorrectionRequestPage />} />
          <Route path="/corrections" element={<CorrectionQueuePage />} />
          <Route path="/corrections/:id" element={<CorrectionReviewPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/team-attendance" element={<TeamAttendancePage />} />
          <Route path="/verification" element={<VerificationQueuePage />} />
          <Route path="/workload" element={<WorkloadPage />} />
          <Route path="/workforce-reports" element={<WorkforceReportsPage />} />
          <Route path="/team-reports" element={<TeamReportsPage />} />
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
