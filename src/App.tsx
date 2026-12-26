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
import {
  DispatchBoardPage,
  DispatchWorkOrderPage,
  ExecuteCleaningPage,
  ExecuteWorkOrderPage,
  FacReportsPage,
  FacWorkloadPage,
  HandoverPage,
  HkReportsPage,
  HkWorkloadPage,
  InspectRoomPage,
  InspectionQueuePage,
  MyWorkOrdersPage,
  RoomBoardPage,
  ScanAssetPage,
  SlaMonitorPage,
  TodayRoomsPage,
  TriageQueuePage,
  TriageRequestPage,
  VerifyQueuePage,
  VerifyWorkOrderPage,
} from './pages/OperationsPages'
import { ApprovalDecisionPage, ApprovalQueuePage, DecisionHistoryPage } from './pages/ApprovalPages'
import { MeetingActionsPage, MeetingCalendarPage, MeetingCreatePage, MeetingDetailPage } from './pages/MeetingPages'
import { SiteAttendancePage, SiteFacilityPage, SiteHousekeepingPage, SiteReportsPage, SiteTasksPage, SiteWorkforcePage } from './pages/SitePages'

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
          <Route path="/hk/rooms" element={<TodayRoomsPage />} />
          <Route path="/hk/rooms/:id" element={<ExecuteCleaningPage />} />
          <Route path="/hk/handover" element={<HandoverPage />} />
          <Route path="/hk/board" element={<RoomBoardPage />} />
          <Route path="/hk/inspect" element={<InspectionQueuePage />} />
          <Route path="/hk/inspect/:id" element={<InspectRoomPage />} />
          <Route path="/hk/workload" element={<HkWorkloadPage />} />
          <Route path="/hk/reports" element={<HkReportsPage />} />
          <Route path="/fac/work" element={<MyWorkOrdersPage />} />
          <Route path="/fac/work/:id" element={<ExecuteWorkOrderPage />} />
          <Route path="/fac/scan" element={<ScanAssetPage />} />
          <Route path="/fac/triage" element={<TriageQueuePage />} />
          <Route path="/fac/triage/:id" element={<TriageRequestPage />} />
          <Route path="/fac/dispatch" element={<DispatchBoardPage />} />
          <Route path="/fac/dispatch/:id" element={<DispatchWorkOrderPage />} />
          <Route path="/fac/verify" element={<VerifyQueuePage />} />
          <Route path="/fac/verify/:id" element={<VerifyWorkOrderPage />} />
          <Route path="/fac/sla" element={<SlaMonitorPage />} />
          <Route path="/fac/workload" element={<FacWorkloadPage />} />
          <Route path="/fac/reports" element={<FacReportsPage />} />
          <Route path="/site/workforce" element={<SiteWorkforcePage />} />
          <Route path="/site/attendance" element={<SiteAttendancePage />} />
          <Route path="/site/tasks" element={<SiteTasksPage />} />
          <Route path="/site/housekeeping" element={<SiteHousekeepingPage />} />
          <Route path="/site/facility" element={<SiteFacilityPage />} />
          <Route path="/site/reports" element={<SiteReportsPage />} />
          <Route path="/meetings" element={<MeetingCalendarPage />} />
          <Route path="/meetings/new" element={<MeetingCreatePage />} />
          <Route path="/meetings/actions" element={<MeetingActionsPage />} />
          <Route path="/meetings/:id" element={<MeetingDetailPage />} />
          <Route path="/approvals" element={<ApprovalQueuePage />} />
          <Route path="/approvals/history" element={<DecisionHistoryPage />} />
          <Route path="/approvals/:id" element={<ApprovalDecisionPage />} />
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
