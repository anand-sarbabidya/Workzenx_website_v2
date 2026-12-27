import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoRecord } from '../types/domain'
import { loadDb, newId, nowIso, saveDb, saveSession } from './db'

function fail<T>(status: 403 | 404 | 409 | 422, message: string): ApiResult<T> {
  return { ok: false, error: { status, message } }
}

function workspaceActive(businessId: string): boolean {
  return loadDb().collections.workspaces.find((row) => row.businessId === businessId)?.state === 'ACTIVE'
}

export function createOperationalUser(actor: Actor, input: { email: string; displayName: string; employeeId: string; businessId: string }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.create') && !actorHas(actor, 'core.user.manage')) return fail(403, 'Creating a user needs user authority.')
  const db = loadDb()
  const email = input.email.trim().toLowerCase()
  if (!input.displayName.trim()) return fail(422, 'Display name is required.')
  if (db.collections.users.some((row) => String(row.email).toLowerCase() === email)) return fail(409, 'That email is already used in this tenant.')
  const identifier = input.employeeId.trim().toUpperCase()
  const employee = db.collections.employees.find((row) => row.businessId === input.businessId && (row.id === input.employeeId || String(row.employeeNo ?? row.ref).toUpperCase() === identifier))
  if (!employee) return fail(422, 'Link an employee in this business.')
  const user: DemoRecord = {
    id: newId('user'),
    companyId: actor.companyId,
    businessId: input.businessId,
    siteId: employee.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'CREATED',
    ref: `USR-${db.collections.users.length + 1}`,
    title: input.displayName.trim(),
    email,
    employeeId: employee.id,
    roles: [],
    grantEffective: false,
    scopeType: 'OWN',
    scopeIds: [],
  }
  db.collections.users.unshift(user)
  saveDb(db)
  return { ok: true, data: user }
}

export function sendOperationalInvite(actor: Actor, userId: string, businessId: string, roleId: string, scope: string, scopeIds: string[] = []): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage') && !actorHas(actor, 'core.user.create')) return fail(403, 'Sending an invitation needs user authority.')
  if (!workspaceActive(businessId)) return fail(409, 'Invite a person after the workspace is Active.')
  if (scope === 'SYSTEM') return fail(422, 'SYSTEM cannot be placed on an invitation.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user) return fail(404, 'User not found.')
  if (user.status === 'INVITED') return fail(409, 'This invitation was already sent. Use resend if a new link is required.')
  if (user.status !== 'CREATED' && user.status !== 'EXPIRED' && user.status !== 'REVOKED') return fail(409, 'Only a Created account can receive a first invitation.')
  const role = db.collections.roles.find((row) => row.id === roleId)
  if (!role || role.businessId !== businessId) return fail(422, 'Choose a role saved for this business.')
  if (scope === 'SITE') {
    const sites = db.collections.sites.filter((row) => row.businessId === businessId)
    if (!scopeIds.length || scopeIds.some((id) => !sites.some((site) => site.id === id || site.ref === id || site.siteCode === id))) {
      return fail(422, 'SITE scope must name a site in this business.')
    }
  }
  const token = newId('inv')
  user.status = 'INVITED'
  user.inviteToken = token
  user.intendedRoleId = roleId
  user.intendedScope = scope
  user.intendedScopeIds = scopeIds
  user.businessId = businessId
  user.grantEffective = false
  user.scopeType = scope
  user.scopeIds = scopeIds
  user.version = Number(user.version) + 1
  if (!db.collections.memberships.some((row) => row.userId === userId && row.businessId === businessId)) {
    db.collections.memberships.unshift({
      id: newId('mem'),
      companyId: actor.companyId,
      businessId,
      siteId: null,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: actor.userId,
      version: 1,
      status: 'ACTIVE',
      ref: `MEM-${db.collections.memberships.length + 1}`,
      title: String(user.title),
      userId,
      role: roleId,
      scope,
      scopeIds,
    })
  }
  db.collections.invitations.unshift({
    id: token,
    companyId: actor.companyId,
    businessId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'INVITED',
    ref: token,
    title: String(user.title),
    token,
    email: user.email,
    kind: 'OPERATIONAL',
    userId,
    intendedRoleId: roleId,
    intendedScope: scope,
    intendedScopeIds: scopeIds,
  })
  saveDb(db)
  return { ok: true, data: user }
}

export function cancelOperationalInvite(actor: Actor, userId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage') && !actorHas(actor, 'core.user.create')) return fail(403, 'Cancel needs user authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'INVITED') return fail(409, 'Only an Invited account can be cancelled.')
  user.status = 'CREATED'
  user.inviteToken = null
  user.version = Number(user.version) + 1
  db.collections.invitations.filter((row) => row.userId === userId && row.status === 'INVITED').forEach((row) => { row.status = 'CANCELLED' })
  saveDb(db)
  return { ok: true, data: user }
}

export function resendOperationalInvite(actor: Actor, userId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage') && !actorHas(actor, 'core.user.create')) return fail(403, 'Resend needs user authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || (user.status !== 'INVITED' && user.status !== 'EXPIRED' && user.status !== 'REVOKED')) return fail(409, 'Only an Invited, Expired, or Revoked account can be resent.')
  const businessId = String(user.businessId ?? '')
  if (!workspaceActive(businessId)) return fail(409, 'Invite a person after the workspace is Active.')
  const roleId = String(user.intendedRoleId ?? '')
  const scope = String(user.intendedScope ?? 'OWN')
  const scopeIds = Array.isArray(user.intendedScopeIds) ? user.intendedScopeIds.map(String) : []
  if (!roleId) return fail(422, 'The invitation has no intended role.')
  user.status = 'CREATED'
  saveDb(db)
  return sendOperationalInvite(actor, userId, businessId, roleId, scope, scopeIds)
}

export function expireOperationalInvite(actor: Actor, userId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage') && !actorHas(actor, 'core.user.create')) return fail(403, 'Expiry needs user authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'INVITED') return fail(409, 'Only an Invited account can expire.')
  user.status = 'EXPIRED'
  user.version = Number(user.version) + 1
  db.collections.invitations.filter((row) => row.userId === userId && row.kind === 'OPERATIONAL' && row.status === 'INVITED').forEach((row) => {
    row.status = 'EXPIRED'
    row.version = Number(row.version) + 1
    row.updatedAt = nowIso()
  })
  saveDb(db)
  return { ok: true, data: user }
}

export function revokeOperationalInvite(actor: Actor, userId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage') && !actorHas(actor, 'core.user.create')) return fail(403, 'Revoke needs user authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'INVITED') return fail(409, 'Only an Invited account can be revoked.')
  user.status = 'REVOKED'
  user.inviteToken = null
  user.version = Number(user.version) + 1
  db.collections.invitations.filter((row) => row.userId === userId && row.kind === 'OPERATIONAL' && row.status === 'INVITED').forEach((row) => {
    row.status = 'REVOKED'
    row.version = Number(row.version) + 1
    row.updatedAt = nowIso()
  })
  saveDb(db)
  return { ok: true, data: user }
}

function operationalInviteProblem(invitation: DemoRecord | undefined, user: DemoRecord | undefined): string | null {
  if (!invitation) return 'This operational invitation cannot be accepted.'
  if (invitation.status === 'EXPIRED' || user?.status === 'EXPIRED') return 'This invitation has expired. The administrator can resend it.'
  if (invitation.status === 'REVOKED' || user?.status === 'REVOKED') return 'This invitation was revoked. The administrator can send a new invitation.'
  if (invitation.status === 'CANCELLED') return 'This invitation was cancelled. The administrator can send a new invitation.'
  if (invitation.status === 'CONSUMED') return 'This invitation link is not valid.'
  if (invitation.status !== 'INVITED' || !user || user.status !== 'INVITED') return 'This operational invitation cannot be accepted.'
  return null
}

export function acceptOperationalInvite(token: string, input: { displayName: string; credential: string; confirm: string }): ApiResult<DemoRecord> {
  if (!input.credential || input.credential !== input.confirm) return fail(422, 'The passwords do not match.')
  const db = loadDb()
  const invitation = db.collections.invitations.find((row) => row.token === token && row.kind === 'OPERATIONAL')
  const user = invitation ? db.collections.users.find((row) => row.id === invitation.userId) : undefined
  const problem = operationalInviteProblem(invitation, user)
  if (problem || !invitation || !user) return fail(409, problem ?? 'This operational invitation cannot be accepted.')
  const employee = db.collections.employees.find((row) => row.id === user.employeeId)
  if (employee && employee.status !== 'ACTIVE') return fail(409, 'An inactive employee cannot accept a new invitation.')
  user.status = 'ACTIVE'
  user.title = input.displayName.trim() || user.title
  user.credential = input.credential
  user.grantEffective = false
  user.version = Number(user.version) + 1
  invitation.status = 'CONSUMED'
  saveDb(db)
  return { ok: true, data: user }
}

export function recordWorkspaceAccess(userId: string): void {
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'ACTIVE' || user.grantEffective !== true || user.workspaceAccessedAt) return
  user.workspaceAccessedAt = nowIso()
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: user.companyId ?? null,
    businessId: user.businessId ?? null,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: user.id,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${db.collections.auditEvents.length + 1}`,
    title: `workspace.access · ${user.ref}`,
    actorName: String(user.title),
    action: 'workspace.access',
    module: 'reservations',
    targetCollection: 'users',
    targetId: user.id,
    occurredAt: nowIso(),
    comment: 'Authorized reservation workspace opened. No reservation was created.',
  })
  saveDb(db)
}

export function signInOperational(email: string, credential: string): ApiResult<DemoRecord> {
  const db = loadDb()
  const user = db.collections.users.find((row) => String(row.email).toLowerCase() === email.trim().toLowerCase())
  if (!user || user.status !== 'ACTIVE' || user.credential !== credential) return fail(403, 'Sign-in failed. Check the email and credential and try again.')
  saveSession({ kind: 'operational', userId: user.id, companyId: String(user.companyId) })
  return { ok: true, data: user }
}

export function operationalActor(userId: string): Actor | null {
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'ACTIVE' || typeof user.grantEffective !== 'boolean') return null
  const roleIds = user.grantEffective === true && Array.isArray(user.roles) ? user.roles.map(String) : []
  const roles = roleIds.map((id) => db.collections.roles.find((row) => row.id === id)).filter((row): row is DemoRecord => Boolean(row))
  const permissions = roles.flatMap((role) => Array.isArray(role.permissions) ? role.permissions.map(String) : [])
  const employee = db.collections.employees.find((row) => row.id === user.employeeId)
  const scopeIds = Array.isArray(user.scopeIds) ? user.scopeIds.map(String) : []
  const sites = scopeIds.length ? scopeIds : db.collections.sites.filter((row) => row.businessId === user.businessId).map((row) => row.id)
  const reservation = permissions.includes('reservations.manage')
  const attendance = permissions.includes('attendance.clock.execute')
  const pending = user.grantEffective !== true
  return {
    id: 'employee',
    name: String(user.title),
    title: pending ? 'Account pending a role' : reservation ? 'Reservation clerk' : attendance ? 'Attendance clerk' : 'Operational account',
    purpose: pending ? 'Signed in while the operational role is not effective yet' : reservation ? 'Harbor reservation workspace' : 'Operational account',
    scope: pending ? 'OWN' : String(user.scopeType ?? 'OWN') as Actor['scope'],
    scopeMeaning: pending ? 'No operational grant yet' : reservation ? 'Harbor Court reservations' : 'Own records',
    userId: user.id,
    employeeId: employee?.id ?? null,
    companyId: user.companyId ? String(user.companyId) : null,
    siteIds: sites,
    departmentId: employee?.departmentId ? String(employee.departmentId) : null,
    teamId: employee?.teamId ? String(employee.teamId) : null,
    permissions: pending ? [] : [...new Set(attendance ? [...permissions, 'attendance.record.view', 'inbox.view'] : permissions)],
  }
}

export function suspendOperationalUser(actor: Actor, userId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage')) return fail(403, 'Suspend needs user authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'ACTIVE') return fail(409, 'Only an Active account can be suspended.')
  user.status = 'SUSPENDED'
  user.version = Number(user.version) + 1
  saveDb(db)
  return { ok: true, data: user }
}

export function restoreOperationalUser(actor: Actor, userId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.manage')) return fail(403, 'Restore needs user authority.')
  const db = loadDb()
  const user = db.collections.users.find((row) => row.id === userId)
  if (!user || user.status !== 'SUSPENDED') return fail(409, 'Only a Suspended account can be restored.')
  user.status = 'ACTIVE'
  user.version = Number(user.version) + 1
  saveDb(db)
  return { ok: true, data: user }
}
