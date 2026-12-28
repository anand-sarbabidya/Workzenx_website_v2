import type { CollectionName } from '../types/domain'
import { FORMS } from './forms'
import { LISTS } from './lists'
import type { FormSchema, ListSchema } from '../types/schema'

export type ModuleConfig = {
  collection: CollectionName
  list: ListSchema
  form?: FormSchema
  createPermission?: string
  editPermission?: string
}

export const MODULES: Record<string, ModuleConfig> = {
  tenants: { collection: 'tenants', list: LISTS.tenants, form: FORMS.tenant, createPermission: 'platform.tenant.manage', editPermission: 'platform.tenant.manage' },
  plans: { collection: 'plans', list: LISTS.plans, form: FORMS.plan, createPermission: 'platform.plan.manage', editPermission: 'platform.plan.manage' },
  subscriptions: { collection: 'subscriptions', list: LISTS.subscriptions },
  catalogModules: { collection: 'catalogModules', list: LISTS.catalogModules, form: FORMS.catalogModule, createPermission: 'platform.catalog.manage', editPermission: 'platform.catalog.manage' },
  platformUsers: { collection: 'platformUsers', list: LISTS.platformUsers, form: FORMS.platformUser, createPermission: 'platform.user.manage', editPermission: 'platform.user.manage' },
  healthServices: { collection: 'healthServices', list: LISTS.healthServices },
  featureFlags: { collection: 'featureFlags', list: LISTS.featureFlags, form: FORMS.featureFlag, createPermission: 'platform.flag.manage', editPermission: 'platform.flag.manage' },
  integrationEvents: { collection: 'integrationEvents', list: LISTS.integrationEvents },
  sites: { collection: 'sites', list: LISTS.sites, form: FORMS.site, createPermission: 'core.tenant.configure', editPermission: 'core.tenant.configure' },
  users: { collection: 'users', list: LISTS.users, form: FORMS.user, createPermission: 'core.user.create', editPermission: 'core.user.manage' },
  roles: { collection: 'roles', list: LISTS.roles, form: FORMS.role, createPermission: 'core.role.manage', editPermission: 'core.role.manage' },
  employees: { collection: 'employees', list: LISTS.employees, form: FORMS.employee, createPermission: 'workforce.employee.create', editPermission: 'workforce.employee.update' },
  moduleConfigs: { collection: 'moduleConfigs', list: LISTS.moduleConfigs },
  approvalRules: { collection: 'approvalRules', list: LISTS.approvalRules, form: FORMS.approvalRule, createPermission: 'approval.rule.manage', editPermission: 'approval.rule.manage' },
  integrations: { collection: 'integrations', list: LISTS.integrations },
  auditEvents: { collection: 'auditEvents', list: LISTS.auditEvents },
  tasks: { collection: 'tasks', list: LISTS.tasks, form: FORMS.task, createPermission: 'tasks.task.create', editPermission: 'tasks.task.create' },
  serviceRequests: { collection: 'serviceRequests', list: LISTS.serviceRequests, form: FORMS.serviceRequest, createPermission: 'facility.request.create' },
  departments: { collection: 'departments', list: LISTS.departments, form: FORMS.department, createPermission: 'workforce.department.manage', editPermission: 'workforce.department.manage' },
  teams: { collection: 'teams', list: LISTS.teams, form: FORMS.team, createPermission: 'workforce.team.manage', editPermission: 'workforce.team.manage' },
  shifts: { collection: 'shifts', list: LISTS.shifts, form: FORMS.shift, createPermission: 'workforce.shift.manage', editPermission: 'workforce.shift.manage' },
  rosters: { collection: 'rosters', list: LISTS.rosters, form: FORMS.roster, createPermission: 'workforce.roster.manage', editPermission: 'workforce.roster.manage' },
  attendancePolicies: { collection: 'attendancePolicies', list: LISTS.attendancePolicies, form: FORMS.attendancePolicy, createPermission: 'attendance.policy.manage', editPermission: 'attendance.policy.manage' },
  attendanceRecords: { collection: 'attendanceRecords', list: LISTS.attendanceRecords },
  attendanceCorrections: { collection: 'attendanceCorrections', list: LISTS.attendanceCorrections },
  leaveRequests: { collection: 'leaveRequests', list: LISTS.leaveRequests, form: FORMS.leaveRequest, createPermission: 'leave.manage', editPermission: 'leave.manage' },
  workOrders: { collection: 'workOrders', list: LISTS.workOrders },
  rooms: { collection: 'rooms', list: LISTS.rooms },
  housekeepingAssignments: { collection: 'housekeepingAssignments', list: LISTS.housekeepingAssignments },
  assets: { collection: 'assets', list: LISTS.assets },
  lostFound: { collection: 'lostFound', list: LISTS.lostFound, form: FORMS.lostFound, createPermission: 'housekeeping.lost_found.create', editPermission: 'housekeeping.lost_found.manage' },
  consumables: { collection: 'consumables', list: LISTS.consumables, form: FORMS.consumable, createPermission: 'housekeeping.consumable.manage', editPermission: 'housekeeping.consumable.manage' },
  pmPlans: { collection: 'pmPlans', list: LISTS.pmPlans, form: FORMS.pmPlan, createPermission: 'facility.pm.manage', editPermission: 'facility.pm.manage' },
  handovers: { collection: 'handovers', list: LISTS.handovers, form: FORMS.handover, createPermission: 'housekeeping.handover.manage' },
  meetings: { collection: 'meetings', list: LISTS.meetings, form: FORMS.meeting, createPermission: 'meetings.meeting.create', editPermission: 'meetings.meeting.create' },
  approvals: { collection: 'approvals', list: LISTS.approvals },
  securityEvents: { collection: 'securityEvents', list: LISTS.securityEvents },
  sessions: { collection: 'sessions', list: LISTS.sessions },
  devices: { collection: 'devices', list: LISTS.devices },
  deniedActions: { collection: 'deniedActions', list: LISTS.deniedActions },
  syncConflicts: { collection: 'syncConflicts', list: LISTS.syncConflicts },
  webhooks: { collection: 'webhooks', list: LISTS.webhooks, form: FORMS.webhook, createPermission: 'connect.webhook.manage', editPermission: 'connect.webhook.manage' },
  apiClients: { collection: 'apiClients', list: LISTS.apiClients },
  fieldMappings: { collection: 'fieldMappings', list: LISTS.fieldMappings },
  syncRules: { collection: 'syncRules', list: LISTS.syncRules },
}
