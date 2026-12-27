export type ActorId =
  | 'system_super_admin'
  | 'company_admin'
  | 'site_manager'
  | 'hr_admin'
  | 'employee'
  | 'team_leader'
  | 'housekeeping_staff'
  | 'housekeeping_supervisor'
  | 'facility_technician'
  | 'facility_supervisor'
  | 'meeting_organizer'
  | 'approver'
  | 'integration_admin'
  | 'security_admin'
  | 'first_admin'

export type ScopeType =
  | 'SYSTEM'
  | 'COMPANY'
  | 'SITE'
  | 'COMPANY/SITE'
  | 'OWN'
  | 'TEAM/DEPARTMENT'
  | 'OWN/ASSIGNED'
  | 'DEPARTMENT/SITE'
  | 'OWN/TEAM'
  | 'CONFIGURED'
  | 'COMPANY/SYSTEM'

export type Actor = {
  id: ActorId
  name: string
  title: string
  purpose: string
  scope: ScopeType
  scopeMeaning: string
  userId: string
  employeeId: string | null
  companyId: string | null
  siteIds: string[]
  departmentId: string | null
  teamId: string | null
  permissions: string[]
}

export type RecordBase = {
  id: string
  companyId: string | null
  siteId?: string | null
  departmentId?: string | null
  teamId?: string | null
  createdAt: string
  updatedAt: string
  createdBy: string
  version: number
  status: string
}

export type Attachment = {
  id: string
  name: string
  size: number
  mime: string
  uploadedBy: string
  uploadedAt: string
  scanStatus: 'CLEAN' | 'PENDING' | 'BLOCKED'
}

export type ActivityEntry = {
  id: string
  at: string
  actorId: string
  actorName: string
  action: string
  comment?: string
  delta?: string
}

export type WorkflowEntry = {
  id: string
  at: string
  actorName: string
  action: string
  from: string
  to: string
  comment?: string
}

export type RelatedLink = {
  collection: string
  id: string
  label: string
  ref: string
}

export type DemoRecord = RecordBase & {
  ref: string
  title: string
  [key: string]: unknown
}

export type CollectionName =
  | 'tenants'
  | 'plans'
  | 'subscriptions'
  | 'catalogModules'
  | 'platformUsers'
  | 'healthServices'
  | 'featureFlags'
  | 'companies'
  | 'sites'
  | 'locations'
  | 'departments'
  | 'teams'
  | 'employees'
  | 'users'
  | 'roles'
  | 'moduleConfigs'
  | 'approvalRules'
  | 'integrations'
  | 'webhooks'
  | 'integrationEvents'
  | 'tasks'
  | 'serviceRequests'
  | 'workOrders'
  | 'rooms'
  | 'housekeepingAssignments'
  | 'assets'
  | 'meetings'
  | 'approvals'
  | 'auditEvents'
  | 'sessions'
  | 'devices'
  | 'securityEvents'
  | 'deniedActions'
  | 'syncConflicts'
  | 'attendanceEvents'
  | 'shifts'
  | 'rosters'
  | 'attendancePolicies'
  | 'attendanceRecords'
  | 'attendanceCorrections'
  | 'leaveRequests'
  | 'notifications'
  | 'lostFound'
  | 'handovers'
  | 'consumables'
  | 'slaPolicies'
  | 'pmPlans'
  | 'apiClients'
  | 'fieldMappings'
  | 'syncRules'
  | 'announcements'
  | 'notificationTemplates'
  | 'deliveryLogs'
  | 'notificationPreferences'
  | 'checklistTemplates'
  | 'entitlements'
  | 'invitations'
  | 'tenantAdmins'
  | 'businesses'
  | 'memberships'
  | 'workspaces'
  | 'legalEntities'
  | 'workspaceTemplates'
  | 'workspaceDrafts'
  | 'properties'
  | 'accommodationTypes'
  | 'roomTypes'
  | 'occupancyCapacities'
  | 'amenities'
  | 'amenityAssignments'
  | 'ratePlans'
  | 'rateSchedules'
  | 'ratePackages'
  | 'sellLimits'
  | 'stayRestrictions'
  | 'reservationPolicies'
  | 'groupPolicies'
  | 'propertyPolicies'
  | 'configurationExceptions'
  | 'housekeepingStatuses'
  | 'cleaningSchedules'
  | 'housekeepingPriorities'
  | 'roomRestrictions'
  | 'housekeepingEligibility'
  | 'chargeTypes'

export type DemoScenario = 'harborline' | 'clean' | 'harbor'

export type DemoDb = {
  schemaVersion: 9 | 10 | 11 | 12 | 13 | 14 | 15
  scenario?: DemoScenario
  migrationVersion?: number
  migrationDiagnostics?: string[]
  idempotency: Record<string, { fingerprint: string; result: unknown; createdAt: string }>
  collections: Record<CollectionName, DemoRecord[]>
}

export type WorkContext = {
  tenantId: string | null
  companyId: string | null
  legalEntityId: string | null
  businessId: string | null
  workspaceId: string | null
  userId: string
  membershipId: string | null
  allowedScopes: string[]
  contextVersion: number
}

export type ListQuery = {
  search?: string
  filters?: Record<string, unknown>
  page?: number
  pageSize?: number
  sortField?: string
  sortDir?: 'asc' | 'desc'
}

export type ApiError = {
  status: 403 | 404 | 409 | 422 | 500
  message: string
  fields?: Record<string, string>
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError }
