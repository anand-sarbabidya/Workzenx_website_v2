import { ACTORS, actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoRecord } from '../types/domain'
import { loadDb, newId, nowIso, saveDb } from './db'
import { moduleEntitled, moduleIsActive, submoduleIsActive } from './eligibility'

const KNOWN = new Set([
  'core.tenant.configure', 'core.user.create', 'core.user.manage', 'core.role.manage', 'core.module.configure',
  'attendance.clock.execute', 'attendance.record.view', 'attendance.correction.create', 'attendance.correction.approve',
  'attendance.policy.manage', 'attendance.employee.manage', 'property.configure', 'rooms.configure', 'rates.configure', 'reservations.policy.configure',
  'workforce.employee.view', 'workforce.employee.create', 'workforce.employee.update',
  'housekeeping.configure', 'folio.configure', 'reservations.manage', 'frontdesk.checkin',
  'housekeeping.assignment.assign', 'housekeeping.assignment.view', 'housekeeping.inspection.verify', 'housekeeping.cleaning.execute',
])

const SCOPES = new Set(['OWN', 'ASSIGNED', 'TEAM', 'DEPARTMENT', 'SITE', 'COMPANY'])

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function namedTargetError(db: ReturnType<typeof loadDb>, businessId: string, scope: string, scopeIds: string[]): string | null {
  if (scopeIds.length === 0) return null
  const rows = scope === 'SITE' ? db.collections.sites
    : scope === 'DEPARTMENT' ? db.collections.departments
      : scope === 'TEAM' ? db.collections.teams
        : scope === 'OWN' ? db.collections.employees
          : []
  if (scope === 'COMPANY' || scope === 'ASSIGNED') return null
  const missing = scopeIds.filter((id) => !rows.some((row) => row.id === id && (row.businessId === businessId || row.companyId && db.collections.businesses.some((business) => business.id === businessId && business.companyId === row.companyId))))
  return missing.length ? `Named target ${missing.join(', ')} is outside this business.` : null
}

export function saveRoleGrant(actor: Actor, input: {
  id?: string
  name: string
  businessId: string
  permissions: string[]
  scope: string
  scopeIds: string[]
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.role.manage')) return fail(403, 'Saving a role needs role authority.')
  if (!input.name.trim()) return fail(422, 'Enter a role name.', { name: 'Enter a role name.' })
  if (input.scope === 'SYSTEM' || !SCOPES.has(input.scope)) return fail(422, 'SYSTEM cannot be placed on a company role.')
  const unknown = input.permissions.filter((code) => !KNOWN.has(code) || code.startsWith('platform.'))
  if (unknown.length) return fail(422, `Unknown permission code ${unknown.join(', ')}.`)
  const beyond = input.permissions.filter((code) => !actorHas(actor, code) && !actorHas(actor, 'core.role.manage'))
  if (beyond.length) return fail(403, 'This grant is beyond the administrator’s delegated authority.')
  if (input.permissions.includes('rooms.configure')) {
    const db = loadDb()
    if (!moduleIsActive(db, actor, 'MOD-002', input.businessId)) return fail(422, 'rooms.configure cannot be saved while MOD-002 is inactive.')
  }
  if (input.permissions.includes('rates.configure') || input.permissions.includes('reservations.policy.configure')) {
    const db = loadDb()
    if (!moduleIsActive(db, actor, 'MOD-003', input.businessId)) return fail(422, 'rates.configure and reservations.policy.configure cannot be saved while MOD-003 is inactive.')
  }
  if (input.permissions.includes('housekeeping.configure')) {
    const db = loadDb()
    if (!moduleIsActive(db, actor, 'MOD-006', input.businessId)) return fail(422, 'housekeeping.configure cannot be saved while MOD-006 is inactive.')
  }
  if (input.permissions.includes('folio.configure')) {
    const db = loadDb()
    if (!moduleIsActive(db, actor, 'MOD-005', input.businessId)) return fail(422, 'folio.configure cannot be saved while MOD-005 is inactive.')
  }
  if ((input.scope === 'TEAM' || input.scope === 'DEPARTMENT' || input.scope === 'SITE') && input.scopeIds.length === 0) {
    return fail(422, 'Select a named target for this scope.')
  }
  const db = loadDb()
  const targetError = namedTargetError(db, input.businessId, input.scope, input.scopeIds)
  if (targetError) return fail(422, targetError)
  if (input.id) {
    const role = db.collections.roles.find((row) => row.id === input.id)
    if (!role) return fail(404, 'Role not found.')
    if (input.expectedVersion != null && role.version !== input.expectedVersion) return fail(409, 'This role changed since you opened it. Refresh and try again.')
    role.title = input.name.trim()
    role.permissions = input.permissions
    role.businessId = input.businessId
    role.scopeType = input.scope
    role.scopeIds = input.scopeIds
    role.version = Number(role.version) + 1
    role.updatedAt = nowIso()
    saveDb(db)
    return { ok: true, data: role }
  }
  const role: DemoRecord = {
    id: newId('role'),
    companyId: actor.companyId,
    businessId: input.businessId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `ROLE-${db.collections.roles.length + 1}`,
    title: input.name.trim(),
    grantable: true,
    permissions: input.permissions,
    scopeType: input.scope,
    scopeIds: input.scopeIds,
  }
  db.collections.roles.unshift(role)
  saveDb(db)
  return { ok: true, data: role }
}

export function assignRole(actor: Actor, userId: string, roleId: string, businessId: string, expectedVersion?: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.role.manage') && !actorHas(actor, 'core.user.manage')) return fail(403, 'Assigning a role needs user or role authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  const role = db.collections.roles.find((row) => row.id === roleId)
  if (!user || !role) return fail(404, 'User or role not found.')
  if (user.status !== 'ACTIVE') return fail(409, 'Assign role requires an Active account.')
  const membership = db.collections.memberships.find((row) => row.userId === userId && row.businessId === businessId && row.status === 'ACTIVE')
  if (!membership && user.companyId === actor.companyId && actor.companyId === 'co-harborline') {
    // Harborline seeded users are members of the legacy business without a separate membership row.
  } else if (!membership) return fail(409, 'Assign role requires business membership.')
  if (expectedVersion != null && user.version !== expectedVersion) return fail(409, 'This grant changed since you opened it.')
  const before = Array.isArray(user.roles) ? user.roles.map(String) : []
  user.roles = [...new Set([...before, roleId])]
  user.grantEffective = true
  if (role.scopeType) user.scopeType = role.scopeType
  if (Array.isArray(role.scopeIds)) user.scopeIds = role.scopeIds
  user.version = Number(user.version) + 1
  user.updatedAt = nowIso()
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: actor.companyId,
    businessId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${db.collections.auditEvents.length + 1}`,
    title: `role.assign · ${user.ref}`,
    actorName: actor.name,
    action: 'role.assign',
    module: 'roles',
    targetCollection: 'users',
    targetId: user.id,
    occurredAt: nowIso(),
    comment: `Actor ${actor.userId} assigned ${roleId} to ${userId} in ${businessId}. Before ${before.join(', ') || 'none'}. After ${(user.roles as string[]).join(', ')}.`,
  })
  saveDb(db)
  return { ok: true, data: user }
}

export function grantFirstAdminSetup(actor: Actor, businessId: string): ApiResult<string[]> {
  if (actor.id !== 'first_admin') return fail(403, 'The setup allowlist applies to the first administrator.')
  const db = loadDb()
  const admin = db.collections.tenantAdmins.find((row) => row.id === actor.userId)
  if (!admin) return fail(404, 'Administrator not found.')
  const before = Array.isArray(admin.permissions) ? admin.permissions.map(String) : ['core.tenant.configure', 'core.user.create', 'core.role.manage']
  const next = new Set(before)
  if (moduleIsActive(db, actor, 'MOD-001', businessId)) next.add('property.configure')
  if (moduleIsActive(db, actor, 'MOD-031', businessId)) {
    next.add('attendance.employee.manage')
    next.add('attendance.policy.manage')
    next.add('attendance.record.view')
  }
  admin.permissions = [...next]
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: actor.companyId,
    businessId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-SELF`,
    title: 'grant.self',
    actorName: actor.name,
    action: 'grant.self',
    module: 'roles',
    targetCollection: 'tenantAdmins',
    targetId: admin.id,
    occurredAt: nowIso(),
    comment: `Self-assignment for ${actor.userId} in ${businessId}. Before ${before.join(', ')}. After ${[...next].join(', ')}.`,
  })
  saveDb(db)
  return { ok: true, data: [...next] }
}

export function previewAccess(actor: Actor, userId: string, businessId: string) {
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  const roleIds = Array.isArray(user?.roles) ? user.roles.map(String) : []
  const persona = ACTORS.find((item) => item.userId === userId)
  const permissions = persona && typeof user?.grantEffective !== 'boolean'
    ? persona.permissions
    : roleIds.flatMap((id) => {
      const role = db.collections.roles.find((row) => row.id === id)
      return Array.isArray(role?.permissions) ? role.permissions.map(String) : []
    })
  const membership = db.collections.memberships.some((row) => row.userId === userId && row.businessId === businessId && row.status === 'ACTIVE') || actor.companyId === 'co-harborline'
  const workspace = db.collections.workspaces.find((row) => row.businessId === businessId)
  const actions = ['attendance.clock.execute', 'attendance.record.view', 'attendance.policy.manage', 'property.configure']
  const subject = { ...actor, companyId: user?.companyId ? String(user.companyId) : actor.companyId, userId: userId }
  return actions.map((permission) => {
    if (!user || user.status !== 'ACTIVE') return { permission, result: 'Refused', reason: 'Account is not Active.' }
    if (!membership) return { permission, result: 'Refused', reason: 'Missing membership in this business.' }
    if (permission.startsWith('attendance.') && !moduleEntitledSafe(db, subject, 'MOD-031')) {
      return { permission, result: 'Refused', reason: 'Missing entitlement for MOD-031.' }
    }
    if (workspace && workspace.state !== 'ACTIVE' && permission === 'attendance.clock.execute') {
      return { permission, result: 'Refused', reason: 'Inactive workspace.' }
    }
    if (permission === 'attendance.clock.execute' && !moduleIsActive(db, subject, 'MOD-031', businessId)) {
      return { permission, result: 'Refused', reason: 'Inactive module MOD-031.' }
    }
    if (permission === 'attendance.clock.execute' && moduleIsActive(db, subject, 'MOD-031', businessId) && !submoduleActive(db, subject, businessId)) {
      return { permission, result: 'Refused', reason: 'Inactive submodule SUB-0046.' }
    }
    if (user.grantEffective === false) return { permission, result: 'Refused', reason: 'The intended invitation is not an effective grant.' }
    if (!permissions.includes(permission)) return { permission, result: 'Refused', reason: 'Permission missing.' }
    if (user.scopeType === 'SITE' && actor.scope === 'OWN') return { permission, result: 'Refused', reason: 'Scope mismatch.' }
    return { permission, result: 'Allowed', reason: 'Account, membership, entitlement, module, and grant are in place.' }
  })
}

function moduleEntitledSafe(db: ReturnType<typeof loadDb>, actor: Actor, moduleId: string): boolean {
  return moduleEntitled(db, actor, moduleId)
}

function submoduleActive(db: ReturnType<typeof loadDb>, actor: Actor, businessId: string): boolean {
  return submoduleIsActive(db, actor, 'MOD-031', 'SUB-0046', businessId)
}
