import { actorHas } from '../auth/actors'
import { WORKFLOWS } from '../metadata/workflows'
import type { Actor, ApiResult, CollectionName, DemoDb, DemoRecord, ListQuery } from '../types/domain'
import {
  allowedClockActions,
  clockState,
  eventsFor,
  recalculateAttendance,
  todayWorkDate,
  workDateOf,
  type ClockAction,
} from './attendance'
import { publishNotification } from './communications'
import { loadDb, newId, nowIso, rememberIdempotency, replayIdempotency, saveDb } from './db'
import { inScope } from './scope'
import { contextVersion, resolveWorkContext, TENANT_WIDE_COLLECTIONS } from './context'
import { clockDecision, commandFor, evaluateAccess, moduleIsActive } from './eligibility'

const VIEW_PERMISSION: Partial<Record<CollectionName, string[]>> = {
  tenants: ['platform.tenant.manage'],
  plans: ['platform.plan.manage'],
  subscriptions: ['platform.plan.manage', 'platform.tenant.manage'],
  catalogModules: ['platform.catalog.manage'],
  entitlements: ['platform.tenant.manage'],
  invitations: ['platform.tenant.manage'],
  tenantAdmins: ['platform.tenant.manage'],
  platformUsers: ['platform.user.manage'],
  healthServices: ['platform.health.view'],
  featureFlags: ['platform.flag.manage'],
  companies: ['core.tenant.configure'],
  businesses: ['core.tenant.configure'],
  memberships: ['core.tenant.configure', 'core.user.manage'],
  workspaces: ['core.tenant.configure'],
  legalEntities: ['core.tenant.configure'],
  sites: ['core.tenant.configure', 'site.dashboard.view', 'workforce.employee.view', 'facility.request.create', 'tasks.task.create', 'attendance.clock.execute'],
  locations: ['core.tenant.configure', 'site.dashboard.view', 'facility.request.create', 'meetings.meeting.view', 'meetings.meeting.create'],
  departments: ['core.tenant.configure', 'workforce.employee.view', 'workforce.department.manage', 'tasks.task.create'],
  teams: ['core.tenant.configure', 'workforce.employee.view', 'workforce.team.manage', 'tasks.task.create'],
  employees: ['workforce.employee.view', 'workforce.employee.create'],
  users: ['core.user.create', 'core.user.manage'],
  roles: ['core.role.manage'],
  moduleConfigs: ['core.module.configure'],
  approvalRules: ['approval.rule.manage'],
  integrations: ['connect.integration.view', 'connect.integration.configure', 'platform.integration.monitor'],
  webhooks: ['connect.webhook.manage'],
  integrationEvents: ['connect.event.view', 'connect.integration.view', 'platform.integration.monitor'],
  tasks: ['tasks.task.view', 'tasks.task.execute', 'tasks.task.create'],
  serviceRequests: ['facility.request.view', 'facility.request.create', 'facility.request.manage'],
  workOrders: ['facility.work_order.view', 'facility.work_order.execute', 'facility.work_order.assign'],
  rooms: ['housekeeping.assignment.view', 'site.dashboard.view', 'housekeeping.assignment.assign', 'rooms.configure', 'property.configure'],
  properties: ['property.configure', 'rooms.configure', 'core.tenant.configure'],
  accommodationTypes: ['property.configure', 'rooms.configure'],
  roomTypes: ['rooms.configure', 'property.configure'],
  occupancyCapacities: ['rooms.configure', 'property.configure'],
  amenities: ['rooms.configure', 'property.configure'],
  amenityAssignments: ['rooms.configure', 'property.configure'],
  ratePlans: ['rates.configure', 'property.configure'],
  rateSchedules: ['rates.configure', 'property.configure'],
  ratePackages: ['rates.configure', 'property.configure'],
  sellLimits: ['rooms.configure', 'property.configure'],
  stayRestrictions: ['rooms.configure', 'property.configure'],
  reservationPolicies: ['reservations.policy.configure', 'property.configure'],
  groupPolicies: ['reservations.policy.configure', 'property.configure'],
  propertyPolicies: ['property.configure'],
  configurationExceptions: ['rooms.configure', 'property.configure'],
  housekeepingStatuses: ['housekeeping.configure', 'core.tenant.configure', 'housekeeping.assignment.view'],
  cleaningSchedules: ['housekeeping.configure', 'core.tenant.configure'],
  housekeepingPriorities: ['housekeeping.configure', 'core.tenant.configure', 'housekeeping.assignment.view'],
  roomRestrictions: ['rooms.configure', 'property.configure', 'housekeeping.configure', 'housekeeping.assignment.view'],
  housekeepingEligibility: ['housekeeping.configure', 'core.tenant.configure', 'housekeeping.assignment.assign'],
  chargeTypes: ['folio.configure', 'core.tenant.configure'],
  housekeepingAssignments: ['housekeeping.assignment.view', 'housekeeping.cleaning.execute', 'housekeeping.inspection.verify'],
  assets: ['assets.asset.view', 'facility.request.create'],
  meetings: ['meetings.meeting.view', 'meetings.meeting.create'],
  approvals: ['approval.view', '*.approve', 'core.tenant.configure'],
  auditEvents: ['audit.view'],
  sessions: ['security.view', 'audit.view'],
  devices: ['security.view'],
  securityEvents: ['security.view', 'audit.view'],
  deniedActions: ['security.view', 'audit.view'],
  syncConflicts: ['security.view'],
  attendanceEvents: ['attendance.clock.execute', 'attendance.correction.approve', 'attendance.record.view', 'site.dashboard.view'],
  shifts: ['workforce.shift.manage', 'attendance.record.view', 'workforce.employee.view'],
  rosters: ['workforce.roster.manage', 'workforce.shift.manage', 'attendance.record.view'],
  attendancePolicies: ['attendance.policy.manage', 'attendance.record.view'],
  attendanceRecords: ['attendance.record.view', 'attendance.correction.approve'],
  attendanceCorrections: ['attendance.correction.approve', 'attendance.correction.create', 'attendance.record.view'],
  leaveRequests: ['leave.manage', 'leave.approve', 'leave.request', 'attendance.record.view'],
  notifications: ['inbox.view'],
  announcements: ['inbox.view', 'communications.announcement.manage'],
  notificationTemplates: ['communications.template.manage'],
  deliveryLogs: ['communications.delivery.view'],
  notificationPreferences: ['inbox.view', 'communications.preferences.manage'],
  checklistTemplates: ['checklist.template.manage', 'tasks.task.create', 'housekeeping.cleaning.execute', 'facility.work_order.execute'],
  lostFound: ['housekeeping.lost_found.create', 'housekeeping.lost_found.manage'],
  handovers: ['housekeeping.handover.manage'],
  consumables: ['housekeeping.consumable.manage', 'housekeeping.cleaning.execute'],
  slaPolicies: ['facility.request.manage', 'facility.work_order.view'],
  pmPlans: ['facility.pm.manage', 'facility.work_order.view'],
  apiClients: ['connect.integration.configure', 'connect.integration.view'],
  fieldMappings: ['connect.integration.configure', 'connect.integration.view'],
  syncRules: ['connect.integration.configure', 'connect.integration.view'],
}

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

export function recordDenied(actor: Actor, action: string, title: string): void {
  const db = loadDb()
  if (!db.collections.deniedActions) return
  const recent = db.collections.deniedActions.find((row) => row.createdBy === actor.userId && row.action === action && row.title === title && Date.now() - Date.parse(String(row.occurredAt)) < 4000)
  if (recent) return
  const record: DemoRecord = {
    id: newId('den'),
    companyId: actor.companyId,
    siteId: actor.siteIds[0] ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `DEN-${db.collections.deniedActions.length + 21}`,
    title,
    actorName: actor.name,
    action,
    detail: 'Permission denied. No data returned.',
    occurredAt: nowIso(),
  }
  db.collections.deniedActions.unshift(record)
  appendAudit(db, actor, 'security.deny', 'deniedActions', record, undefined, JSON.stringify({ action, result: 'DENIED' }))
  saveDb(db)
}

function canView(actor: Actor, collection: CollectionName): boolean {
  const needed = VIEW_PERMISSION[collection] ?? []
  return needed.some((permission) => actorHas(actor, permission))
}

function canPreviewQueuedSource(actor: Actor, collection: CollectionName, id: string): boolean {
  if (!actorHas(actor, '*.approve') && !actorHas(actor, 'approval.view')) return false
  return loadDb().collections.approvals.some((row) => (
    row.approverUserId === actor.userId
    && row.sourceCollection === collection
    && row.sourceId === id
  ))
}

function matchesSearch(record: DemoRecord, search: string, fields: string[]): boolean {
  const hay = fields
    .map((field) => record[field])
    .concat([record.ref, record.title, record.status])
    .map((value) => String(value ?? '').toLowerCase())
    .join(' ')
  return hay.includes(search.toLowerCase())
}

function matchesFilters(record: DemoRecord, filters: Record<string, unknown> | undefined): boolean {
  if (!filters) return true
  return Object.entries(filters).every(([key, value]) => {
    if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) return true
    if (key === 'dateFrom' || key === 'dateTo') return true
    if (key === 'target') {
      const hay = `${record.targetCollection ?? ''} ${record.targetId ?? ''} ${record.ref} ${record.title} ${record.module ?? ''}`.toLowerCase()
      return hay.includes(String(value).toLowerCase())
    }
    if (key === 'requestId' || key === 'actorName' || key === 'action' || key === 'module') {
      return String(record[key] ?? '').toLowerCase().includes(String(value).toLowerCase())
    }
    if (key === 'openOnly') return !['DONE', 'CLOSED', 'CANCELLED', 'READY', 'RESOLVED'].includes(record.status)
    if (key === 'overdueOnly') {
      const due = record.slaDueAt ?? record.dueAt
      return record.status === 'OVERDUE' || Boolean(due && String(due) < new Date().toISOString() && !['DONE', 'CLOSED', 'CANCELLED', 'READY', 'RESOLVED'].includes(record.status))
    }
    const current = record[key] ?? (key === 'site_id' ? record.siteId : undefined)
    if (Array.isArray(value)) return value.map(String).includes(String(current ?? record.status))
    if (typeof value === 'string' && value.includes(',')) return value.split(',').map((item) => item.trim()).includes(String(current ?? record.status))
    return String(current ?? '') === String(value)
  })
}

function inDateRange(record: DemoRecord, filters: Record<string, unknown> | undefined): boolean {
  if (!filters) return true
  const stamp = String(record.occurredAt ?? record.updatedAt ?? record.createdAt)
  if (filters.dateFrom && stamp < String(filters.dateFrom)) return false
  if (filters.dateTo && stamp > String(filters.dateTo)) return false
  return true
}

const PRIORITY_RANK: Record<string, number> = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 }

function sortRecords(rows: DemoRecord[], mode: 'ops' | 'newest'): DemoRecord[] {
  const copy = [...rows]
  if (mode === 'newest') {
    copy.sort((a, b) => String(b.occurredAt ?? b.updatedAt).localeCompare(String(a.occurredAt ?? a.updatedAt)))
    return copy
  }
  copy.sort((a, b) => {
    const aOver = isOverdue(a) ? 0 : 1
    const bOver = isOverdue(b) ? 0 : 1
    if (aOver !== bOver) return aOver - bOver
    const aPri = PRIORITY_RANK[String(a.priority ?? 'MEDIUM')] ?? 2
    const bPri = PRIORITY_RANK[String(b.priority ?? 'MEDIUM')] ?? 2
    if (aPri !== bPri) return aPri - bPri
    return String(a.slaDueAt ?? a.dueAt ?? a.updatedAt).localeCompare(String(b.slaDueAt ?? b.dueAt ?? b.updatedAt))
  })
  return copy
}

function isOverdue(record: DemoRecord): boolean {
  const due = record.slaDueAt ?? record.dueAt
  if (!due) return record.status === 'OVERDUE'
  const closed = ['DONE', 'CLOSED', 'READY', 'CANCELLED', 'REJECTED', 'APPROVED'].includes(record.status)
  return !closed && String(due) < nowIso()
}

export function listRecords(
  actor: Actor,
  collection: CollectionName,
  query: ListQuery = {},
  sort: 'ops' | 'newest' = 'newest',
  searchFields: string[] = [],
): ApiResult<{ rows: DemoRecord[]; total: number }> {
  if (!canView(actor, collection)) {
    recordDenied(actor, `${collection}.view`, `Denied ${collection} list`)
    return fail(403, 'You do not have permission to view this list.')
  }
  const db = loadDb()
  let rows = db.collections[collection].filter((record) => inScope(actor, collection, record))
  if (query.search) rows = rows.filter((record) => matchesSearch(record, query.search ?? '', searchFields))
  rows = rows.filter((record) => matchesFilters(record, query.filters) && inDateRange(record, query.filters))
  rows = sortRecords(rows, sort)
  if (query.sortField) {
    const field = query.sortField
    const direction = query.sortDir === 'desc' ? -1 : 1
    rows = [...rows].sort((left, right) => String(left[field] ?? '').localeCompare(String(right[field] ?? ''), undefined, { numeric: true }) * direction)
  }
  const total = rows.length
  const page = query.page ?? 1
  const pageSize = query.pageSize ?? 10
  const start = (page - 1) * pageSize
  return { ok: true, data: { rows: rows.slice(start, start + pageSize), total } }
}

export function listAll(actor: Actor, collection: CollectionName): DemoRecord[] {
  if (!canView(actor, collection)) return []
  const db = loadDb()
  return db.collections[collection].filter((record) => inScope(actor, collection, record))
}

export function getRecord(actor: Actor, collection: CollectionName, id: string, options?: { recordDenial?: boolean }): ApiResult<DemoRecord> {
  if (!canView(actor, collection) && !canPreviewQueuedSource(actor, collection, id)) {
    if (options?.recordDenial !== false) recordDenied(actor, `${collection}.view`, `Denied ${collection} record`)
    return fail(403, 'You do not have permission to open this record.')
  }
  const db = loadDb()
  const record = db.collections[collection].find((item) => item.id === id)
  if (!record) return fail(404, 'Record not found.')
  if (!inScope(actor, collection, record)) return fail(403, 'This record is outside your data scope.')
  return { ok: true, data: record }
}

export function optionsFor(actor: Actor, source: string, dependsOnValue?: string): ApiResult<Array<{ label: string; value: string; parentId?: string | null }>> {
  const db = loadDb()
  const map: Record<string, CollectionName> = {
    sites: 'sites',
    departments: 'departments',
    teams: 'teams',
    employees: 'employees',
    roles: 'roles',
    locations: 'locations',
    assets: 'assets',
    rooms: 'rooms',
    meetingRooms: 'locations',
    slaPolicies: 'slaPolicies',
    plans: 'plans',
    tenants: 'tenants',
    shifts: 'shifts',
    checklistTemplates: 'checklistTemplates',
  }
  const collection = map[source]
  if (!collection) return fail(404, 'Unknown option source.')
  let rows = db.collections[collection]
  if (actor.companyId && collection !== 'plans' && collection !== 'tenants') {
    rows = rows.filter((row) => !row.companyId || row.companyId === actor.companyId)
  }
  rows = rows.filter((row) => inScope(actor, collection, row))
  if (actor.siteIds.length && ['sites', 'departments', 'teams', 'locations', 'assets', 'rooms', 'employees', 'shifts'].includes(collection)) {
    if (actor.scope !== 'COMPANY' && actor.scope !== 'COMPANY/SITE' && actor.scope !== 'SYSTEM') {
      rows = rows.filter((row) => !row.siteId || actor.siteIds.includes(String(row.siteId)) || row.id === actor.siteIds[0])
    }
  }
  if (source === 'employees') {
    rows = rows.filter((row) => row.status === 'ACTIVE' || row.status === 'ON_LEAVE')
    if (actor.scope === 'TEAM/DEPARTMENT') {
      rows = rows.filter((row) => row.teamId === actor.teamId || row.departmentId === actor.departmentId)
    }
    if (actor.scope === 'OWN' && actor.employeeId) {
      rows = rows.filter((row) => row.id === actor.employeeId || row.teamId === actor.teamId)
    }
  }
  if (dependsOnValue) {
    if (source === 'assets') {
      const location = db.collections.locations.find((row) => row.id === dependsOnValue)
      if (location) {
        const exact = rows.filter((row) => row.locationId === dependsOnValue)
        rows = exact.length ? exact : rows.filter((row) => row.siteId === location.siteId)
      } else {
        rows = rows.filter((row) => row.siteId === dependsOnValue || row.locationId === dependsOnValue)
      }
    } else {
      rows = rows.filter((row) => row.siteId === dependsOnValue || row.departmentId === dependsOnValue || row.parentId === dependsOnValue || row.primarySiteId === dependsOnValue || row.locationId === dependsOnValue)
    }
  }
  if (source === 'roles') rows = rows.filter((row) => row.grantable !== false && row.status === 'ACTIVE')
  if (source === 'shifts') rows = rows.filter((row) => row.status === 'ACTIVE')
  if (source === 'checklistTemplates') rows = rows.filter((row) => row.status === 'ACTIVE' && row.appliesTo === 'TASK')
  if (source === 'meetingRooms') rows = rows.filter((row) => row.status === 'ACTIVE' && ['SPACE', 'ROOM', 'BUILDING', 'FLOOR'].includes(String(row.locationType)))
  return {
    ok: true,
    data: rows.map((row) => ({
      label: `${row.ref} · ${row.title}`,
      value: row.id,
      parentId: (row.parentId as string | null) ?? null,
    })),
  }
}

function appendAudit(db: DemoDb, actor: Actor, action: string, collection: CollectionName, record: DemoRecord, comment?: string, delta?: string): void {
  const event: DemoRecord = {
    id: newId('aud'),
    companyId: record.companyId,
    businessId: record.businessId ?? resolveWorkContext(actor).businessId,
    siteId: record.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${Math.floor(Math.random() * 9000 + 1000)}`,
    title: `${action} · ${record.ref}`,
    actorName: actor.name,
    action,
    module: collection,
    targetCollection: collection,
    targetId: record.id,
    occurredAt: nowIso(),
    requestId: newId('req'),
    comment: comment ?? '',
    delta: delta ?? JSON.stringify({ after: { status: record.status, title: record.title, ref: record.ref } }),
    before: '',
    after: JSON.stringify({ status: record.status, title: record.title }),
  }
  db.collections.auditEvents.unshift(event)
  const activity = Array.isArray(record.activity) ? [...(record.activity as unknown[])] : []
  activity.unshift({
    id: newId('act'),
    at: nowIso(),
    actorId: actor.userId,
    actorName: actor.name,
    action,
    comment,
    delta,
  })
  record.activity = activity
}

function notify(db: DemoDb, recipientEmployeeId: string | null | undefined, title: string, body: string, path: string, templateKey?: string, values?: Record<string, string>): void {
  publishNotification(db, recipientEmployeeId, title, body, path, templateKey, values)
}

function pushWorkflow(record: DemoRecord, actor: Actor, action: string, from: string, to: string, comment?: string): void {
  const history = Array.isArray(record.workflowHistory) ? [...(record.workflowHistory as unknown[])] : []
  history.unshift({
    id: newId('wf'),
    at: nowIso(),
    actorName: actor.name,
    action,
    from,
    to,
    comment,
  })
  record.workflowHistory = history
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase()
}

export function createRecord(
  actor: Actor,
  collection: CollectionName,
  permission: string,
  payload: Record<string, unknown>,
): ApiResult<DemoRecord> {
  if (!actorHas(actor, permission)) {
    recordDenied(actor, permission, `Denied create on ${collection}`)
    return fail(403, 'You do not have permission to create this record.')
  }
  if ((collection === 'attendancePolicies' && permission === 'attendance.policy.manage') || (collection === 'employees' && permission === 'attendance.employee.manage')) {
    const dbForModule = loadDb()
    const businessId = resolveWorkContext(actor, dbForModule).businessId
    if (!moduleIsActive(dbForModule, actor, 'MOD-031', businessId)) {
      return fail(403, 'MOD-031 is inactive. Attendance setup stays closed.')
    }
  }
  const db = loadDb()
  const validation = validatePayload(actor, db, collection, payload, null)
  if (validation) return fail(422, 'Please correct the highlighted fields.', validation)

  if (!TENANT_WIDE_COLLECTIONS.has(collection) && actor.companyId && actor.companyId !== 'co-harborline' && !resolveWorkContext(actor, db).businessId) {
    return fail(409, 'Select a business before saving this record.')
  }
  const record = buildRecord(actor, db, collection, payload)
  db.collections[collection].unshift(record)
  appendAudit(db, actor, `${collection}.create`, collection, record)
  if (collection === 'tasks') {
    const assignees = Array.isArray(record.assigneeEmployeeIds) ? record.assigneeEmployeeIds.map(String) : []
    assignees.forEach((employeeId) => notify(db, employeeId, `Task assigned: ${record.ref}`, String(record.title), `/m/tasks/${record.id}`, 'tpl-task', {
      task_ref: record.ref,
      sla_due: String(record.dueAt ?? 'the due time on the task'),
    }))
  }
  if (collection === 'attendanceCorrections') {
    db.collections.employees
      .filter((row) => row.departmentId === 'dept-hr')
      .forEach((row) => notify(db, row.id, `Correction submitted: ${record.ref}`, String(record.title), `/corrections/${record.id}`))
  }
  if (collection === 'leaveRequests') {
    notify(db, 'emp-03', `Leave request: ${record.ref}`, String(record.title), `/m/leaveRequests/${record.id}`)
  }
  if (collection === 'serviceRequests') {
    notify(db, 'emp-09', `New service request: ${record.ref}`, String(record.title), `/fac/triage/${record.id}`)
  }
  if (collection === 'meetings') {
    const participants = Array.isArray(record.participantEmployeeIds) ? record.participantEmployeeIds.map(String) : []
    participants.forEach((employeeId) => notify(db, employeeId, `Meeting invitation: ${record.ref}`, String(record.title), `/m/meetings/${record.id}`))
  }
  saveDb(db)
  return { ok: true, data: record }
}

export function updateRecord(
  actor: Actor,
  collection: CollectionName,
  id: string,
  permission: string,
  payload: Record<string, unknown>,
  expectedVersion: number,
): ApiResult<DemoRecord> {
  if (!actorHas(actor, permission)) return fail(403, 'You do not have permission to update this record.')
  const db = loadDb()
  const index = db.collections[collection].findIndex((item) => item.id === id)
  if (index < 0) return fail(404, 'Record not found.')
  const current = db.collections[collection][index]
  if (!inScope(actor, collection, current)) return fail(403, 'This record is outside your data scope.')
  const opened = Number(payload.contextVersion ?? contextVersion())
  if (opened !== contextVersion()) return fail(409, 'This edit belongs to a previous business context. Refresh and try again.')
  delete payload.contextVersion
  if (current.version !== expectedVersion) return fail(409, 'This record changed since you opened it. Refresh and try again.')
  if ('status' in payload && payload.status !== current.status) {
    return fail(422, 'Status changes must use a workflow action.', { status: 'Use a workflow action instead of editing status.' })
  }
  if (collection === 'sites') {
    delete payload.isActive
  }
  if (collection === 'employees') {
    delete payload.employmentStatus
    delete payload.status
  }
  const validation = validatePayload(actor, db, collection, { ...current, ...payload }, current)
  if (validation) return fail(422, 'Please correct the highlighted fields.', validation)
  const next: DemoRecord = {
    ...current,
    ...payload,
    id: current.id,
    ref: current.ref,
    status: current.status,
    version: current.version + 1,
    updatedAt: nowIso(),
    companyId: current.companyId,
  }
  if (collection === 'employees') {
    next.title = `${String(next.firstName ?? '')} ${String(next.lastName ?? '')}`.trim()
    next.employmentStatus = current.employmentStatus
  }
  if (collection === 'sites') {
    next.title = String(next.name ?? next.title)
    next.isActive = current.status === 'ACTIVE'
  }
  db.collections[collection][index] = next
  appendAudit(db, actor, `${collection}.update`, collection, next)
  saveDb(db)
  return { ok: true, data: next }
}

export function transitionRecord(
  actor: Actor,
  collection: CollectionName,
  id: string,
  actionKey: string,
  input: { comment?: string; checklist?: Record<string, boolean>; expectedVersion: number; approvedValue?: string },
): ApiResult<DemoRecord> {
  const actions = WORKFLOWS[collection] ?? []
  const action = actions.find((item) => item.key === actionKey)
  if (!action) return fail(422, 'Unknown workflow action.')
  if (!actorHas(actor, action.permission)) {
    recordDenied(actor, action.permission, `Denied ${collection}.${actionKey}`)
    return fail(403, 'You do not have permission for this action.')
  }
  const operational = commandFor(action.permission)
  if (operational.kind === 'command' && collection !== 'moduleConfigs') {
    const access = evaluateAccess(actor, operational)
    if (!access.allowed) {
      recordDenied(actor, action.permission, access.message)
      return fail(403, access.message)
    }
  }
  const db = loadDb()
  const index = db.collections[collection].findIndex((item) => item.id === id)
  if (index < 0) return fail(404, 'Record not found.')
  const current = db.collections[collection][index]
  if (!inScope(actor, collection, current)) return fail(403, 'This record is outside your data scope.')
  if (current.version !== input.expectedVersion) return fail(409, 'This record changed since you opened it. Refresh and try again.')
  if (!action.from.includes(current.status)) return fail(409, `Action ${action.label} is not valid while the record is ${current.status}.`)
  if (action.commentRequired && !input.comment?.trim()) return fail(422, 'A comment is required for this action.', { comment: 'Enter a comment.' })
  if (action.checklistRequired) {
    const items = Array.isArray(current.checklist) ? (current.checklist as Array<{ id: string; required: boolean }>) : []
    const missing = items.filter((item) => item.required && !input.checklist?.[item.id])
    if (missing.length) return fail(422, 'Complete every required checklist item before this action.', { checklist: 'Required checklist items are incomplete.' })
  }
  if (collection === 'tasks' && (action.key === 'start' || action.key === 'complete') && actor.employeeId) {
    const assignees = Array.isArray(current.assigneeEmployeeIds) ? current.assigneeEmployeeIds.map(String) : []
    if (actor.scope === 'OWN' && !assignees.includes(actor.employeeId)) {
      return fail(403, 'Only an assignee can execute this task.')
    }
  }
  if (collection === 'attendanceCorrections' && action.key === 'approve' && !input.approvedValue) {
    return fail(422, 'Enter the approved timestamp before approving.', { approvedValue: 'Approved value is required.' })
  }

  if (collection === 'users' && action.key === 'activate' && current.status !== 'INVITED') {
    return fail(409, 'A user can become Active only after invitation.')
  }
  if (collection === 'moduleConfigs' && action.key === 'activate' && current.entitled !== true) {
    return fail(422, 'This module is not entitled on the current plan.')
  }
  if (collection === 'integrations' && action.key === 'enable' && current.lastTestOk !== true) {
    return fail(422, 'Test the connection successfully before enabling the integration.')
  }
  if (collection === 'sites' && action.key === 'deactivate') {
    current.isActive = false
  }
  if (collection === 'sites' && action.key === 'activate') {
    current.isActive = true
  }

  const from = current.status
  let to = action.to
  if (collection === 'tasks' && action.key === 'complete' && current.requiresVerification === true) to = 'PENDING_VERIFICATION'
  if (collection === 'integrations' && action.key === 'test') {
    const stalePayroll = (current.integrationType === 'PAYROLL' || String(current.baseUrl ?? '').includes('payroll.harborline')) && current.credentialMask === '••••pay9'
    current.lastTestOk = Boolean(current.credentialSet) && !stalePayroll
    current.lastTestAt = nowIso()
    current.lastTestMessage = current.lastTestOk ? 'Connection succeeded. Credentials were accepted.' : 'Payroll bridge rejected the saved credentials.'
    to = current.lastTestOk ? (current.enabled ? 'HEALTHY' : 'WARNING') : 'ERROR'
    if (!current.lastTestOk) current.enabled = false
  }
  if (collection === 'integrations' && action.key === 'retry') {
    to = current.lastTestOk === false ? 'ERROR' : 'HEALTHY'
    current.lastSyncAt = nowIso()
    current.lastSyncOk = to === 'HEALTHY'
  }
  if (collection === 'integrations' && action.key === 'disable') current.enabled = false
  if (collection === 'integrations' && action.key === 'enable') current.enabled = true
  if (collection === 'integrationEvents' && action.key === 'retry') {
    const integration = db.collections.integrations.find((row) => row.id === current.integrationId)
    const delivered = integration?.status !== 'ERROR' && integration?.lastTestOk !== false
    to = delivered ? 'DELIVERED' : 'RETRYING'
    current.attempts = Number(current.attempts ?? 0) + 1
    current.detail = delivered ? 'Retry succeeded and the event was delivered.' : 'Retry accepted. Delivery is still retrying because the connector is unhealthy.'
    current.occurredAt = nowIso()
  }
  if (collection === 'webhooks' && action.key === 'disable') current.isActive = false
  if (collection === 'apiClients' && action.key === 'revoke') current.status = 'REVOKED'
  if (collection === 'employees') current.employmentStatus = to
  if (collection === 'moduleConfigs') current.activated = to === 'ACTIVE'

  current.status = to
  current.updatedAt = nowIso()
  current.version = current.version + 1
  if (input.comment) current.lastComment = input.comment
  if (input.checklist) current.checklistResponses = input.checklist
  if (collection === 'attendanceCorrections' && action.key === 'approve') {
    applyCorrection(db, current, String(input.approvedValue))
  }
  if (collection === 'leaveRequests' && action.key === 'approve') {
    const employee = db.collections.employees.find((row) => row.id === current.employeeId)
    if (employee && String(current.startDate) <= todayWorkDate() && String(current.endDate) >= todayWorkDate() && employee.status === 'ACTIVE') {
      employee.status = 'ON_LEAVE'
      employee.employmentStatus = 'ON_LEAVE'
      employee.updatedAt = nowIso()
      employee.version += 1
    }
    recalculateAttendance(db, String(current.employeeId), todayWorkDate())
  }
  if (collection === 'approvals') {
    current.decidedAt = nowIso()
    current.decisionComment = input.comment ?? ''
    current.decisionActor = actor.name
    if (current.sourceCollection === 'leaveRequests' && current.sourceId) {
      const leave = db.collections.leaveRequests.find((row) => row.id === current.sourceId)
      if (leave && leave.status === 'PENDING') {
        const leaveTo = action.key === 'approve' ? 'APPROVED' : 'REJECTED'
        leave.status = leaveTo
        leave.updatedAt = nowIso()
        leave.version += 1
        leave.lastComment = input.comment ?? ''
        appendAudit(db, actor, `leaveRequests.${action.key}`, 'leaveRequests', leave, input.comment, `PENDING → ${leaveTo}`)
        if (leaveTo === 'APPROVED') {
          const employee = db.collections.employees.find((row) => row.id === leave.employeeId)
          if (employee && String(leave.startDate) <= todayWorkDate() && String(leave.endDate) >= todayWorkDate() && employee.status === 'ACTIVE') {
            employee.status = 'ON_LEAVE'
            employee.employmentStatus = 'ON_LEAVE'
            employee.updatedAt = nowIso()
            employee.version += 1
          }
          recalculateAttendance(db, String(leave.employeeId), todayWorkDate())
        }
      }
    }
  }
  if (collection === 'housekeepingAssignments') {
    syncRoomFromAssignment(db, current, action.key)
  }
  if (collection === 'workOrders' && action.key === 'pass' && current.requestId) {
    const request = db.collections.serviceRequests.find((row) => row.id === current.requestId)
    if (request) {
      request.status = 'RESOLVED'
      request.updatedAt = nowIso()
      request.version += 1
    }
  }
  if (collection === 'workOrders' && action.key === 'assign' && !current.assigneeEmployeeId && !current.teamId) {
    return fail(422, 'Assign a technician or a team before this action.', { employeeId: 'Employee or team is required.' })
  }
  if (collection === 'serviceRequests' && action.key === 'convert') {
    const wo: DemoRecord = {
      id: newId('wo'),
      companyId: current.companyId,
      businessId: current.businessId ?? null,
      siteId: current.siteId,
      departmentId: current.departmentId,
      teamId: current.teamId ?? 'team-fac-hvac',
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: actor.userId,
      version: 1,
      status: 'OPEN',
      ref: `WO-${Math.floor(Math.random() * 9000 + 1000)}`,
      title: String(current.title),
      priority: current.priority,
      requestId: current.id,
      assetId: current.assetId,
      description: current.description,
      slaDueAt: current.slaDueAt,
      locationId: current.locationId,
      checklist: (() => {
        const template = db.collections.checklistTemplates.find((row) => row.appliesTo === 'WORK_ORDER' && row.status === 'ACTIVE')
        return Array.isArray(template?.items) ? template.items : [
          { id: 'wo-1', label: 'Make the area safe', required: true },
          { id: 'wo-2', label: 'Complete the repair or temporary make-safe', required: true },
          { id: 'wo-3', label: 'Record the meter or test reading', required: false },
        ]
      })(),
      checklistTemplateId: db.collections.checklistTemplates.find((row) => row.appliesTo === 'WORK_ORDER' && row.status === 'ACTIVE')?.id ?? null,
      timeLogs: [],
      parts: [],
    }
    db.collections.workOrders.unshift(wo)
    current.workOrderId = wo.id
  }
  pushWorkflow(current, actor, action.label, from, to, input.comment)
  db.collections[collection][index] = current
  appendAudit(db, actor, `${collection}.${action.key}`, collection, current, input.comment, `${from} → ${to}`)
  if (collection === 'tasks' && action.key === 'complete' && to === 'PENDING_VERIFICATION') {
    notify(db, String(current.ownerEmployeeId ?? ''), `Verification needed: ${current.ref}`, String(current.title), `/m/tasks/${current.id}`)
  }
  if (collection === 'tasks' && action.key === 'rework') {
    const assignees = Array.isArray(current.assigneeEmployeeIds) ? current.assigneeEmployeeIds.map(String) : []
    assignees.forEach((employeeId) => notify(db, employeeId, `Rework requested: ${current.ref}`, input.comment ?? String(current.title), `/m/tasks/${current.id}`))
  }
  if (collection === 'attendanceCorrections') {
    notify(db, String(current.employeeId), `Correction ${to.toLowerCase()}: ${current.ref}`, input.comment || `Your attendance correction was ${to.toLowerCase()}.`, '/attendance')
  }
  saveDb(db)
  return { ok: true, data: current }
}

function applyCorrection(db: DemoDb, correction: DemoRecord, approvedValue: string): void {
  const employeeId = String(correction.employeeId)
  const eventType = String(correction.requestedEventType || correction.originalEventType || 'CLOCK_IN')
  const requestedDate = String(correction.workDate || '')
  let event = correction.eventId ? db.collections.attendanceEvents.find((row) => row.id === correction.eventId) : undefined
  if (!event && requestedDate) {
    event = eventsFor(db, employeeId, requestedDate).find((row) => row.eventType === eventType)
  }
  if (!event && correction.originalOccurredAt) {
    event = db.collections.attendanceEvents.find((row) => row.employeeId === employeeId && row.eventType === eventType && row.occurredAt === correction.originalOccurredAt)
  }
  const previousDate = event ? workDateOf(String(event.occurredAt)) : requestedDate || workDateOf(approvedValue)
  const before = event ? String(event.occurredAt) : 'missing'
  if (event) {
    event.occurredAt = approvedValue
    event.updatedAt = nowIso()
    event.version += 1
    event.eventType = eventType
    event.title = `${eventType.replaceAll('_', ' ')} corrected`
  } else {
    const employee = db.collections.employees.find((row) => row.id === employeeId)
    db.collections.attendanceEvents.unshift({
      id: newId('att'),
      companyId: employee?.companyId ?? 'co-harborline',
      siteId: employee?.siteId ?? null,
      departmentId: employee?.departmentId ?? null,
      teamId: employee?.teamId ?? null,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: 'system',
      version: 1,
      status: 'RECORDED',
      ref: `ATT-${db.collections.attendanceEvents.length + 1}`,
      title: `${eventType.replaceAll('_', ' ')} added by correction`,
      employeeId,
      eventType,
      occurredAt: approvedValue,
      source: 'MANUAL',
    })
  }
  const nextDate = workDateOf(approvedValue)
  correction.workDate = nextDate
  correction.approvedValue = approvedValue
  correction.beforeValue = before
  correction.afterValue = approvedValue
  recalculateAttendance(db, employeeId, previousDate)
  if (nextDate !== previousDate) recalculateAttendance(db, employeeId, nextDate)
}

export function executeClock(
  actor: Actor,
  action: ClockAction,
  input: { siteId?: string; latitude?: number; longitude?: number; idempotencyKey?: string },
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'attendance.clock.execute')) return fail(403, 'You do not have permission to clock attendance.')
  const replay = replayIdempotency<DemoRecord>(input.idempotencyKey, `${actor.userId}:${action}:${input.siteId ?? ''}`)
  if (replay) return replay
  const access = clockDecision(actor)
  if (!access.allowed) return fail(403, access.message)
  if (!actor.employeeId) return fail(403, 'This actor is not linked to an employee record.')
  const db = loadDb()
  const employee = db.collections.employees.find((row) => row.id === actor.employeeId)
  if (!employee) return fail(404, 'Employee record not found.')
  if (employee.attendanceRequired === false) return fail(422, 'Attendance is not required for this employee.')
  const siteId = input.siteId || String(employee.siteId || actor.siteIds[0] || '')
  if (!siteId || !actor.siteIds.includes(siteId)) return fail(422, 'Select a permitted work site.', { siteId: 'Site is not permitted.' })
  const policy = db.collections.attendancePolicies.find((row) => row.status === 'ACTIVE' && row.siteId === siteId)
  if (policy?.requireLocation === true && (input.latitude == null || input.longitude == null)) {
    return fail(422, 'Location is required for this site.', { latitude: 'Enter a latitude.', longitude: 'Enter a longitude.' })
  }
  if (input.latitude != null && (input.latitude < -90 || input.latitude > 90)) return fail(422, 'Latitude must be between -90 and 90.', { latitude: 'Latitude is out of range.' })
  if (input.longitude != null && (input.longitude < -180 || input.longitude > 180)) return fail(422, 'Longitude must be between -180 and 180.', { longitude: 'Longitude is out of range.' })
  const workDate = todayWorkDate()
  const state = clockState(eventsFor(db, actor.employeeId, workDate))
  if (!allowedClockActions(state).includes(action)) {
    return fail(409, `Action ${action.replaceAll('_', ' ')} is not valid while attendance is ${state}.`)
  }
  const occurredAt = nowIso()
  const event: DemoRecord = {
    id: newId('att'),
    companyId: actor.companyId,
    siteId,
    departmentId: actor.departmentId,
    teamId: actor.teamId,
    createdAt: occurredAt,
    updatedAt: occurredAt,
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `ATT-${db.collections.attendanceEvents.length + 1}`,
    title: `${employee.title} ${action.replaceAll('_', ' ').toLowerCase()}`,
    employeeId: actor.employeeId,
    eventType: action,
    occurredAt,
    source: 'WEB',
    latitude: input.latitude ?? null,
    longitude: input.longitude ?? null,
  }
  db.collections.attendanceEvents.unshift(event)
  const record = recalculateAttendance(db, actor.employeeId, workDate)
  appendAudit(db, actor, `attendance.${action.toLowerCase()}`, 'attendanceEvents', event, undefined, `${state} → ${clockState(eventsFor(db, actor.employeeId, workDate))}`)
  saveDb(db)
  const result = { ok: true as const, data: record }
  rememberIdempotency(input.idempotencyKey, `${actor.userId}:${action}:${input.siteId ?? ''}`, result)
  return result
}

export function submitCorrection(
  actor: Actor,
  payload: Record<string, unknown>,
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'attendance.correction.create')) return fail(403, 'You cannot submit an attendance correction.')
  const correctionAccess = evaluateAccess(actor, { kind: 'command', permission: 'attendance.correction.create' })
  if (!correctionAccess.allowed) return fail(403, correctionAccess.message)
  const db = loadDb()
  const record = payload.attendanceRecordId
    ? db.collections.attendanceRecords.find((row) => row.id === payload.attendanceRecordId)
    : undefined
  const workDate = String(payload.workDate || record?.workDate || todayWorkDate())
  const eventType = String(payload.requestedEventType || 'CLOCK_IN')
  const event = payload.eventId
    ? db.collections.attendanceEvents.find((row) => row.id === payload.eventId)
    : actor.employeeId
      ? eventsFor(db, actor.employeeId, workDate).find((row) => row.eventType === eventType)
      : undefined
  return createRecord(actor, 'attendanceCorrections', 'attendance.correction.create', {
    ...payload,
    employeeId: actor.employeeId,
    workDate,
    originalEventType: payload.originalEventType || event?.eventType || eventType,
    originalOccurredAt: payload.originalOccurredAt || event?.occurredAt || record?.clockInAt || null,
    eventId: payload.eventId || event?.id || null,
    attendanceRecordId: payload.attendanceRecordId || record?.id || null,
  })
}

export function markNotificationRead(actor: Actor, id: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'inbox.view')) return fail(403, 'You cannot open the inbox.')
  const db = loadDb()
  const record = db.collections.notifications.find((row) => row.id === id)
  if (!record) return fail(404, 'Notification not found.')
  if (!inScope(actor, 'notifications', record)) return fail(403, 'This notification is outside your inbox.')
  record.status = 'READ'
  record.updatedAt = nowIso()
  record.version += 1
  saveDb(db)
  return { ok: true, data: record }
}

export function clockSnapshot(actor: Actor): {
  state: ReturnType<typeof clockState>
  actions: ClockAction[]
  events: DemoRecord[]
  record: DemoRecord | undefined
  roster: DemoRecord | undefined
  shift: DemoRecord | undefined
} {
  const db = loadDb()
  const employeeId = actor.employeeId ?? ''
  const workDate = todayWorkDate()
  const events = employeeId ? eventsFor(db, employeeId, workDate) : []
  const roster = employeeId ? db.collections.rosters.find((row) => row.employeeId === employeeId && row.workDate === workDate) : undefined
  const shift = roster?.shiftId ? db.collections.shifts.find((row) => row.id === roster.shiftId) : undefined
  const record = employeeId ? db.collections.attendanceRecords.find((row) => row.employeeId === employeeId && row.workDate === workDate) : undefined
  const state = clockState(events)
  return { state, actions: allowedClockActions(state), events, record, roster, shift }
}

function validatePayload(
  actor: Actor,
  db: DemoDb,
  collection: CollectionName,
  payload: Record<string, unknown>,
  current: DemoRecord | null,
): Record<string, string> | null {
  const fields: Record<string, string> = {}
  if (collection === 'users' || collection === 'platformUsers') {
    const email = normalizeEmail(String(payload.email ?? ''))
    if (!email || !email.includes('@')) fields.email = 'Enter a valid login email.'
    const duplicate = db.collections[collection].find((row) => normalizeEmail(String(row.email)) === email && row.id !== current?.id)
    if (duplicate) fields.email = 'This email is already used.'
    if (!String(payload.displayName ?? '').trim()) fields.displayName = 'Display name is required.'
    if (collection === 'users') {
      const roles = Array.isArray(payload.roles) ? payload.roles.map(String) : []
      if (!roles.length) fields.roles = 'Select at least one role.'
      const blocked = roles.filter((id) => db.collections.roles.find((role) => role.id === id)?.grantable === false)
      if (blocked.length) fields.roles = 'You cannot grant a platform role.'
      const scopeType = String(payload.scopeType ?? '')
      if (!scopeType) fields.scopeType = 'Select a data scope.'
      if (scopeType === 'SYSTEM') fields.scopeType = 'SYSTEM scope is reserved for platform actors.'
      const scopeIds = Array.isArray(payload.scopeIds) ? payload.scopeIds : []
      if (scopeType && scopeType !== 'COMPANY' && scopeType !== 'OWN' && scopeIds.length === 0) {
        fields.scopeIds = 'Select scope targets for this data scope.'
      }
      if (payload.employeeId) {
        const employee = db.collections.employees.find((row) => row.id === payload.employeeId)
        if (!employee || employee.companyId !== actor.companyId) fields.employeeId = 'Linked employee must belong to this company.'
      }
    }
  }
  if (collection === 'sites') {
    const code = String(payload.siteCode ?? '').trim().toUpperCase()
    if (!code) fields.siteCode = 'Site code is required.'
    const businessId = resolveWorkContext(actor, db).businessId
    const duplicate = db.collections.sites.find((row) => String(row.siteCode).toUpperCase() === code && row.id !== current?.id && (!businessId || row.businessId === businessId))
    if (duplicate) fields.siteCode = 'Site code must be unique in this business.'
    const company = db.collections.companies.find((row) => row.id === actor.companyId)
    if (!current && company?.organizationStructureEnabled === false) fields.siteCode = 'Turn on organization structure before creating a site.'
    if (!String(payload.name ?? '').trim()) fields.name = 'Site name is required.'
    if (!String(payload.timezone ?? '').trim()) fields.timezone = 'Select an IANA timezone.'
  }
  if (collection === 'locations') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Location name is required.'
    if (payload.parentId) {
      if (payload.parentId === current?.id) fields.parentId = 'A location cannot be its own parent.'
      const parent = db.collections.locations.find((row) => row.id === payload.parentId)
      if (!parent) fields.parentId = 'Parent location was not found.'
      if (parent && current && isDescendant(db, current.id, String(payload.parentId))) fields.parentId = 'This parent would create a cycle.'
      const siteId = payload.siteId ?? current?.siteId
      if (parent && siteId && parent.siteId !== siteId) fields.parentId = `Parent ${String(payload.parentId)} is not on this site.`
      if (parent && parent.businessId && parent.businessId !== resolveWorkContext(actor, db).businessId) fields.parentId = 'Parent location belongs to another business.'
    }
  }
  if (collection === 'employees') {
    const no = String(payload.employeeNo ?? '').trim().toUpperCase()
    if (!no) fields.employeeNo = 'Employee number is required.'
    const duplicate = db.collections.employees.find((row) => String(row.employeeNo).toUpperCase() === no && row.id !== current?.id)
    if (duplicate) fields.employeeNo = 'Employee number must be unique.'
    if (!String(payload.firstName ?? '').trim()) fields.firstName = 'First name is required.'
    if (String(payload.firstName ?? '').length > 100) fields.firstName = 'First name must be 100 characters or fewer.'
    if (payload.managerEmployeeId && payload.managerEmployeeId === current?.id) fields.managerEmployeeId = 'An employee cannot manage themselves.'
    if (payload.managerEmployeeId && managerCycle(db, current?.id ?? '', String(payload.managerEmployeeId))) {
      fields.managerEmployeeId = 'This manager assignment would create a reporting cycle.'
    }
    if (payload.workEmail) {
      const email = normalizeEmail(String(payload.workEmail))
      if (!email.includes('@')) fields.workEmail = 'Enter a valid work email.'
      const duplicateEmail = db.collections.employees.find((row) => row.workEmail && normalizeEmail(String(row.workEmail)) === email && row.id !== current?.id)
      if (duplicateEmail) fields.workEmail = 'This work email is already used.'
    }
    const hireDate = payload.hireDate ?? current?.hireDate
    const terminationDate = payload.terminationDate ?? current?.terminationDate
    if (invalidDate(payload.hireDate)) fields.hireDate = 'Enter a valid hire date.'
    if (invalidDate(payload.terminationDate)) fields.terminationDate = 'Enter a valid termination date.'
    if (terminationDate && hireDate && String(terminationDate) < String(hireDate)) {
      fields.terminationDate = 'Termination date cannot precede hire date.'
    }
    if (payload.departmentId && payload.primarySiteId) {
      const department = db.collections.departments.find((row) => row.id === payload.departmentId)
      if (department && department.siteId !== payload.primarySiteId) fields.departmentId = 'Department must belong to the selected site.'
    }
    if (payload.teamId && payload.departmentId) {
      const team = db.collections.teams.find((row) => row.id === payload.teamId)
      if (team && team.departmentId !== payload.departmentId) fields.teamId = 'Team must belong to the selected department.'
    }
  }
  if (collection === 'departments') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Department name is required.'
    if (!payload.siteId) fields.siteId = 'Select a site.'
  }
  if (collection === 'teams') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Team name is required.'
    if (!payload.departmentId) fields.departmentId = 'Select a department.'
  }
  if (collection === 'shifts') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Shift name is required.'
    if (!payload.startTime || !payload.endTime) fields.startTime = 'Start and end times are required.'
  }
  if (collection === 'rosters') {
    if (!payload.employeeId) fields.employeeId = 'Select an employee.'
    if (!payload.shiftId) fields.shiftId = 'Select a shift.'
    if (!payload.workDate) fields.workDate = 'Select a work date.'
  }
  if (collection === 'attendancePolicies') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Policy name is required.'
  }
  if (collection === 'leaveRequests') {
    if (!payload.employeeId && actor.employeeId) payload.employeeId = actor.employeeId
    if (!payload.employeeId) fields.employeeId = 'Select an employee.'
    if (!payload.startDate || !payload.endDate) fields.startDate = 'Start and end dates are required.'
    if (payload.startDate && payload.endDate && String(payload.endDate) < String(payload.startDate)) fields.endDate = 'End date cannot precede start date.'
    if (!String(payload.reason ?? '').trim()) fields.reason = 'Enter a reason.'
  }
  if (collection === 'tasks') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Task title is required.'
    if (String(payload.title ?? '').length > 220) fields.title = 'Task title must be 220 characters or fewer.'
    const startsAt = payload.startsAt ?? current?.startsAt
    const dueAt = payload.dueAt ?? current?.dueAt
    if (invalidDate(payload.startsAt)) fields.startsAt = 'Enter a valid start time.'
    if (invalidDate(payload.dueAt)) fields.dueAt = 'Enter a valid due time.'
    if (startsAt && dueAt && String(dueAt) < String(startsAt)) fields.dueAt = 'Due time must be on or after the start time.'
    const assignees = Array.isArray(payload.assigneeEmployeeIds) ? payload.assigneeEmployeeIds.map(String) : []
    if (actor.scope === 'TEAM/DEPARTMENT' && assignees.some((id) => {
      const employee = db.collections.employees.find((row) => row.id === id)
      return !employee || (employee.teamId !== actor.teamId && employee.departmentId !== actor.departmentId)
    })) fields.assigneeEmployeeIds = 'Assign only active members of your team or department.'
  }
  if (collection === 'serviceRequests') {
    if (!payload.category && !payload.categoryId) fields.categoryId = 'Select a category.'
    if (!String(payload.title ?? '').trim()) fields.title = 'Issue title is required.'
    if (String(payload.title ?? '').length > 220) fields.title = 'Issue title must be 220 characters or fewer.'
    if (!String(payload.description ?? '').trim()) fields.description = 'Describe the issue.'
    if (!payload.siteId) fields.siteId = 'Select a site.'
    if (!payload.locationId) fields.locationId = 'Select a location.'
    if (payload.locationId && payload.siteId) {
      const location = db.collections.locations.find((row) => row.id === payload.locationId)
      if (!location || location.siteId !== payload.siteId) fields.locationId = 'Location must belong to the selected site.'
    }
    if (payload.assetId) {
      const asset = db.collections.assets.find((row) => row.id === payload.assetId)
      if (!asset || asset.siteId !== payload.siteId) fields.assetId = 'Asset must belong to the selected site.'
    }
  }
  if (collection === 'attendanceCorrections') {
    if (!payload.requestedOccurredAt) fields.requestedOccurredAt = 'Enter the requested time.'
    if (!String(payload.reason ?? '').trim()) fields.reason = 'Explain the correction.'
  }
  if (collection === 'lostFound') {
    if (!payload.roomId) fields.roomId = 'Select the room where the item was found.'
    if (payload.roomId) {
      const room = db.collections.rooms.find((row) => row.id === payload.roomId)
      if (!room || (actor.siteIds.length && room.siteId && !actor.siteIds.includes(String(room.siteId)))) fields.roomId = 'Room must belong to your site.'
    }
    if (!payload.foundAt) fields.foundAt = 'Enter when the item was found.'
    if (!payload.itemCategory) fields.itemCategory = 'Select an item category.'
    if (!String(payload.description ?? '').trim()) fields.description = 'Describe the item.'
    if (!String(payload.storageLocation ?? '').trim()) fields.storageLocation = 'Enter the storage location.'
  }
  if (collection === 'handovers') {
    if (!String(payload.notes ?? '').trim()) fields.notes = 'Enter handover notes for the incoming shift.'
    if (!payload.shiftDate) fields.shiftDate = 'Select the shift date.'
  }
  if (collection === 'consumables') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Item name is required.'
    if (payload.quantity == null || Number(payload.quantity) < 0) fields.quantity = 'Quantity must be 0 or more.'
    if (payload.reorderPoint != null && Number(payload.reorderPoint) < 0) fields.reorderPoint = 'Reorder point cannot be negative.'
  }
  if (collection === 'pmPlans') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Plan name is required.'
    if (!payload.assetId) fields.assetId = 'Select an asset.'
    if (!payload.nextDueAt) fields.nextDueAt = 'Enter the next due date.'
  }
  if (collection === 'meetings') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Meeting title is required.'
    if (!payload.startsAt) fields.startsAt = 'Start time is required.'
    if (!payload.endsAt) fields.endsAt = 'End time is required.'
    if (invalidDate(payload.startsAt)) fields.startsAt = 'Enter a valid start time.'
    if (invalidDate(payload.endsAt)) fields.endsAt = 'Enter a valid end time.'
    if (payload.startsAt && payload.endsAt && String(payload.endsAt) <= String(payload.startsAt)) fields.endsAt = 'End time must be after the start time.'
    if (!String(payload.timezone ?? '').trim()) fields.timezone = 'Select a timezone.'
    const participants = Array.isArray(payload.participantEmployeeIds) ? payload.participantEmployeeIds : Array.isArray(payload.participants) ? payload.participants : []
    if (!participants.length) fields.participantEmployeeIds = 'Select at least one participant.'
    if (payload.virtualMeetingUrl && !/^https?:\/\/\S+$/i.test(String(payload.virtualMeetingUrl))) fields.virtualMeetingUrl = 'Enter a valid meeting URL.'
    if (payload.locationId) {
      const location = db.collections.locations.find((row) => row.id === payload.locationId)
      if (!location || location.status !== 'ACTIVE') fields.locationId = 'Select an active meeting room or resource.'
      else if (actor.siteIds.length && location.siteId && !actor.siteIds.includes(String(location.siteId))) fields.locationId = 'This room is outside your site scope.'
    }
    if (payload.locationId && payload.startsAt && payload.endsAt && !fields.locationId) {
      const clash = db.collections.meetings.find((row) => row.id !== current?.id && row.locationId === payload.locationId && row.status !== 'CANCELLED' && String(row.startsAt) < String(payload.endsAt) && String(row.endsAt) > String(payload.startsAt))
      if (clash) fields.locationId = `${clash.ref} already books this room during that time.`
    }
  }
  if (collection === 'tenants') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Tenant name is required.'
    if (!String(payload.contactEmail ?? '').includes('@')) fields.contactEmail = 'Enter a contact email.'
  }
  if (collection === 'roles') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Role name is required.'
  }
  if (collection === 'approvalRules') {
    if (!String(payload.title ?? '').trim()) fields.title = 'Rule name is required.'
    if (!String(payload.trigger ?? '').trim()) fields.trigger = 'Describe the trigger.'
  }
  return Object.keys(fields).length ? fields : null
}

function invalidDate(value: unknown): boolean {
  if (value == null || value === '') return false
  return !Number.isFinite(Date.parse(String(value)))
}

function managerCycle(db: DemoDb, employeeId: string, managerId: string): boolean {
  let current: string | null = managerId
  const seen = new Set<string>()
  while (current) {
    if (current === employeeId) return true
    if (seen.has(current)) return true
    seen.add(current)
    const manager = db.collections.employees.find((row) => row.id === current)
    current = manager?.managerEmployeeId ? String(manager.managerEmployeeId) : null
  }
  return false
}

function isDescendant(db: DemoDb, ancestorId: string, nodeId: string): boolean {
  let current = db.collections.locations.find((row) => row.id === nodeId)
  const seen = new Set<string>()
  while (current?.parentId) {
    if (current.parentId === ancestorId) return true
    if (seen.has(String(current.parentId))) return true
    seen.add(String(current.parentId))
    current = db.collections.locations.find((row) => row.id === current?.parentId)
  }
  return false
}

function buildRecord(actor: Actor, db: DemoDb, collection: CollectionName, payload: Record<string, unknown>): DemoRecord {
  const stamp = nowIso()
  const id = newId(collection.slice(0, 3))
  const base: DemoRecord = {
    id,
    companyId: collection === 'tenants' || collection === 'plans' || collection === 'catalogModules' || collection === 'platformUsers' || collection === 'featureFlags' || collection === 'healthServices' ? null : actor.companyId,
    businessId: TENANT_WIDE_COLLECTIONS.has(collection) || collection === 'tenants' || collection === 'plans' ? null : resolveWorkContext(actor, db).businessId,
    siteId: (payload.siteId as string) ?? (payload.primarySiteId as string) ?? null,
    departmentId: (payload.departmentId as string) ?? null,
    teamId: (payload.teamId as string) ?? null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: '',
    title: '',
    ...payload,
  }

  if (collection === 'users') {
    base.email = normalizeEmail(String(payload.email))
    base.displayName = String(payload.displayName)
    base.title = String(payload.displayName)
    base.ref = `USR-${db.collections.users.length + 1}`.padStart(6, '0')
    base.status = payload.sendInvite ? 'INVITED' : 'CREATED'
    base.roles = payload.roles
    base.scopeIds = payload.scopeIds ?? []
  } else if (collection === 'platformUsers') {
    base.email = normalizeEmail(String(payload.email))
    base.title = String(payload.displayName)
    base.displayName = String(payload.displayName)
    base.ref = `PU-${db.collections.platformUsers.length + 1}`.padStart(3, '0')
    base.status = payload.sendInvite ? 'INVITED' : 'CREATED'
    base.scopeType = 'SYSTEM'
  } else if (collection === 'sites') {
    base.siteCode = String(payload.siteCode).trim().toUpperCase()
    base.ref = base.siteCode as string
    base.title = String(payload.name)
    base.name = String(payload.name)
    base.status = payload.isActive === false ? 'INACTIVE' : 'ACTIVE'
    base.isActive = base.status === 'ACTIVE'
    base.siteId = id
  } else if (collection === 'locations') {
    base.ref = String(payload.ref || `LOC-${db.collections.locations.length + 1}`)
    base.title = String(payload.title)
    base.status = 'ACTIVE'
  } else if (collection === 'employees') {
    base.employeeNo = String(payload.employeeNo).trim().toUpperCase()
    base.ref = String(base.employeeNo)
    base.title = `${String(payload.firstName)} ${String(payload.lastName ?? '')}`.trim()
    base.firstName = String(payload.firstName).trim()
    base.lastName = String(payload.lastName ?? '').trim()
    base.workEmail = payload.workEmail ? normalizeEmail(String(payload.workEmail)) : ''
    base.status = 'PENDING'
    base.employmentStatus = 'PENDING'
    base.siteId = (payload.primarySiteId as string) ?? null
    base.attendanceRequired = payload.attendanceRequired !== false
  } else if (collection === 'departments') {
    base.ref = String(payload.code || `DEP-${db.collections.departments.length + 1}`).toUpperCase()
    base.title = String(payload.title)
    base.departmentId = id
    base.status = 'ACTIVE'
  } else if (collection === 'teams') {
    const department = db.collections.departments.find((row) => row.id === payload.departmentId)
    base.ref = String(payload.code || `TM-${db.collections.teams.length + 1}`).toUpperCase()
    base.title = String(payload.title)
    base.teamId = id
    base.siteId = (payload.siteId as string) ?? department?.siteId ?? null
    base.departmentId = (payload.departmentId as string) ?? null
    base.status = 'ACTIVE'
  } else if (collection === 'shifts') {
    base.ref = String(payload.code || `SH-${db.collections.shifts.length + 1}`).toUpperCase()
    base.title = String(payload.title)
    base.status = 'ACTIVE'
  } else if (collection === 'rosters') {
    const employee = db.collections.employees.find((row) => row.id === payload.employeeId)
    const shift = db.collections.shifts.find((row) => row.id === payload.shiftId)
    base.ref = `RST-${db.collections.rosters.length + 1}`
    base.title = `${employee?.title ?? 'Employee'} · ${shift?.title ?? 'Shift'} · ${String(payload.workDate)}`
    base.employeeId = payload.employeeId
    base.siteId = (employee?.siteId as string) ?? (shift?.siteId as string) ?? null
    base.departmentId = (employee?.departmentId as string) ?? null
    base.teamId = (employee?.teamId as string) ?? null
    base.status = 'SCHEDULED'
    base.occurredAt = `${String(payload.workDate)}T03:00:00.000Z`
  } else if (collection === 'attendancePolicies') {
    base.ref = `POL-${db.collections.attendancePolicies.length + 1}`
    base.title = String(payload.title)
    base.status = 'ACTIVE'
    base.graceMinutes = Number(payload.graceMinutes ?? 15)
  } else if (collection === 'leaveRequests') {
    const employeeId = String(payload.employeeId || actor.employeeId || '')
    const employee = db.collections.employees.find((row) => row.id === employeeId)
    base.ref = `LV-${db.collections.leaveRequests.length + 1}`
    base.title = `${employee?.title ?? 'Employee'} · ${String(payload.leaveType ?? 'Leave')}`
    base.employeeId = employeeId
    base.siteId = employee?.siteId ?? null
    base.departmentId = employee?.departmentId ?? null
    base.teamId = employee?.teamId ?? null
    base.status = 'PENDING'
    base.occurredAt = nowIso()
  } else if (collection === 'tasks') {
    base.ref = `TSK-${2400 + db.collections.tasks.length + 1}`
    base.title = String(payload.title).trim()
    base.status = 'OPEN'
    base.priority = String(payload.priority || 'MEDIUM')
    base.requiresVerification = payload.requiresVerification === true
    base.ownerEmployeeId = actor.employeeId
    base.assigneeEmployeeIds = Array.isArray(payload.assigneeEmployeeIds) && payload.assigneeEmployeeIds.length
      ? payload.assigneeEmployeeIds
      : actor.employeeId ? [actor.employeeId] : []
    const checklist = normalizeChecklist(payload.checklist)
    const selectedTemplate = db.collections.checklistTemplates.find((row) => row.id === payload.checklistTemplateId && row.appliesTo === 'TASK')
      ?? db.collections.checklistTemplates.find((row) => row.appliesTo === 'TASK' && row.status === 'ACTIVE')
    base.checklist = checklist.length ? checklist : (Array.isArray(selectedTemplate?.items) ? selectedTemplate.items : [])
    base.checklistTemplateId = selectedTemplate?.id ?? null
    base.attachments = normalizeAttachments(payload.attachments, actor)
    base.siteId = (payload.siteId as string) ?? actor.siteIds[0] ?? null
    base.departmentId = (payload.departmentId as string) ?? actor.departmentId
    base.teamId = actor.teamId ?? (db.collections.employees.find((row) => row.id === (base.assigneeEmployeeIds as string[])[0])?.teamId as string) ?? null
  } else if (collection === 'serviceRequests') {
    base.ref = `SR-${1180 + db.collections.serviceRequests.length + 1}`
    base.title = String(payload.title).trim()
    base.status = 'NEW'
    base.priority = String(payload.priority || 'MEDIUM')
    base.category = String(payload.categoryId || payload.category)
    base.categoryId = base.category
    base.requesterEmployeeId = actor.employeeId
    base.attachments = normalizeAttachments(payload.attachments, actor)
    base.siteId = (payload.siteId as string) ?? actor.siteIds[0] ?? null
    base.departmentId = base.siteId === 'site-hrc' ? 'dept-fac-hrc' : 'dept-fac'
    base.slaDueAt = slaFor(String(base.priority))
    base.occurredAt = nowIso()
  } else if (collection === 'attendanceCorrections') {
    const employeeId = actor.employeeId ?? String(payload.employeeId ?? '')
    const employee = db.collections.employees.find((row) => row.id === employeeId)
    base.ref = `COR-${db.collections.attendanceCorrections.length + 1}`
    base.title = `${employee?.title ?? 'Employee'} correction`
    base.employeeId = employeeId
    base.siteId = employee?.siteId ?? null
    base.departmentId = employee?.departmentId ?? null
    base.teamId = employee?.teamId ?? null
    base.status = 'PENDING'
    base.occurredAt = nowIso()
    base.requestedEventType = payload.requestedEventType || 'CLOCK_IN'
  } else if (collection === 'roles') {
    base.ref = `ROLE-${db.collections.roles.length + 1}`
    base.title = String(payload.title)
    base.grantable = true
    base.status = 'ACTIVE'
  } else if (collection === 'approvalRules') {
    base.ref = `AR-${db.collections.approvalRules.length + 1}`.padStart(5, '0')
    base.title = String(payload.title)
    base.status = 'ACTIVE'
  } else if (collection === 'tenants') {
    base.ref = `TEN-${1000 + db.collections.tenants.length + 1}`
    base.title = String(payload.title)
    base.status = 'PROVISIONING'
    base.companyId = newId('co')
  } else if (collection === 'plans') {
    base.ref = `PLN-${db.collections.plans.length + 1}`
    base.title = String(payload.title)
    base.status = 'DRAFT'
  } else if (collection === 'catalogModules') {
    base.ref = `MOD-${db.collections.catalogModules.length + 1}`
    base.title = String(payload.title)
    base.status = 'DRAFT'
  } else if (collection === 'featureFlags') {
    base.ref = `FLG-${db.collections.featureFlags.length + 1}`
    base.title = String(payload.title)
    base.status = 'DISABLED'
  } else if (collection === 'lostFound') {
    const room = db.collections.rooms.find((row) => row.id === payload.roomId)
    base.ref = `LF-${db.collections.lostFound.length + 1}`.padStart(4, '0')
    base.title = String(payload.description).trim().slice(0, 80)
    base.status = 'FOUND'
    base.roomId = payload.roomId
    base.siteId = room?.siteId ?? actor.siteIds[0] ?? null
    base.departmentId = actor.departmentId
    base.teamId = actor.teamId
    base.foundByEmployeeId = actor.employeeId
    base.foundBy = actor.name
    base.foundAt = payload.foundAt
    base.itemCategory = payload.itemCategory
    base.description = payload.description
    base.storageLocation = payload.storageLocation
    base.attachments = normalizeAttachments(payload.photo ?? payload.attachments, actor)
    base.occurredAt = String(payload.foundAt ?? nowIso())
  } else if (collection === 'handovers') {
    base.ref = `HO-${db.collections.handovers.length + 1}`.padStart(4, '0')
    base.title = `Handover ${String(payload.shiftDate)} · ${actor.name}`
    base.status = 'LOGGED'
    base.siteId = actor.siteIds[0] ?? null
    base.departmentId = actor.departmentId
    base.teamId = actor.teamId
    base.employeeId = actor.employeeId
    base.shiftDate = payload.shiftDate
    base.notes = payload.notes
    base.pendingWork = payload.pendingWork ?? ''
    base.occurredAt = nowIso()
  } else if (collection === 'consumables') {
    base.ref = `CON-${db.collections.consumables.length + 1}`.padStart(4, '0')
    base.title = String(payload.title).trim()
    base.status = 'ACTIVE'
    base.siteId = (payload.siteId as string) ?? actor.siteIds[0] ?? null
    base.departmentId = actor.departmentId ?? 'dept-hk'
    base.quantity = Number(payload.quantity ?? 0)
    base.unit = payload.unit || 'pcs'
    base.reorderPoint = Number(payload.reorderPoint ?? 0)
    base.category = payload.category || 'LINEN'
  } else if (collection === 'meetings') {
    const participants = Array.isArray(payload.participantEmployeeIds) ? payload.participantEmployeeIds.map(String) : Array.isArray(payload.participants) ? payload.participants.map(String) : []
    const location = db.collections.locations.find((row) => row.id === payload.locationId)
    base.ref = `MTG-${300 + db.collections.meetings.length + 1}`
    base.title = String(payload.title).trim()
    base.status = 'SCHEDULED'
    base.description = payload.description ?? ''
    base.startsAt = payload.startsAt
    base.endsAt = payload.endsAt
    base.timezone = payload.timezone || 'Asia/Dhaka'
    base.participantEmployeeIds = participants
    base.organizerEmployeeId = actor.employeeId
    base.locationId = payload.locationId ?? null
    base.siteId = location?.siteId ?? actor.siteIds[0] ?? null
    base.departmentId = actor.departmentId
    base.teamId = actor.teamId
    base.virtualMeetingUrl = payload.virtualMeetingUrl ?? ''
    base.agendaItems = Array.isArray(payload.agendaItems) ? payload.agendaItems : []
    base.attachments = normalizeAttachments(payload.attachments, actor)
    base.minutes = ''
    base.actionItems = []
    base.occurredAt = String(payload.startsAt)
  } else if (collection === 'pmPlans') {
    const asset = db.collections.assets.find((row) => row.id === payload.assetId)
    base.ref = `PM-${db.collections.pmPlans.length + 1}`.padStart(4, '0')
    base.title = String(payload.title).trim()
    base.status = 'SCHEDULED'
    base.assetId = payload.assetId
    base.siteId = asset?.siteId ?? actor.siteIds[0] ?? null
    base.departmentId = actor.departmentId ?? 'dept-fac'
    base.frequency = payload.frequency || 'MONTHLY'
    base.nextDueAt = payload.nextDueAt
    base.slaDueAt = payload.nextDueAt
  } else {
    base.ref = String(payload.ref || id.toUpperCase())
    base.title = String(payload.title || payload.name || payload.displayName || base.ref)
  }
  return base
}

function normalizeChecklist(value: unknown): Array<{ id: string; label: string; required: boolean }> {
  if (!Array.isArray(value)) return []
  return value
    .map((item, index) => {
      if (typeof item === 'string') return { id: `c${index + 1}`, label: item, required: true }
      const row = item as { id?: string; label?: string; required?: boolean }
      return { id: row.id || `c${index + 1}`, label: String(row.label ?? '').trim(), required: row.required !== false }
    })
    .filter((item) => item.label)
}

function normalizeAttachments(value: unknown, actor: Actor): Array<Record<string, unknown>> {
  if (!Array.isArray(value)) return []
  return value.map((item, index) => {
    const file = item as { uid?: string; name?: string; size?: number; type?: string }
    return {
      id: file.uid || `att-${index + 1}`,
      name: file.name || `Evidence ${index + 1}`,
      size: file.size ?? 0,
      mime: file.type || 'application/octet-stream',
      uploadedBy: actor.userId,
      uploadedAt: nowIso(),
      scanStatus: 'CLEAN',
    }
  })
}

function syncRoomFromAssignment(db: DemoDb, assignment: DemoRecord, actionKey: string): void {
  const room = db.collections.rooms.find((row) => row.id === assignment.roomId)
  if (!room) return
  if (actionKey === 'accept' || actionKey === 'start') room.status = 'CLEANING'
  if (actionKey === 'submit_inspection') room.status = 'PENDING_INSPECTION'
  if (actionKey === 'pass') {
    const hold = db.collections.roomRestrictions?.find((row) => row.roomId === room.id && row.status === 'ACTIVE')
    const harborProposal = room.businessId && room.businessId !== 'bus-harborline-legacy'
    if (hold) {
      room.status = room.status === 'PENDING_INSPECTION' ? 'PENDING_INSPECTION' : String(room.status)
      room.releaseBlocked = true
      assignment.releaseNote = 'Inspection passed. The maintenance hold still blocks release. HRS-DEC-003 stays open.'
    } else if (harborProposal) {
      room.status = 'INSPECTED'
      room.releaseBlocked = true
      assignment.releaseNote = 'Labeled Harbor proposal: inspection passed. Room release is separate and is not performed here. HRS-DEC-003 stays open.'
    } else {
      room.status = 'READY'
    }
  }
  if (actionKey === 'rework' || actionKey === 'fail') room.status = 'REWORK'
  room.updatedAt = nowIso()
  room.version += 1
  if (actionKey === 'start' && !assignment.startedAt) assignment.startedAt = nowIso()
  if (actionKey === 'submit_inspection') assignment.submittedAt = nowIso()
  if (actionKey === 'pass') assignment.completedAt = nowIso()
}

function slaFor(priority: string): string {
  const hours = priority === 'CRITICAL' ? 2 : priority === 'HIGH' ? 8 : priority === 'LOW' ? 48 : 24
  return new Date(Date.now() + hours * 3600000).toISOString()
}

export function dashboardSnapshot(actor: Actor): DemoDb['collections'] {
  const db = loadDb()
  const scoped = { ...db.collections }
  ;(Object.keys(scoped) as CollectionName[]).forEach((key) => {
    scoped[key] = db.collections[key].filter((record) => {
      if (actor.scope === 'SYSTEM') return true
      if (!canView(actor, key) && !['sites', 'employees', 'tasks', 'approvals', 'integrations', 'auditEvents', 'serviceRequests', 'workOrders', 'housekeepingAssignments', 'meetings', 'securityEvents'].includes(key)) {
        return inScope(actor, key, record)
      }
      return inScope(actor, key, record)
    })
  })
  return scoped
}
