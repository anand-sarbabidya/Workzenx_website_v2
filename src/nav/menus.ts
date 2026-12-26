import type { ActorId } from '../types/domain'

export type NavItem = {
  key: string
  label: string
  path: string
  permission?: string
}

export const MENUS: Record<ActorId, NavItem[]> = {
  system_super_admin: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'tenants', label: 'Tenant / company provisioning', path: '/m/tenants', permission: 'platform.tenant.manage' },
    { key: 'plans', label: 'Plans & subscriptions', path: '/m/plans', permission: 'platform.plan.manage' },
    { key: 'catalog', label: 'Module catalog', path: '/m/catalogModules', permission: 'platform.catalog.manage' },
    { key: 'platform-users', label: 'Platform users', path: '/m/platformUsers', permission: 'platform.user.manage' },
    { key: 'health', label: 'System health', path: '/m/healthServices', permission: 'platform.health.view' },
    { key: 'flags', label: 'Feature flags', path: '/m/featureFlags', permission: 'platform.flag.manage' },
    { key: 'integrations', label: 'Global integration monitoring', path: '/m/integrationEvents', permission: 'platform.integration.monitor' },
    { key: 'audit', label: 'Security / audit', path: '/m/auditEvents', permission: 'audit.view' },
  ],
  company_admin: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'company', label: 'Company setup', path: '/company', permission: 'core.tenant.configure' },
    { key: 'sites', label: 'Sites & location hierarchy', path: '/m/sites', permission: 'core.tenant.configure' },
    { key: 'users', label: 'Users', path: '/m/users', permission: 'core.user.manage' },
    { key: 'roles', label: 'Roles & permissions', path: '/m/roles', permission: 'core.role.manage' },
    { key: 'employees', label: 'Employees', path: '/m/employees', permission: 'workforce.employee.view' },
    { key: 'modules', label: 'Module configuration', path: '/modules', permission: 'core.module.configure' },
    { key: 'approvals', label: 'Approval rules', path: '/m/approvalRules', permission: 'approval.rule.manage' },
    { key: 'integrations', label: 'Integrations', path: '/m/integrations', permission: 'connect.integration.view' },
    { key: 'reports', label: 'Reports', path: '/reports', permission: 'report.company.view' },
    { key: 'audit', label: 'Audit', path: '/m/auditEvents', permission: 'audit.view' },
  ],
  site_manager: [
    { key: 'dashboard', label: 'Site dashboard', path: '/' },
    { key: 'employees', label: 'Workforce overview', path: '/m/employees' },
    { key: 'tasks', label: 'Task oversight', path: '/m/tasks' },
    { key: 'hk', label: 'Housekeeping readiness', path: '/m/housekeepingAssignments' },
    { key: 'fac', label: 'Facility SLA', path: '/m/workOrders' },
    { key: 'meetings', label: 'Meetings', path: '/m/meetings' },
    { key: 'approvals', label: 'Approvals', path: '/m/approvals' },
  ],
  hr_admin: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'employees', label: 'Employees', path: '/m/employees' },
  ],
  employee: [
    { key: 'dashboard', label: 'My Day', path: '/' },
    { key: 'tasks', label: 'My tasks', path: '/m/tasks' },
    { key: 'requests', label: 'Requests', path: '/m/serviceRequests' },
    { key: 'meetings', label: 'Meetings', path: '/m/meetings' },
  ],
  team_leader: [
    { key: 'dashboard', label: 'Team dashboard', path: '/' },
    { key: 'tasks', label: 'Task assignment', path: '/m/tasks' },
    { key: 'employees', label: 'Team', path: '/m/employees' },
    { key: 'meetings', label: 'Meetings', path: '/m/meetings' },
  ],
  housekeeping_staff: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'rooms', label: 'Today’s rooms', path: '/m/housekeepingAssignments' },
  ],
  housekeeping_supervisor: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'board', label: 'Room board', path: '/m/rooms' },
    { key: 'assign', label: 'Assignments', path: '/m/housekeepingAssignments' },
  ],
  facility_technician: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'wo', label: 'My work orders', path: '/m/workOrders' },
    { key: 'assets', label: 'Assets', path: '/m/assets' },
  ],
  facility_supervisor: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'triage', label: 'Service request triage', path: '/m/serviceRequests' },
    { key: 'wo', label: 'Work orders', path: '/m/workOrders' },
    { key: 'assets', label: 'Assets', path: '/m/assets' },
  ],
  meeting_organizer: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'meetings', label: 'Meetings', path: '/m/meetings' },
    { key: 'tasks', label: 'Action items', path: '/m/tasks' },
  ],
  approver: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'approvals', label: 'My approvals', path: '/m/approvals' },
  ],
  integration_admin: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'integrations', label: 'Connected apps', path: '/m/integrations' },
    { key: 'events', label: 'Event logs', path: '/m/integrationEvents' },
  ],
  security_admin: [
    { key: 'dashboard', label: 'Dashboard', path: '/' },
    { key: 'audit', label: 'Audit trail', path: '/m/auditEvents' },
    { key: 'sessions', label: 'Sessions', path: '/m/sessions' },
    { key: 'devices', label: 'Devices', path: '/m/devices' },
    { key: 'denied', label: 'Denied actions', path: '/m/deniedActions' },
    { key: 'sync', label: 'Mobile sync conflicts', path: '/m/syncConflicts' },
    { key: 'events', label: 'Security events', path: '/m/securityEvents' },
  ],
}
