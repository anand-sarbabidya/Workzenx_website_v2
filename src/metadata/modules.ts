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
  tasks: { collection: 'tasks', list: LISTS.tasks },
  serviceRequests: { collection: 'serviceRequests', list: LISTS.serviceRequests },
  workOrders: { collection: 'workOrders', list: LISTS.workOrders },
  rooms: { collection: 'rooms', list: LISTS.rooms },
  housekeepingAssignments: { collection: 'housekeepingAssignments', list: LISTS.housekeepingAssignments },
  assets: { collection: 'assets', list: LISTS.assets },
  meetings: { collection: 'meetings', list: LISTS.meetings },
  approvals: { collection: 'approvals', list: LISTS.approvals },
  securityEvents: { collection: 'securityEvents', list: LISTS.securityEvents },
  sessions: { collection: 'sessions', list: LISTS.sessions },
  devices: { collection: 'devices', list: LISTS.devices },
  deniedActions: { collection: 'deniedActions', list: LISTS.deniedActions },
  syncConflicts: { collection: 'syncConflicts', list: LISTS.syncConflicts },
}
