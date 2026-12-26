import { actorHas } from '../auth/actors'
import { WORKFLOWS } from '../metadata/workflows'
import type { Actor, ApiResult, CollectionName, DemoDb, DemoRecord, ListQuery } from '../types/domain'
import { loadDb, newId, nowIso, saveDb } from './db'
import { inScope } from './scope'

const VIEW_PERMISSION: Partial<Record<CollectionName, string[]>> = {
  tenants: ['platform.tenant.manage'],
  plans: ['platform.plan.manage'],
  subscriptions: ['platform.plan.manage', 'platform.tenant.manage'],
  catalogModules: ['platform.catalog.manage'],
  platformUsers: ['platform.user.manage'],
  healthServices: ['platform.health.view'],
  featureFlags: ['platform.flag.manage'],
  companies: ['core.tenant.configure'],
  sites: ['core.tenant.configure', 'site.dashboard.view', 'workforce.employee.view'],
  locations: ['core.tenant.configure', 'site.dashboard.view'],
  departments: ['core.tenant.configure', 'workforce.employee.view', 'workforce.department.manage'],
  teams: ['core.tenant.configure', 'workforce.employee.view', 'workforce.team.manage'],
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
  rooms: ['housekeeping.assignment.view', 'site.dashboard.view'],
  housekeepingAssignments: ['housekeeping.assignment.view', 'housekeeping.cleaning.execute', 'housekeeping.inspection.verify'],
  assets: ['assets.asset.view'],
  meetings: ['meetings.meeting.view', 'meetings.meeting.create'],
  approvals: ['approval.view', '*.approve', 'core.tenant.configure'],
  auditEvents: ['audit.view'],
  sessions: ['security.view', 'audit.view'],
  devices: ['security.view'],
  securityEvents: ['security.view', 'audit.view'],
  deniedActions: ['security.view', 'audit.view'],
  syncConflicts: ['security.view'],
  attendanceEvents: ['attendance.clock.execute', 'attendance.correction.approve', 'site.dashboard.view'],
}

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function canView(actor: Actor, collection: CollectionName): boolean {
  const needed = VIEW_PERMISSION[collection] ?? []
  return needed.some((permission) => actorHas(actor, permission))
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
    const current = record[key] ?? (key === 'site_id' ? record.siteId : undefined)
    if (Array.isArray(value)) return value.map(String).includes(String(current ?? record.status))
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
  if (!canView(actor, collection)) return fail(403, 'You do not have permission to view this list.')
  const db = loadDb()
  let rows = db.collections[collection].filter((record) => inScope(actor, collection, record))
  if (query.search) rows = rows.filter((record) => matchesSearch(record, query.search ?? '', searchFields))
  rows = rows.filter((record) => matchesFilters(record, query.filters) && inDateRange(record, query.filters))
  rows = sortRecords(rows, sort)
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

export function getRecord(actor: Actor, collection: CollectionName, id: string): ApiResult<DemoRecord> {
  if (!canView(actor, collection)) return fail(403, 'You do not have permission to open this record.')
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
    plans: 'plans',
    tenants: 'tenants',
  }
  const collection = map[source]
  if (!collection) return fail(404, 'Unknown option source.')
  let rows = db.collections[collection]
  if (actor.companyId && collection !== 'plans' && collection !== 'tenants') {
    rows = rows.filter((row) => !row.companyId || row.companyId === actor.companyId)
  }
  if (actor.siteIds.length && ['sites', 'departments', 'teams', 'locations', 'assets', 'rooms', 'employees'].includes(collection)) {
    if (actor.scope !== 'COMPANY' && actor.scope !== 'COMPANY/SITE' && actor.scope !== 'SYSTEM') {
      rows = rows.filter((row) => !row.siteId || actor.siteIds.includes(String(row.siteId)) || row.id === actor.siteIds[0])
    }
  }
  if (dependsOnValue) {
    rows = rows.filter((row) => row.siteId === dependsOnValue || row.departmentId === dependsOnValue || row.parentId === dependsOnValue || row.primarySiteId === dependsOnValue)
  }
  if (source === 'roles') rows = rows.filter((row) => row.grantable !== false && row.status === 'ACTIVE')
  return {
    ok: true,
    data: rows.map((row) => ({
      label: `${row.ref} · ${row.title}`,
      value: row.id,
      parentId: (row.parentId as string | null) ?? null,
    })),
  }
}

function appendAudit(db: DemoDb, actor: Actor, action: string, collection: CollectionName, record: DemoRecord, comment?: string): void {
  const event: DemoRecord = {
    id: newId('aud'),
    companyId: record.companyId,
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
  })
  record.activity = activity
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
  if (!actorHas(actor, permission)) return fail(403, 'You do not have permission to create this record.')
  const db = loadDb()
  const validation = validatePayload(actor, db, collection, payload, null)
  if (validation) return fail(422, 'Please correct the highlighted fields.', validation)

  const record = buildRecord(actor, db, collection, payload)
  db.collections[collection].unshift(record)
  appendAudit(db, actor, `${collection}.create`, collection, record)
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
  input: { comment?: string; checklist?: Record<string, boolean>; expectedVersion: number },
): ApiResult<DemoRecord> {
  const actions = WORKFLOWS[collection] ?? []
  const action = actions.find((item) => item.key === actionKey)
  if (!action) return fail(422, 'Unknown workflow action.')
  if (!actorHas(actor, action.permission)) return fail(403, 'You do not have permission for this action.')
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
    current.lastTestOk = current.id !== 'int-payroll'
    to = current.lastTestOk ? 'HEALTHY' : 'ERROR'
    current.lastSyncAt = nowIso()
  }
  if (collection === 'integrations' && action.key === 'retry') {
    to = current.id === 'int-payroll' ? 'ERROR' : 'HEALTHY'
    current.lastSyncAt = nowIso()
  }
  if (collection === 'integrations' && action.key === 'disable') current.enabled = false
  if (collection === 'integrations' && action.key === 'enable') current.enabled = true
  if (collection === 'employees') current.employmentStatus = to
  if (collection === 'moduleConfigs') current.activated = to === 'ACTIVE'

  current.status = to
  current.updatedAt = nowIso()
  current.version = current.version + 1
  if (input.comment) current.lastComment = input.comment
  if (collection === 'approvals') {
    current.decidedAt = nowIso()
    current.decisionComment = input.comment ?? ''
  }
  if (collection === 'serviceRequests' && action.key === 'convert') {
    const wo: DemoRecord = {
      id: newId('wo'),
      companyId: current.companyId,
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
    }
    db.collections.workOrders.unshift(wo)
    current.workOrderId = wo.id
  }
  pushWorkflow(current, actor, action.label, from, to, input.comment)
  db.collections[collection][index] = current
  appendAudit(db, actor, `${collection}.${action.key}`, collection, current, input.comment)
  saveDb(db)
  return { ok: true, data: current }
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
    const duplicate = db.collections.sites.find((row) => String(row.siteCode).toUpperCase() === code && row.id !== current?.id)
    if (duplicate) fields.siteCode = 'Site code must be unique in this company.'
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
    if (payload.terminationDate && payload.hireDate && String(payload.terminationDate) < String(payload.hireDate)) {
      fields.terminationDate = 'Termination date cannot precede hire date.'
    }
    if (payload.teamId && payload.departmentId) {
      const team = db.collections.teams.find((row) => row.id === payload.teamId)
      if (team && team.departmentId !== payload.departmentId) fields.teamId = 'Team must belong to the selected department.'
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
    base.status = 'PENDING'
    base.employmentStatus = 'PENDING'
    base.siteId = (payload.primarySiteId as string) ?? null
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
  } else {
    base.ref = String(payload.ref || id.toUpperCase())
    base.title = String(payload.title || payload.name || payload.displayName || base.ref)
  }
  return base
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
