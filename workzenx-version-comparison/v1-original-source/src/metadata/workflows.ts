import type { WorkflowAction } from '../types/schema'
import type { CollectionName } from '../types/domain'

export const WORKFLOWS: Partial<Record<CollectionName, WorkflowAction[]>> = {
  users: [
    { key: 'invite', label: 'Send invite', permission: 'core.user.manage', from: ['CREATED', 'INVITED'], to: 'INVITED' },
    { key: 'activate', label: 'Activate', permission: 'core.user.manage', from: ['INVITED'], to: 'ACTIVE' },
    { key: 'suspend', label: 'Suspend', permission: 'core.user.manage', from: ['ACTIVE'], to: 'SUSPENDED', commentRequired: true, danger: true },
    { key: 'reactivate', label: 'Reactivate', permission: 'core.user.manage', from: ['SUSPENDED'], to: 'ACTIVE' },
  ],
  platformUsers: [
    { key: 'invite', label: 'Send invite', permission: 'platform.user.manage', from: ['CREATED', 'INVITED'], to: 'INVITED' },
    { key: 'activate', label: 'Activate', permission: 'platform.user.manage', from: ['INVITED'], to: 'ACTIVE' },
    { key: 'suspend', label: 'Suspend', permission: 'platform.user.manage', from: ['ACTIVE'], to: 'SUSPENDED', commentRequired: true, danger: true },
    { key: 'reactivate', label: 'Reactivate', permission: 'platform.user.manage', from: ['SUSPENDED'], to: 'ACTIVE' },
  ],
  tenants: [
    { key: 'activate', label: 'Activate tenant', permission: 'platform.tenant.manage', from: ['PROVISIONING', 'SUSPENDED'], to: 'ACTIVE' },
    { key: 'suspend', label: 'Suspend tenant', permission: 'platform.tenant.manage', from: ['ACTIVE'], to: 'SUSPENDED', commentRequired: true, danger: true },
  ],
  plans: [
    { key: 'activate', label: 'Activate plan', permission: 'platform.plan.manage', from: ['DRAFT', 'RETIRED'], to: 'ACTIVE' },
    { key: 'retire', label: 'Retire plan', permission: 'platform.plan.manage', from: ['ACTIVE'], to: 'RETIRED', commentRequired: true, danger: true },
  ],
  catalogModules: [
    { key: 'publish', label: 'Publish', permission: 'platform.catalog.manage', from: ['DRAFT'], to: 'PUBLISHED' },
    { key: 'unpublish', label: 'Return to draft', permission: 'platform.catalog.manage', from: ['PUBLISHED'], to: 'DRAFT', commentRequired: true },
  ],
  featureFlags: [
    { key: 'enable', label: 'Enable flag', permission: 'platform.flag.manage', from: ['DISABLED'], to: 'ENABLED', commentRequired: true },
    { key: 'disable', label: 'Disable flag', permission: 'platform.flag.manage', from: ['ENABLED'], to: 'DISABLED', commentRequired: true, danger: true },
  ],
  sites: [
    { key: 'deactivate', label: 'Deactivate site', permission: 'core.tenant.configure', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
    { key: 'activate', label: 'Activate site', permission: 'core.tenant.configure', from: ['INACTIVE'], to: 'ACTIVE' },
  ],
  roles: [
    { key: 'deactivate', label: 'Deactivate role', permission: 'core.role.manage', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
    { key: 'activate', label: 'Activate role', permission: 'core.role.manage', from: ['INACTIVE'], to: 'ACTIVE' },
  ],
  employees: [
    { key: 'activate', label: 'Activate', permission: 'workforce.employee.update', from: ['PENDING'], to: 'ACTIVE' },
    { key: 'start_leave', label: 'Place on leave', permission: 'workforce.employee.update', from: ['ACTIVE'], to: 'ON_LEAVE', commentRequired: true },
    { key: 'return', label: 'Return from leave', permission: 'workforce.employee.update', from: ['ON_LEAVE'], to: 'ACTIVE' },
    { key: 'suspend', label: 'Suspend', permission: 'workforce.employee.update', from: ['ACTIVE', 'ON_LEAVE'], to: 'SUSPENDED', commentRequired: true, danger: true },
    { key: 'reinstate', label: 'Reinstate', permission: 'workforce.employee.update', from: ['SUSPENDED'], to: 'ACTIVE' },
    { key: 'terminate', label: 'Terminate', permission: 'workforce.employee.update', from: ['ACTIVE', 'ON_LEAVE', 'SUSPENDED', 'PENDING'], to: 'TERMINATED', commentRequired: true, danger: true },
  ],
  moduleConfigs: [
    { key: 'activate', label: 'Activate module', permission: 'core.module.configure', from: ['INACTIVE'], to: 'ACTIVE' },
    { key: 'deactivate', label: 'Deactivate module', permission: 'core.module.configure', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
  ],
  approvalRules: [
    { key: 'enable', label: 'Enable rule', permission: 'approval.rule.manage', from: ['INACTIVE'], to: 'ACTIVE' },
    { key: 'disable', label: 'Disable rule', permission: 'approval.rule.manage', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true },
  ],
  integrations: [
    { key: 'enable', label: 'Enable', permission: 'connect.integration.configure', from: ['DISABLED', 'ERROR', 'WARNING', 'HEALTHY'], to: 'HEALTHY' },
    { key: 'disable', label: 'Disable', permission: 'connect.integration.configure', from: ['HEALTHY', 'WARNING', 'ERROR'], to: 'DISABLED', commentRequired: true, danger: true },
    { key: 'retry', label: 'Retry sync', permission: 'connect.integration.view', from: ['ERROR', 'WARNING', 'HEALTHY'], to: 'HEALTHY' },
  ],
  tasks: [
    { key: 'start', label: 'Start', permission: 'tasks.task.execute', from: ['OPEN', 'OVERDUE'], to: 'IN_PROGRESS' },
    { key: 'complete', label: 'Complete', permission: 'tasks.task.execute', from: ['IN_PROGRESS'], to: 'DONE', checklistRequired: true },
    { key: 'verify', label: 'Verify / Pass', permission: 'tasks.task.verify', from: ['PENDING_VERIFICATION'], to: 'DONE' },
    { key: 'rework', label: 'Rework', permission: 'tasks.task.verify', from: ['PENDING_VERIFICATION'], to: 'IN_PROGRESS', commentRequired: true, danger: true },
  ],
  departments: [
    { key: 'deactivate', label: 'Deactivate', permission: 'workforce.department.manage', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
    { key: 'activate', label: 'Activate', permission: 'workforce.department.manage', from: ['INACTIVE'], to: 'ACTIVE' },
  ],
  teams: [
    { key: 'deactivate', label: 'Deactivate', permission: 'workforce.team.manage', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
    { key: 'activate', label: 'Activate', permission: 'workforce.team.manage', from: ['INACTIVE'], to: 'ACTIVE' },
  ],
  shifts: [
    { key: 'deactivate', label: 'Deactivate', permission: 'workforce.shift.manage', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
    { key: 'activate', label: 'Activate', permission: 'workforce.shift.manage', from: ['INACTIVE'], to: 'ACTIVE' },
  ],
  rosters: [
    { key: 'cancel', label: 'Cancel roster', permission: 'workforce.roster.manage', from: ['SCHEDULED'], to: 'CANCELLED', commentRequired: true, danger: true },
  ],
  attendancePolicies: [
    { key: 'deactivate', label: 'Deactivate', permission: 'attendance.policy.manage', from: ['ACTIVE'], to: 'INACTIVE', commentRequired: true, danger: true },
    { key: 'activate', label: 'Activate', permission: 'attendance.policy.manage', from: ['INACTIVE'], to: 'ACTIVE' },
  ],
  leaveRequests: [
    { key: 'approve', label: 'Approve leave', permission: 'leave.approve', from: ['PENDING'], to: 'APPROVED' },
    { key: 'reject', label: 'Reject leave', permission: 'leave.approve', from: ['PENDING'], to: 'REJECTED', commentRequired: true, danger: true },
    { key: 'cancel', label: 'Cancel request', permission: 'leave.request', from: ['PENDING'], to: 'CANCELLED', commentRequired: true, danger: true },
  ],
  attendanceCorrections: [
    { key: 'approve', label: 'Approve', permission: 'attendance.correction.approve', from: ['PENDING'], to: 'APPROVED' },
    { key: 'reject', label: 'Reject', permission: 'attendance.correction.approve', from: ['PENDING'], to: 'REJECTED', commentRequired: true, danger: true },
  ],
  serviceRequests: [
    { key: 'triage', label: 'Mark triaged', permission: 'facility.request.manage', from: ['NEW', 'APPROVED'], to: 'TRIAGED' },
    { key: 'reject', label: 'Reject', permission: 'facility.request.manage', from: ['NEW', 'TRIAGED', 'APPROVED'], to: 'REJECTED', commentRequired: true, danger: true },
    { key: 'convert', label: 'Convert to work order', permission: 'facility.request.manage', from: ['NEW', 'TRIAGED', 'APPROVED'], to: 'CONVERTED' },
  ],
  workOrders: [
    { key: 'assign', label: 'Assign', permission: 'facility.work_order.assign', from: ['OPEN'], to: 'ASSIGNED' },
    { key: 'accept', label: 'Accept', permission: 'facility.work_order.execute', from: ['ASSIGNED'], to: 'ACCEPTED' },
    { key: 'arrive', label: 'Arrive', permission: 'facility.work_order.execute', from: ['ACCEPTED'], to: 'ARRIVED' },
    { key: 'start', label: 'Start', permission: 'facility.work_order.execute', from: ['ARRIVED'], to: 'IN_PROGRESS' },
    { key: 'hold', label: 'Hold', permission: 'facility.work_order.execute', from: ['IN_PROGRESS'], to: 'ON_HOLD', commentRequired: true },
    { key: 'resume', label: 'Resume', permission: 'facility.work_order.execute', from: ['ON_HOLD'], to: 'IN_PROGRESS' },
    { key: 'submit_complete', label: 'Submit completion', permission: 'facility.work_order.execute', from: ['IN_PROGRESS'], to: 'PENDING_VERIFICATION', commentRequired: true, checklistRequired: true },
    { key: 'pass', label: 'Pass verification', permission: 'facility.work_order.verify', from: ['PENDING_VERIFICATION'], to: 'CLOSED' },
    { key: 'rework', label: 'Return for rework', permission: 'facility.work_order.verify', from: ['PENDING_VERIFICATION'], to: 'IN_PROGRESS', commentRequired: true, danger: true },
  ],
  housekeepingAssignments: [
    { key: 'accept', label: 'Accept', permission: 'housekeeping.cleaning.execute', from: ['ASSIGNED'], to: 'ACCEPTED' },
    { key: 'start', label: 'Start cleaning', permission: 'housekeeping.cleaning.execute', from: ['ACCEPTED', 'REWORK'], to: 'IN_PROGRESS' },
    { key: 'submit_inspection', label: 'Submit inspection', permission: 'housekeeping.cleaning.execute', from: ['IN_PROGRESS'], to: 'PENDING_INSPECTION', checklistRequired: true },
    { key: 'pass', label: 'Pass inspection', permission: 'housekeeping.inspection.verify', from: ['PENDING_INSPECTION'], to: 'READY' },
    { key: 'fail', label: 'Fail inspection', permission: 'housekeeping.inspection.verify', from: ['PENDING_INSPECTION'], to: 'REWORK', commentRequired: true, danger: true },
    { key: 'rework', label: 'Return for rework', permission: 'housekeeping.inspection.verify', from: ['PENDING_INSPECTION'], to: 'REWORK', commentRequired: true, danger: true },
  ],
  lostFound: [
    { key: 'store', label: 'Mark stored', permission: 'housekeeping.lost_found.manage', from: ['FOUND'], to: 'STORED' },
    { key: 'claim', label: 'Mark claimed', permission: 'housekeeping.lost_found.manage', from: ['STORED'], to: 'CLAIMED' },
    { key: 'return', label: 'Return item', permission: 'housekeeping.lost_found.manage', from: ['CLAIMED', 'STORED'], to: 'RETURNED' },
    { key: 'dispose', label: 'Dispose', permission: 'housekeeping.lost_found.manage', from: ['FOUND', 'STORED', 'CLAIMED'], to: 'DISPOSED', commentRequired: true, danger: true },
  ],
  pmPlans: [
    { key: 'complete', label: 'Mark completed', permission: 'facility.pm.manage', from: ['DUE', 'OVERDUE', 'SCHEDULED'], to: 'COMPLETED' },
    { key: 'schedule', label: 'Reschedule', permission: 'facility.pm.manage', from: ['COMPLETED', 'DUE', 'OVERDUE'], to: 'SCHEDULED' },
  ],
  approvals: [
    { key: 'approve', label: 'Approve', permission: '*.approve', from: ['PENDING'], to: 'APPROVED', commentRequired: false },
    { key: 'reject', label: 'Reject', permission: '*.approve', from: ['PENDING'], to: 'REJECTED', commentRequired: true, danger: true },
  ],
  integrationEvents: [
    { key: 'retry', label: 'Retry Event', permission: 'connect.event.view', from: ['FAILED', 'DEAD_LETTER'], to: 'DELIVERED' },
  ],
  sessions: [
    { key: 'revoke', label: 'Revoke Session', permission: 'security.view', from: ['ACTIVE'], to: 'REVOKED', commentRequired: true, danger: true },
  ],
  devices: [
    { key: 'wipe', label: 'Wipe Device', permission: 'security.view', from: ['ACTIVE', 'WARNING'], to: 'WIPED', commentRequired: true, danger: true },
  ],
  apiClients: [
    { key: 'revoke', label: 'Revoke client', permission: 'connect.integration.configure', from: ['ACTIVE'], to: 'REVOKED', commentRequired: true, danger: true },
  ],
  meetings: [
    { key: 'complete', label: 'Mark completed', permission: 'meetings.meeting.create', from: ['SCHEDULED'], to: 'COMPLETED' },
    { key: 'cancel', label: 'Cancel meeting', permission: 'meetings.meeting.create', from: ['SCHEDULED'], to: 'CANCELLED', commentRequired: true, danger: true },
  ],
  healthServices: [
    { key: 'acknowledge', label: 'Acknowledge', permission: 'platform.health.view', from: ['DEGRADED', 'ERROR'], to: 'ACKNOWLEDGED', commentRequired: true },
  ],
}
