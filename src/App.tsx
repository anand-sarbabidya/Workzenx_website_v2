import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Skeleton } from 'antd'
import { AppShell } from './layout/AppShell'
import { MissingView } from './components/ForbiddenView'

const DashboardPage = lazy(() => import('./pages/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const CompanySetupPage = lazy(() => import('./pages/CompanyPages').then((module) => ({ default: module.CompanySetupPage })))
const ModuleConfigPage = lazy(() => import('./pages/CompanyPages').then((module) => ({ default: module.ModuleConfigPage })))
const ReportsSuitePage = lazy(() => import('./pages/ReportsSuitePage').then((module) => ({ default: module.ReportsSuitePage })))
const ModuleCreatePage = lazy(() => import('./pages/ModulePages').then((module) => ({ default: module.ModuleCreatePage })))
const ModuleDetailRoute = lazy(() => import('./pages/ModulePages').then((module) => ({ default: module.ModuleDetailRoute })))
const ModuleEditPage = lazy(() => import('./pages/ModulePages').then((module) => ({ default: module.ModuleEditPage })))
const ModuleListPage = lazy(() => import('./pages/ModulePages').then((module) => ({ default: module.ModuleListPage })))
const ApprovalRulesBuilderPage = lazy(() => import('./pages/AdminBuilderPages').then((module) => ({ default: module.ApprovalRulesBuilderPage })))
const ChecklistTemplateBuilderPage = lazy(() => import('./pages/AdminBuilderPages').then((module) => ({ default: module.ChecklistTemplateBuilderPage })))
const HousekeepingConfigurationPage = lazy(() => import('./pages/HousekeepingPages').then((module) => ({ default: module.HousekeepingConfigurationPage })))
const HotelChecklistPage = lazy(() => import('./pages/HousekeepingPages').then((module) => ({ default: module.HotelChecklistPage })))
const HousekeepingPersonnelPage = lazy(() => import('./pages/HousekeepingPages').then((module) => ({ default: module.HousekeepingPersonnelPage })))
const ChargeTypesPage = lazy(() => import('./pages/HousekeepingPages').then((module) => ({ default: module.ChargeTypesPage })))
const HotelReadinessPage = lazy(() => import('./pages/HousekeepingPages').then((module) => ({ default: module.HotelReadinessPage })))
const ReservationWorkspacePage = lazy(() => import('./pages/ReservationWorkspacePage').then((module) => ({ default: module.ReservationWorkspacePage })))
const AnnouncementsPage = lazy(() => import('./pages/CommunicationsPages').then((module) => ({ default: module.AnnouncementsPage })))
const DeliveryLogsPage = lazy(() => import('./pages/CommunicationsPages').then((module) => ({ default: module.DeliveryLogsPage })))
const InboxPage = lazy(() => import('./pages/CommunicationsPages').then((module) => ({ default: module.InboxPage })))
const PreferencesPage = lazy(() => import('./pages/CommunicationsPages').then((module) => ({ default: module.PreferencesPage })))
const TemplatesPage = lazy(() => import('./pages/CommunicationsPages').then((module) => ({ default: module.TemplatesPage })))
const ClockPage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.ClockPage })))
const CorrectionQueuePage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.CorrectionQueuePage })))
const CorrectionRequestPage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.CorrectionRequestPage })))
const CorrectionReviewPage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.CorrectionReviewPage })))
const MyAttendancePage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.MyAttendancePage })))
const ProfilePage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.ProfilePage })))
const SchedulePage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.SchedulePage })))
const ShiftsRostersPage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.ShiftsRostersPage })))
const TeamAttendancePage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.TeamAttendancePage })))
const VerificationQueuePage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.VerificationQueuePage })))
const WorkloadPage = lazy(() => import('./pages/WorkforcePages').then((module) => ({ default: module.WorkloadPage })))
const DispatchBoardPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.DispatchBoardPage })))
const DispatchWorkOrderPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.DispatchWorkOrderPage })))
const ExecuteCleaningPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.ExecuteCleaningPage })))
const ExecuteWorkOrderPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.ExecuteWorkOrderPage })))
const FacWorkloadPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.FacWorkloadPage })))
const HandoverPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.HandoverPage })))
const HkWorkloadPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.HkWorkloadPage })))
const InspectRoomPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.InspectRoomPage })))
const InspectionQueuePage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.InspectionQueuePage })))
const MyWorkOrdersPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.MyWorkOrdersPage })))
const RoomBoardPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.RoomBoardPage })))
const ScanAssetPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.ScanAssetPage })))
const SlaMonitorPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.SlaMonitorPage })))
const TodayRoomsPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.TodayRoomsPage })))
const TriageQueuePage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.TriageQueuePage })))
const TriageRequestPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.TriageRequestPage })))
const VerifyQueuePage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.VerifyQueuePage })))
const VerifyWorkOrderPage = lazy(() => import('./pages/OperationsPages').then((module) => ({ default: module.VerifyWorkOrderPage })))
const ApprovalDecisionPage = lazy(() => import('./pages/ApprovalPages').then((module) => ({ default: module.ApprovalDecisionPage })))
const ApprovalQueuePage = lazy(() => import('./pages/ApprovalPages').then((module) => ({ default: module.ApprovalQueuePage })))
const DecisionHistoryPage = lazy(() => import('./pages/ApprovalPages').then((module) => ({ default: module.DecisionHistoryPage })))
const MobileMePage = lazy(() => import('./pages/MobileMePage').then((module) => ({ default: module.MobileMePage })))
const MeetingActionsPage = lazy(() => import('./pages/MeetingPages').then((module) => ({ default: module.MeetingActionsPage })))
const MeetingCalendarPage = lazy(() => import('./pages/MeetingPages').then((module) => ({ default: module.MeetingCalendarPage })))
const MeetingCreatePage = lazy(() => import('./pages/MeetingPages').then((module) => ({ default: module.MeetingCreatePage })))
const MeetingDetailPage = lazy(() => import('./pages/MeetingPages').then((module) => ({ default: module.MeetingDetailPage })))
const SiteAttendancePage = lazy(() => import('./pages/SitePages').then((module) => ({ default: module.SiteAttendancePage })))
const SiteFacilityPage = lazy(() => import('./pages/SitePages').then((module) => ({ default: module.SiteFacilityPage })))
const SiteHousekeepingPage = lazy(() => import('./pages/SitePages').then((module) => ({ default: module.SiteHousekeepingPage })))
const PropertySetupPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.PropertySetupPage })))
const HotelSetupPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.HotelSetupPage })))
const BusinessDatePage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.BusinessDatePage })))
const HotelLocationsPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.HotelLocationsPage })))
const AccommodationPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.AccommodationPage })))
const RoomTypesPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.RoomTypesPage })))
const CapacityPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.CapacityPage })))
const HotelRoomsPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.HotelRoomsPage })))
const HotelRoomDetailPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.HotelRoomDetailPage })))
const AmenitiesPage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.AmenitiesPage })))
const RatePlansPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.RatePlansPage })))
const RatePlanDetailPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.RatePlanDetailPage })))
const AvailabilityPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.AvailabilityPage })))
const ExceptionsPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.ExceptionsPage })))
const ReservationPolicyPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.ReservationPolicyPage })))
const GroupPolicyPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.GroupPolicyPage })))
const PropertyPolicyPage = lazy(() => import('./pages/CommercialPages').then((module) => ({ default: module.PropertyPolicyPage })))
const RatesCalendarPage = lazy(() => import('./pages/RatesCalendar').then((module) => ({ default: module.RatesCalendarPage })))
const PeoplePage = lazy(() => import('./pages/HotelPages').then((module) => ({ default: module.PeoplePage })))
const SiteTasksPage = lazy(() => import('./pages/SitePages').then((module) => ({ default: module.SiteTasksPage })))
const SiteWorkforcePage = lazy(() => import('./pages/SitePages').then((module) => ({ default: module.SiteWorkforcePage })))
const ApiClientsPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.ApiClientsPage })))
const ApiUsagePage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.ApiUsagePage })))
const ConnectedAppsPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.ConnectedAppsPage })))
const EventLogsPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.EventLogsPage })))
const IntegrationDetailPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.IntegrationDetailPage })))
const IntegrationWizardPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.IntegrationWizardPage })))
const MappingsPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.MappingsPage })))
const SyncRulesPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.SyncRulesPage })))
const WebhookCreatePage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.WebhookCreatePage })))
const WebhookDetailPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.WebhookDetailPage })))
const WebhookEditPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.WebhookEditPage })))
const WebhooksPage = lazy(() => import('./pages/ConnectPages').then((module) => ({ default: module.WebhooksPage })))
const AuditTrailPage = lazy(() => import('./pages/SecurityPages').then((module) => ({ default: module.AuditTrailPage })))
const RegisterCustomerPage = lazy(() => import('./pages/PlatformPages').then((module) => ({ default: module.RegisterCustomerPage })))
const InvitationInboxPage = lazy(() => import('./pages/PlatformPages').then((module) => ({ default: module.InvitationInboxPage })))
const AcceptInvitationPage = lazy(() => import('./pages/OnboardingPages').then((module) => ({ default: module.AcceptInvitationPage })))
const SignInPage = lazy(() => import('./pages/OnboardingPages').then((module) => ({ default: module.SignInPage })))
const AdminReadyPage = lazy(() => import('./pages/OnboardingPages').then((module) => ({ default: module.AdminReadyPage })))
const CompanyOverviewPage = lazy(() => import('./pages/OrganizationPages').then((module) => ({ default: module.CompanyOverviewPage })))
const BusinessListPage = lazy(() => import('./pages/OrganizationPages').then((module) => ({ default: module.BusinessListPage })))
const BusinessCreatePage = lazy(() => import('./pages/OrganizationPages').then((module) => ({ default: module.BusinessCreatePage })))
const BusinessDetailPage = lazy(() => import('./pages/OrganizationPages').then((module) => ({ default: module.BusinessDetailPage })))
const OrganizationExplorerPage = lazy(() => import('./pages/OrganizationPages').then((module) => ({ default: module.OrganizationExplorerPage })))
const HarborSitePage = lazy(() => import('./pages/OrganizationPages').then((module) => ({ default: module.HarborSitePage })))
const WorkspaceSetupPage = lazy(() => import('./pages/SolutionPages').then((module) => ({ default: module.WorkspaceSetupPage })))
const SolutionBuilderPage = lazy(() => import('./pages/SolutionPages').then((module) => ({ default: module.SolutionBuilderPage })))
const PlatformTemplatesPage = lazy(() => import('./pages/SolutionPages').then((module) => ({ default: module.PlatformTemplatesPage })))
const ModuleHealthPage = lazy(() => import('./pages/AccessPages').then((module) => ({ default: module.ModuleHealthPage })))
const RolesAccessPage = lazy(() => import('./pages/AccessPages').then((module) => ({ default: module.RolesAccessPage })))
const AttendanceSetupPage = lazy(() => import('./pages/AccessPages').then((module) => ({ default: module.AttendanceSetupPage })))
const ReadinessPage = lazy(() => import('./pages/AccessPages').then((module) => ({ default: module.ReadinessPage })))
const OperationalUsersPage = lazy(() => import('./pages/AccessPages').then((module) => ({ default: module.OperationalUsersPage })))

function RouteFallback() {
  return <Skeleton active paragraph={{ rows: 8 }} />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/invite/:token" element={<AcceptInvitationPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route element={<AppShell />}>
            <Route path="/m/tenants/register" element={<RegisterCustomerPage />} />
            <Route path="/platform/invitations" element={<InvitationInboxPage />} />
            <Route path="/onboarding/ready" element={<AdminReadyPage />} />
            <Route path="/" element={<DashboardPage />} />
            <Route path="/company" element={<CompanySetupPage />} />
            <Route path="/company/overview" element={<CompanyOverviewPage />} />
            <Route path="/businesses" element={<BusinessListPage />} />
            <Route path="/businesses/new" element={<BusinessCreatePage />} />
            <Route path="/businesses/:id/setup" element={<WorkspaceSetupPage />} />
            <Route path="/businesses/:id/builder" element={<SolutionBuilderPage />} />
            <Route path="/solution" element={<SolutionBuilderPage />} />
            <Route path="/platform/templates" element={<PlatformTemplatesPage />} />
            <Route path="/businesses/:id" element={<BusinessDetailPage />} />
            <Route path="/organization" element={<OrganizationExplorerPage />} />
            <Route path="/organization/people" element={<PeoplePage />} />
            <Route path="/hotel/properties" element={<PropertySetupPage />} />
            <Route path="/hotel/setup" element={<HotelSetupPage />} />
            <Route path="/hotel/business-date" element={<BusinessDatePage />} />
            <Route path="/hotel/locations" element={<HotelLocationsPage />} />
            <Route path="/hotel/accommodation" element={<AccommodationPage />} />
            <Route path="/hotel/room-types" element={<RoomTypesPage />} />
            <Route path="/hotel/room-types/:id/capacity" element={<CapacityPage />} />
            <Route path="/hotel/rooms" element={<HotelRoomsPage />} />
            <Route path="/hotel/rooms/:id" element={<HotelRoomDetailPage />} />
            <Route path="/hotel/amenities" element={<AmenitiesPage />} />
            <Route path="/hotel/rate-plans" element={<RatePlansPage />} />
            <Route path="/hotel/rate-plans/:id" element={<RatePlanDetailPage />} />
            <Route path="/hotel/availability" element={<AvailabilityPage />} />
            <Route path="/hotel/exceptions" element={<ExceptionsPage />} />
            <Route path="/hotel/reservation-policies" element={<ReservationPolicyPage />} />
            <Route path="/hotel/group-policy" element={<GroupPolicyPage />} />
            <Route path="/hotel/property-policies" element={<PropertyPolicyPage />} />
            <Route path="/hotel/rates" element={<RatesCalendarPage />} />
            <Route path="/hotel/readiness" element={<HotelReadinessPage />} />
            <Route path="/reservations" element={<ReservationWorkspacePage />} />
            <Route path="/hk/configuration" element={<HousekeepingConfigurationPage />} />
            <Route path="/hk/checklists" element={<HotelChecklistPage />} />
            <Route path="/hk/personnel" element={<HousekeepingPersonnelPage />} />
            <Route path="/folio/charge-types" element={<ChargeTypesPage />} />
            <Route path="/organization/sites/new" element={<HarborSitePage />} />
            <Route path="/modules" element={<ModuleConfigPage />} />
            <Route path="/modules/health" element={<ModuleHealthPage />} />
            <Route path="/m/roles" element={<RolesAccessPage />} />
            <Route path="/attendance/policies" element={<AttendanceSetupPage />} />
            <Route path="/attendance/employees" element={<AttendanceSetupPage />} />
            <Route path="/readiness" element={<ReadinessPage />} />
            <Route path="/users/operational" element={<OperationalUsersPage />} />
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
            <Route path="/admin/audit" element={<AuditTrailPage />} />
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
            <Route path="*" element={<MissingView />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
