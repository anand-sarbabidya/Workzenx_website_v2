import { MODULES } from '../metadata/modules'
import type { Actor } from '../types/domain'
import { actorHas } from './actors'

type Rule = { prefix: string; permission?: string; anyOf?: string[] }

const REPORT_REDIRECTS = new Set(['/workforce-reports', '/team-reports', '/hk/reports', '/fac/reports', '/site/reports'])

const RULES: Rule[] = [
  { prefix: '/company', permission: 'core.tenant.configure' },
  { prefix: '/businesses', permission: 'core.tenant.configure' },
  { prefix: '/organization/people', permission: 'core.user.create' },
  { prefix: '/organization', permission: 'core.tenant.configure' },
  { prefix: '/platform/invitations', anyOf: ['platform.tenant.manage', 'core.user.create', 'core.tenant.configure'] },
  { prefix: '/onboarding/ready' },
  { prefix: '/m/tenants/register', permission: 'platform.tenant.manage' },
  { prefix: '/modules/health', anyOf: ['core.module.configure', 'core.tenant.configure'] },
  { prefix: '/modules', permission: 'core.module.configure' },
  { prefix: '/solution', anyOf: ['core.module.configure', 'core.tenant.configure'] },
  { prefix: '/platform/templates', permission: 'platform.catalog.manage' },
  { prefix: '/shifts', permission: 'workforce.shift.manage' },
  { prefix: '/clock', permission: 'attendance.clock.execute' },
  { prefix: '/attendance/correct', permission: 'attendance.correction.create' },
  { prefix: '/attendance/policies', anyOf: ['attendance.policy.manage', 'core.tenant.configure'] },
  { prefix: '/attendance/employees', anyOf: ['attendance.employee.manage', 'core.tenant.configure'] },
  { prefix: '/attendance', permission: 'attendance.record.view' },
  { prefix: '/readiness', anyOf: ['core.tenant.configure', 'core.module.configure'] },
  { prefix: '/reservations', permission: 'reservations.manage' },
  { prefix: '/users/operational', anyOf: ['core.user.create', 'core.user.manage'] },
  { prefix: '/corrections', permission: 'attendance.correction.approve' },
  { prefix: '/schedule' },
  { prefix: '/profile' },
  { prefix: '/me' },
  { prefix: '/team-attendance', permission: 'attendance.record.view' },
  { prefix: '/verification', permission: 'tasks.task.verify' },
  { prefix: '/workload', permission: 'tasks.task.view' },
  { prefix: '/hk/rooms', anyOf: ['housekeeping.cleaning.execute', 'housekeeping.assignment.view'] },
  { prefix: '/hk/handover', permission: 'housekeeping.handover.manage' },
  { prefix: '/hotel', anyOf: ['property.configure', 'rooms.configure', 'rates.configure', 'reservations.policy.configure', 'core.tenant.configure', 'housekeeping.configure', 'folio.configure'] },
  { prefix: '/hk/configuration', anyOf: ['housekeeping.configure', 'core.tenant.configure'] },
  { prefix: '/hk/checklists', anyOf: ['housekeeping.configure', 'core.tenant.configure', 'checklist.template.manage'] },
  { prefix: '/hk/personnel', anyOf: ['housekeeping.configure', 'core.tenant.configure'] },
  { prefix: '/folio', anyOf: ['folio.configure', 'core.tenant.configure'] },
  { prefix: '/hotel/readiness', anyOf: ['core.tenant.configure', 'property.configure'] },
  { prefix: '/hk/board', anyOf: ['housekeeping.assignment.assign', 'housekeeping.assignment.view', 'site.dashboard.view', 'rooms.configure', 'property.configure'] },
  { prefix: '/hk/inspect', permission: 'housekeeping.inspection.verify' },
  { prefix: '/hk/workload', anyOf: ['housekeeping.assignment.view', 'housekeeping.inspection.verify'] },
  { prefix: '/fac/work', permission: 'facility.work_order.execute' },
  { prefix: '/fac/scan', anyOf: ['assets.asset.view', 'facility.work_order.execute'] },
  { prefix: '/fac/triage', permission: 'facility.request.manage' },
  { prefix: '/fac/dispatch', permission: 'facility.work_order.assign' },
  { prefix: '/fac/verify', permission: 'facility.work_order.verify' },
  { prefix: '/fac/sla', anyOf: ['facility.request.manage', 'facility.work_order.view'] },
  { prefix: '/fac/workload', anyOf: ['facility.work_order.assign', 'facility.work_order.view'] },
  { prefix: '/site/workforce', permission: 'site.dashboard.view' },
  { prefix: '/site/attendance', permission: 'site.dashboard.view' },
  { prefix: '/site/tasks', permission: 'site.dashboard.view' },
  { prefix: '/site/housekeeping', permission: 'site.dashboard.view' },
  { prefix: '/site/facility', permission: 'site.dashboard.view' },
  { prefix: '/meetings', anyOf: ['meetings.meeting.view', 'meetings.meeting.create'] },
  { prefix: '/approvals', anyOf: ['approval.view', '*.approve'] },
  { prefix: '/connect', anyOf: ['connect.integration.view', 'connect.integration.configure', 'connect.webhook.manage', 'connect.event.view'] },
  { prefix: '/security/audit', permission: 'audit.view' },
  { prefix: '/admin/audit', permission: 'audit.view' },
  { prefix: '/admin/approval-rules', permission: 'approval.rule.manage' },
  { prefix: '/admin/checklists', anyOf: ['checklist.template.manage', 'housekeeping.configure'] },
  { prefix: '/communications/templates', permission: 'communications.template.manage' },
  { prefix: '/communications/delivery', permission: 'communications.delivery.view' },
  { prefix: '/communications/announcements', permission: 'inbox.view' },
  { prefix: '/communications/preferences', permission: 'inbox.view' },
  { prefix: '/inbox', permission: 'inbox.view' },
  { prefix: '/reports' },
  { prefix: '/' },
]

function allowed(actor: Actor, rule: Rule): boolean {
  if (rule.permission) return actorHas(actor, rule.permission)
  if (rule.anyOf) return rule.anyOf.some((permission) => actorHas(actor, permission))
  return true
}

export function routeAccess(actor: Actor, pathname: string): 'ok' | 'forbidden' | 'missing' {
  if (REPORT_REDIRECTS.has(pathname)) return 'ok'
  if (pathname.startsWith('/m/')) {
    const moduleKey = pathname.split('/')[2] ?? ''
    const config = MODULES[moduleKey]
    if (!config) return 'missing'
    if (!actorHas(actor, config.list.permission)) return 'forbidden'
    if (pathname.endsWith('/new') && config.createPermission && !actorHas(actor, config.createPermission) && !(moduleKey === 'leaveRequests' && actorHas(actor, 'leave.request'))) {
      return 'forbidden'
    }
    if (pathname.endsWith('/edit') && config.editPermission && !actorHas(actor, config.editPermission)) return 'forbidden'
    return 'ok'
  }
  const rule = RULES.find((item) => item.prefix === '/' ? pathname === '/' : pathname === item.prefix || pathname.startsWith(`${item.prefix}/`))
  if (!rule) return 'missing'
  return allowed(actor, rule) ? 'ok' : 'forbidden'
}
