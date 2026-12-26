import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layout/AppShell'
import { CompanySetupPage, ModuleConfigPage } from './pages/CompanyPages'
import { ReportsSuitePage } from './pages/ReportsSuitePage'
import { DashboardPage } from './pages/DashboardPage'
import { ModuleCreatePage, ModuleDetailRoute, ModuleEditPage, ModuleListPage } from './pages/ModulePages'
import { ApprovalRulesBuilderPage, ChecklistTemplateBuilderPage } from './pages/AdminBuilderPages'
import { AnnouncementsPage, DeliveryLogsPage, InboxPage, PreferencesPage, TemplatesPage } from './pages/CommunicationsPages'
import {
  ClockPage,
  CorrectionQueuePage,
  CorrectionRequestPage,
  CorrectionReviewPage,
  MyAttendancePage,
  ProfilePage,
  SchedulePage,
  ShiftsRostersPage,
  TeamAttendancePage,
  VerificationQueuePage,
  WorkloadPage,
} from './pages/WorkforcePages'
import {
  DispatchBoardPage,
  DispatchWorkOrderPage,
  ExecuteCleaningPage,
  ExecuteWorkOrderPage,
  FacWorkloadPage,
  HandoverPage,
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
import { MobileMePage } from './pages/MobileMePage'
import { MeetingActionsPage, MeetingCalendarPage, MeetingCreatePage, MeetingDetailPage } from './pages/MeetingPages'
import { SiteAttendancePage, SiteFacilityPage, SiteHousekeepingPage, SiteTasksPage, SiteWorkforcePage } from './pages/SitePages'
import {
  ApiClientsPage,
  ApiUsagePage,
  ConnectedAppsPage,
  EventLogsPage,
  IntegrationDetailPage,
  IntegrationWizardPage,
  MappingsPage,
  SyncRulesPage,
  WebhookCreatePage,
  WebhookDetailPage,
  WebhookEditPage,
  WebhooksPage,
} from './pages/ConnectPages'
import { AuditTrailPage } from './pages/SecurityPages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/company" element={<CompanySetupPage />} />
          <Route path="/modules" element={<ModuleConfigPage />} />
          <Route path="/reports" element={<ReportsSuitePage />} />
          <Route path="/shifts" element={<ShiftsRostersPage />} />
          <Route path="/clock" element={<ClockPage />} />
          <Route path="/attendance" element={<MyAttendancePage />} />
          <Route path="/attendance/correct" element={<CorrectionRequestPage />} />
          <Route path="/corrections" element={<CorrectionQueuePage />} />
          <Route path="/corrections/:id" element={<CorrectionReviewPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/communications/announcements" element={<AnnouncementsPage />} />
          <Route path="/communications/templates" element={<TemplatesPage />} />
          <Route path="/communications/delivery" element={<DeliveryLogsPage />} />
          <Route path="/communications/preferences" element={<PreferencesPage />} />
          <Route path="/admin/approval-rules" element={<ApprovalRulesBuilderPage />} />
          <Route path="/admin/checklists" element={<ChecklistTemplateBuilderPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/me" element={<MobileMePage />} />
          <Route path="/team-attendance" element={<TeamAttendancePage />} />
          <Route path="/verification" element={<VerificationQueuePage />} />
          <Route path="/workload" element={<WorkloadPage />} />
          <Route path="/workforce-reports" element={<Navigate to="/reports" replace />} />
          <Route path="/team-reports" element={<Navigate to="/reports" replace />} />
          <Route path="/hk/rooms" element={<TodayRoomsPage />} />
          <Route path="/hk/rooms/:id" element={<ExecuteCleaningPage />} />
          <Route path="/hk/handover" element={<HandoverPage />} />
          <Route path="/hk/board" element={<RoomBoardPage />} />
          <Route path="/hk/inspect" element={<InspectionQueuePage />} />
          <Route path="/hk/inspect/:id" element={<InspectRoomPage />} />
          <Route path="/hk/workload" element={<HkWorkloadPage />} />
          <Route path="/hk/reports" element={<Navigate to="/reports" replace />} />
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
          <Route path="/fac/reports" element={<Navigate to="/reports" replace />} />
          <Route path="/site/workforce" element={<SiteWorkforcePage />} />
          <Route path="/site/attendance" element={<SiteAttendancePage />} />
          <Route path="/site/tasks" element={<SiteTasksPage />} />
          <Route path="/site/housekeeping" element={<SiteHousekeepingPage />} />
          <Route path="/site/facility" element={<SiteFacilityPage />} />
          <Route path="/site/reports" element={<Navigate to="/reports" replace />} />
          <Route path="/meetings" element={<MeetingCalendarPage />} />
          <Route path="/meetings/new" element={<MeetingCreatePage />} />
          <Route path="/meetings/actions" element={<MeetingActionsPage />} />
          <Route path="/meetings/:id" element={<MeetingDetailPage />} />
          <Route path="/approvals" element={<ApprovalQueuePage />} />
          <Route path="/approvals/history" element={<DecisionHistoryPage />} />
          <Route path="/approvals/:id" element={<ApprovalDecisionPage />} />
          <Route path="/connect/apps" element={<ConnectedAppsPage />} />
          <Route path="/connect/apps/new" element={<IntegrationWizardPage />} />
          <Route path="/connect/apps/:id/edit" element={<IntegrationWizardPage />} />
          <Route path="/connect/apps/:id" element={<IntegrationDetailPage />} />
          <Route path="/connect/clients" element={<ApiClientsPage />} />
          <Route path="/connect/webhooks" element={<WebhooksPage />} />
          <Route path="/connect/webhooks/new" element={<WebhookCreatePage />} />
          <Route path="/connect/webhooks/:id/edit" element={<WebhookEditPage />} />
          <Route path="/connect/webhooks/:id" element={<WebhookDetailPage />} />
          <Route path="/connect/mappings" element={<MappingsPage />} />
          <Route path="/connect/rules" element={<SyncRulesPage />} />
          <Route path="/connect/events" element={<EventLogsPage />} />
          <Route path="/connect/usage" element={<ApiUsagePage />} />
          <Route path="/security/audit" element={<AuditTrailPage />} />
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
