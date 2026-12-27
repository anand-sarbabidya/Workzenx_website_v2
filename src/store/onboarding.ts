import { HARBOR_ENTITLEMENT_REFS, SHARED_SERVICE_REFS } from '../data/catalogMap'
import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb, saveSession } from './db'

export const DEMO_CREDENTIAL_HINT = 'Use the demo credential shown on this invitation. It is masked and is not stored.'
export const INVITE_EXPIRY_HOURS = 72
export const SETUP_PERMISSIONS = ['core.tenant.configure', 'core.user.create', 'core.role.manage'] as const

export type RegisterInput = {
  customerName: string
  primaryContact: string
  adminEmail: string
  planId?: string
  moduleRefs: string[]
  idempotencyKey: string
  simulateEntitlementFailure?: boolean
}

function fail<T>(status: 403 | 404 | 409 | 422 | 500, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function hashSecret(secret: string, salt: string): string {
  const input = `${salt}:${secret}`
  let hash = 2166136261
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16)
}

function record(partial: Partial<DemoRecord> & Pick<DemoRecord, 'id' | 'ref' | 'title' | 'status'>, actor: Actor): DemoRecord {
  const stamp = nowIso()
  return {
    companyId: null,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    ...partial,
  }
}

function audit(db: DemoDb, actor: Actor, action: string, target: DemoRecord, detail: string): void {
  const stamp = nowIso()
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: target.companyId,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${Math.floor(Math.random() * 9000 + 1000)}`,
    title: `${action} · ${target.ref}`,
    actorName: actor.name,
    action,
    module: 'tenants',
    targetCollection: 'tenants',
    targetId: target.id,
    occurredAt: stamp,
    requestId: newId('req'),
    detail,
  })
}

function requirePlatform(actor: Actor, permission: string): ApiResult<never> | null {
  if (actor.scope !== 'SYSTEM' || !actorHas(actor, permission)) return fail(403, 'You do not have permission for this platform action.')
  return null
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase()
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function publishModule(actor: Actor, moduleId: string, expectedVersion: number): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.catalog.manage')
  if (denied) return denied
  const db = loadDb()
  const module = db.collections.catalogModules.find((row) => row.id === moduleId)
  if (!module) return fail(404, 'Catalog module not found.')
  if (module.version !== expectedVersion) return fail(409, 'This module changed since you opened it. Refresh and try again.')
  if (module.status !== 'DRAFT') return fail(409, 'Only a draft module can be published.')
  module.status = 'PUBLISHED'
  module.version += 1
  module.updatedAt = nowIso()
  module.lastChangedAt = module.updatedAt
  audit(db, actor, 'catalog.publish', module, `Published ${module.ref}. Entitlement and activation are still required before use.`)
  saveDb(db)
  return { ok: true, data: module }
}

export function returnModuleToDraft(actor: Actor, moduleId: string, expectedVersion: number, reason: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.catalog.manage')
  if (denied) return denied
  if (!reason.trim()) return fail(422, 'Enter a reason before returning this module to draft.', { reason: 'Enter a reason.' })
  const db = loadDb()
  const module = db.collections.catalogModules.find((row) => row.id === moduleId)
  if (!module) return fail(404, 'Catalog module not found.')
  if (module.version !== expectedVersion) return fail(409, 'This module changed since you opened it. Refresh and try again.')
  if (module.status !== 'PUBLISHED') return fail(409, 'Only a published module can return to draft.')
  module.status = 'DRAFT'
  module.version += 1
  module.updatedAt = nowIso()
  module.lastChangedAt = module.updatedAt
  audit(db, actor, 'catalog.return_to_draft', module, `${module.ref} returned to draft. Existing customer history remains.`)
  saveDb(db)
  return { ok: true, data: module }
}

function nextTenantRef(db: DemoDb, customerName: string): string {
  const used = new Set(db.collections.tenants.map((row) => String(row.ref)))
  if (customerName === 'Harbor Hotels' && !used.has('TNT-2001')) return 'TNT-2001'
  let next = 2002
  while (used.has(`TNT-${next}`)) next += 1
  return `TNT-${next}`
}

function requiredSharedServices(moduleRefs: string[]): string[] {
  const hotel = moduleRefs.some((ref) => HARBOR_ENTITLEMENT_REFS.includes(ref) && ref.startsWith('MOD-00'))
  const attendance = moduleRefs.includes('MOD-031')
  if (!hotel && !attendance) return []
  return SHARED_SERVICE_REFS
}

export function registerCustomer(actor: Actor, input: RegisterInput): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  const db = loadDb()
  const fingerprint = JSON.stringify({
    customerName: input.customerName.trim(),
    primaryContact: input.primaryContact.trim(),
    adminEmail: normalizeEmail(input.adminEmail),
    planId: input.planId ?? '',
    moduleRefs: [...input.moduleRefs].sort(),
  })
  const replay = input.idempotencyKey ? db.idempotency[input.idempotencyKey] : undefined
  if (replay) {
    if (replay.fingerprint !== fingerprint) return fail(409, 'This idempotency key was already used for a different request. Refresh before retry.')
    return replay.result as ApiResult<DemoRecord>
  }

  const fields: Record<string, string> = {}
  const customerName = input.customerName.trim()
  const primaryContact = input.primaryContact.trim()
  const adminEmail = normalizeEmail(input.adminEmail)
  if (!customerName) fields.customerName = 'Enter the customer name.'
  if (!primaryContact) fields.primaryContact = 'Enter the primary contact.'
  if (!adminEmail) fields.adminEmail = 'Enter the first administrator email.'
  else if (!validEmail(adminEmail)) fields.adminEmail = 'Enter a valid email.'
  const moduleRefs = [...new Set(input.moduleRefs.map((item) => item.trim()).filter(Boolean))]
  if (!moduleRefs.length) fields.moduleRefs = 'Select at least one published module. A plan does not entitle a module.'
  const unpublished = moduleRefs.filter((ref) => db.collections.catalogModules.find((row) => row.ref === ref)?.status !== 'PUBLISHED')
  if (unpublished.length) fields.moduleRefs = `These modules are not published: ${unpublished.join(', ')}.`
  const missing = requiredSharedServices(moduleRefs).filter((ref) => !moduleRefs.includes(ref))
  if (missing.length) fields.moduleRefs = `Select the required shared services: ${missing.join(', ')}.`
  if (input.planId && !db.collections.plans.some((row) => row.id === input.planId)) fields.planId = 'Select a known plan, or leave the plan empty.'
  if (db.collections.tenants.some((row) => String(row.title).trim().toLowerCase() === customerName.toLowerCase())) {
    return fail(409, 'A customer with this name is already registered.')
  }
  if (Object.keys(fields).length) return fail(422, 'Please correct the highlighted fields.', fields)

  if (input.simulateEntitlementFailure) {
    audit(db, actor, 'tenant.register_failed', record({ id: 'failed', ref: 'REG', title: customerName, status: 'FAILED' }, actor), 'Entitlement recording failed. No tenant was kept.')
    saveDb(db)
    return fail(422, 'The entitlement could not be recorded. No tenant or invitation was kept.')
  }

  const tenantRef = nextTenantRef(db, customerName)
  const tenant = record({
    id: `ten-${tenantRef.toLowerCase()}`,
    ref: tenantRef,
    title: customerName,
    status: 'PROVISIONING',
    planId: input.planId || null,
    primaryContact,
    contactEmail: adminEmail,
    firstAdminEmail: adminEmail,
    administratorState: 'INVITED',
    invitationState: 'INVITED',
    lifecycleModel: 'SAAS',
    lastEvent: 'Customer registered',
    nextAction: 'Wait for the first administrator to accept the invitation',
    companyId: null,
  }, actor)

  const entitlementRef = tenantRef === 'TNT-2001' ? 'ENT-2001' : `ENT-${tenantRef.replace('TNT-', '')}`
  const entitlement = record({
    id: `ent-${tenantRef.toLowerCase()}`,
    ref: entitlementRef,
    title: `${customerName} entitlement`,
    status: 'RECORDED',
    tenantId: tenant.id,
    moduleRefs,
    businessModulesActive: [],
    sharedServices: moduleRefs.filter((ref) => SHARED_SERVICE_REFS.includes(ref)),
    effectiveAt: nowIso(),
  }, actor)

  const token = newId('inv')
  const expiresAt = new Date(Date.now() + INVITE_EXPIRY_HOURS * 3600000).toISOString()
  const invitation = record({
    id: `invite-${tenantRef.toLowerCase()}`,
    ref: `INV-${tenantRef.replace('TNT-', '')}`,
    title: `First administrator invitation for ${customerName}`,
    status: 'INVITED',
    kind: 'FIRST_ADMIN',
    tenantId: tenant.id,
    email: adminEmail,
    displayName: primaryContact,
    token,
    expiresAt,
    expiryFixture: `Demo expiry fixture: ${INVITE_EXPIRY_HOURS} hours. PX-DEC-001 remains open.`,
  }, actor)

  const admin = record({
    id: `adm-${tenantRef.toLowerCase()}`,
    ref: tenantRef === 'TNT-2001' ? 'USR-2001' : `USR-${tenantRef.replace('TNT-', '')}`,
    title: primaryContact,
    status: 'INVITED',
    tenantId: tenant.id,
    email: adminEmail,
    displayName: primaryContact,
    permissions: [],
    credentialSalt: null,
    credentialHash: null,
  }, actor)

  db.collections.tenants.unshift(tenant)
  db.collections.entitlements.unshift(entitlement)
  db.collections.invitations.unshift(invitation)
  db.collections.tenantAdmins.unshift(admin)
  audit(db, actor, 'tenant.register', tenant, `${tenant.ref} is Provisioning. ${entitlement.ref} is recorded. Shared services are provisioned. One first-administrator invitation is queued. No business module is active.`)
  const result: ApiResult<DemoRecord> = { ok: true, data: tenant }
  if (input.idempotencyKey) db.idempotency[input.idempotencyKey] = { fingerprint, result, createdAt: nowIso() }
  saveDb(db)
  return result
}

export function resendInvitation(actor: Actor, tenantId: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  const db = loadDb()
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  const invitation = db.collections.invitations.find((row) => row.tenantId === tenantId && row.kind === 'FIRST_ADMIN')
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === tenantId)
  if (!tenant || !invitation || !admin) return fail(404, 'The first-administrator invitation was not found.')
  if (admin.status === 'ACTIVE') return fail(409, 'The first administrator is already active.')
  invitation.token = newId('inv')
  invitation.status = 'INVITED'
  invitation.expiresAt = new Date(Date.now() + INVITE_EXPIRY_HOURS * 3600000).toISOString()
  invitation.version = Number(invitation.version) + 1
  invitation.updatedAt = nowIso()
  admin.status = 'INVITED'
  tenant.invitationState = 'INVITED'
  tenant.administratorState = 'INVITED'
  tenant.lastEvent = 'First invitation resent'
  tenant.nextAction = 'Wait for the first administrator to accept the invitation'
  tenant.updatedAt = nowIso()
  tenant.version = Number(tenant.version) + 1
  audit(db, actor, 'invitation.resend', tenant, 'The previous invitation link is no longer valid.')
  saveDb(db)
  return { ok: true, data: invitation }
}

export function revokeInvitation(actor: Actor, tenantId: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  const db = loadDb()
  const invitation = db.collections.invitations.find((row) => row.tenantId === tenantId && row.kind === 'FIRST_ADMIN')
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === tenantId)
  if (!invitation || !tenant || !admin) return fail(404, 'The first-administrator invitation was not found.')
  if (admin.status === 'ACTIVE') return fail(409, 'The first administrator is already active.')
  if (invitation.status !== 'INVITED' && invitation.status !== 'EXPIRED') return fail(409, 'Only an unused invitation can be revoked.')
  invitation.status = 'REVOKED'
  invitation.version = Number(invitation.version) + 1
  invitation.updatedAt = nowIso()
  tenant.invitationState = 'REVOKED'
  tenant.administratorState = 'INVITATION_REVOKED'
  tenant.lastEvent = 'First invitation revoked'
  tenant.nextAction = 'Resend the first invitation'
  tenant.updatedAt = nowIso()
  tenant.version = Number(tenant.version) + 1
  audit(db, actor, 'invitation.revoke', tenant, 'The revoked link stays unusable.')
  saveDb(db)
  return { ok: true, data: invitation }
}

export function expireInvitationFixture(actor: Actor, tenantId: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  const db = loadDb()
  const invitation = db.collections.invitations.find((row) => row.tenantId === tenantId && row.kind === 'FIRST_ADMIN')
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  if (!invitation || !tenant) return fail(404, 'The first-administrator invitation was not found.')
  if (invitation.status !== 'INVITED') return fail(409, 'Only an unused invitation can use the expiry fixture.')
  invitation.status = 'EXPIRED'
  invitation.expiresAt = nowIso()
  tenant.invitationState = 'EXPIRED'
  tenant.administratorState = 'INVITATION_EXPIRED'
  tenant.lastEvent = 'Invitation expiry fixture applied'
  tenant.nextAction = 'Resend the first invitation'
  audit(db, actor, 'invitation.expire_fixture', tenant, 'PX-DEC-001 remains open. This expiry is an explicit demo fixture.')
  saveDb(db)
  return { ok: true, data: invitation }
}

function invitationProblem(invitation: DemoRecord | undefined): string | null {
  if (!invitation) return 'This invitation link is not valid.'
  if (invitation.kind !== 'FIRST_ADMIN') return 'This invitation link is not valid.'
  if (invitation.status === 'CONSUMED') return 'This invitation link is not valid.'
  if (invitation.status === 'REVOKED') return 'This invitation was revoked. The platform administrator can resend it.'
  if (invitation.status === 'EXPIRED' || String(invitation.expiresAt) <= nowIso()) return 'This invitation has expired. The platform administrator can resend it.'
  if (invitation.status !== 'INVITED') return 'This invitation link is not valid.'
  return null
}

export function readInvitation(token: string): ApiResult<DemoRecord> {
  const db = loadDb()
  const invitation = db.collections.invitations.find((row) => row.token === token)
  const problem = invitationProblem(invitation)
  if (problem || !invitation) return fail(422, problem ?? 'This invitation link is not valid.')
  return {
    ok: true,
    data: {
      ...invitation,
      token: '',
    },
  }
}

export function acceptInvitation(token: string, input: { email: string; displayName: string; credential: string; confirm: string }): ApiResult<DemoRecord> {
  const db = loadDb()
  const invitation = db.collections.invitations.find((row) => row.token === token)
  const problem = invitationProblem(invitation)
  if (problem || !invitation) return fail(422, problem ?? 'This invitation link is not valid.')
  const email = normalizeEmail(input.email)
  if (email !== invitation.email) return fail(422, 'This invitation link is not valid.')
  const displayName = input.displayName.trim()
  if (!displayName) return fail(422, 'Enter a display name.', { displayName: 'Enter a display name.' })
  if (!input.credential || input.credential !== input.confirm) return fail(422, 'The demo credentials do not match.', { credential: 'Enter matching demo credentials.' })
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === invitation.tenantId)
  const tenant = db.collections.tenants.find((row) => row.id === invitation.tenantId)
  if (!admin || !tenant) return fail(422, 'This invitation link is not valid.')
  if (admin.status === 'ACTIVE') return fail(409, 'This invitation was already accepted.')
  const salt = newId('salt')
  admin.displayName = displayName
  admin.title = displayName
  admin.status = 'ACTIVE'
  admin.permissions = [...SETUP_PERMISSIONS]
  admin.credentialSalt = salt
  admin.credentialHash = hashSecret(input.credential, salt)
  admin.updatedAt = nowIso()
  admin.version = Number(admin.version) + 1
  invitation.status = 'CONSUMED'
  invitation.token = ''
  invitation.updatedAt = nowIso()
  tenant.administratorState = 'ACTIVE'
  tenant.invitationState = 'CONSUMED'
  tenant.lastEvent = 'First administrator accepted the invitation'
  tenant.nextAction = 'Activate tenant'
  tenant.updatedAt = nowIso()
  tenant.version = Number(tenant.version) + 1
  audit(db, { id: 'first_admin', name: displayName, title: 'First administrator', purpose: '', scope: 'COMPANY', scopeMeaning: '', userId: admin.id, employeeId: null, companyId: null, siteIds: [], departmentId: null, teamId: null, permissions: [...SETUP_PERMISSIONS] }, 'invitation.accept', tenant, 'The first administrator account is Active. Setup authority is granted. No property or attendance permission is granted.')
  saveDb(db)
  return { ok: true, data: admin }
}

export function signInFirstAdmin(email: string, credential: string): ApiResult<{ admin: DemoRecord; tenant: DemoRecord }> {
  const generic = fail<{ admin: DemoRecord; tenant: DemoRecord }>(403, 'Sign-in failed. Check the email and credential and try again.')
  const db = loadDb()
  const admin = db.collections.tenantAdmins.find((row) => row.email === normalizeEmail(email))
  if (!admin || admin.status !== 'ACTIVE' || !admin.credentialSalt || !admin.credentialHash) return generic
  if (hashSecret(credential, String(admin.credentialSalt)) !== admin.credentialHash) return generic
  const tenant = db.collections.tenants.find((row) => row.id === admin.tenantId)
  if (!tenant || tenant.status === 'SUSPENDED' || tenant.status === 'RETIRED') return generic
  saveSession({ kind: 'first-admin', adminId: admin.id, tenantId: tenant.id })
  return { ok: true, data: { admin, tenant } }
}

export function activateTenant(actor: Actor, tenantId: string, expectedVersion: number): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  const db = loadDb()
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === tenantId)
  if (!tenant) return fail(404, 'Tenant not found.')
  if (tenant.version !== expectedVersion) return fail(409, 'This tenant changed since you opened it. Refresh and try again.')
  if (tenant.status !== 'PROVISIONING') return fail(409, 'Only a Provisioning tenant can be activated.')
  if (!admin || admin.status !== 'ACTIVE') return fail(409, 'The first administrator must accept the invitation before this tenant can be activated.')
  tenant.status = 'ACTIVE'
  tenant.activatedAt = nowIso()
  tenant.lastEvent = 'Tenant activated'
  tenant.nextAction = 'Open company setup'
  tenant.version = Number(tenant.version) + 1
  tenant.updatedAt = nowIso()
  db.collections.notifications.unshift(record({
    id: newId('ntf'),
    ref: `NTF-${tenant.ref}`,
    title: `${tenant.title} is Active`,
    status: 'UNREAD',
    recipientUserId: admin.id,
    body: 'The tenant is Active. Company setup can open. Business modules are not active yet.',
    companyId: tenant.companyId,
  }, actor))
  audit(db, actor, 'tenant.activate', tenant, 'Proposed required setup: the first administrator account is Active. Company profile, business, and workspace activation are not required for this transition.')
  saveDb(db)
  return { ok: true, data: tenant }
}

export function suspendTenant(actor: Actor, tenantId: string, expectedVersion: number, reason: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  if (!reason.trim()) return fail(422, 'Enter a suspend reason.', { reason: 'Enter a suspend reason.' })
  const db = loadDb()
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  if (!tenant) return fail(404, 'Tenant not found.')
  if (tenant.version !== expectedVersion) return fail(409, 'This tenant changed since you opened it. Refresh and try again.')
  if (tenant.status !== 'ACTIVE') return fail(409, 'Only an Active tenant can be suspended.')
  tenant.status = 'SUSPENDED'
  tenant.suspendReason = reason.trim()
  tenant.lastEvent = 'Tenant suspended'
  tenant.nextAction = 'Restore when operations may resume'
  tenant.version = Number(tenant.version) + 1
  tenant.updatedAt = nowIso()
  saveSession(null)
  audit(db, actor, 'tenant.suspend', tenant, reason.trim())
  saveDb(db)
  return { ok: true, data: tenant }
}

export function restoreTenant(actor: Actor, tenantId: string, expectedVersion: number): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  const db = loadDb()
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  if (!tenant) return fail(404, 'Tenant not found.')
  if (tenant.version !== expectedVersion) return fail(409, 'This tenant changed since you opened it. Refresh and try again.')
  if (tenant.status !== 'SUSPENDED') return fail(409, 'Only a Suspended tenant can be restored.')
  tenant.status = 'ACTIVE'
  tenant.lastEvent = 'Tenant restored'
  tenant.nextAction = 'Open company setup'
  tenant.version = Number(tenant.version) + 1
  tenant.updatedAt = nowIso()
  audit(db, actor, 'tenant.restore', tenant, 'Restore returns the tenant to Active. It does not accept an invitation or reactivate a suspended person.')
  saveDb(db)
  return { ok: true, data: tenant }
}

export function grantEntitlement(actor: Actor, tenantId: string, moduleRef: string, effectiveAt: string, reason: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  if (!reason.trim()) return fail(422, 'Enter a reason.', { reason: 'Enter a reason.' })
  if (!effectiveAt) return fail(422, 'Enter an effective time.', { effectiveAt: 'Enter an effective time.' })
  const db = loadDb()
  const tenant = db.collections.tenants.find((row) => row.id === tenantId)
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === tenantId)
  const module = db.collections.catalogModules.find((row) => row.ref === moduleRef)
  if (!tenant || !entitlement) return fail(404, 'Tenant entitlement not found.')
  if (!module || module.status !== 'PUBLISHED') return fail(422, 'Select a published module.')
  const current = Array.isArray(entitlement.moduleRefs) ? entitlement.moduleRefs.map(String) : []
  if (current.includes(moduleRef)) return fail(409, 'That module is already entitled.')
  entitlement.moduleRefs = [...current, moduleRef]
  entitlement.version = Number(entitlement.version) + 1
  entitlement.updatedAt = nowIso()
  db.collections.entitlements.unshift(record({
    id: newId('ent'),
    ref: `ENT-${newId('h').slice(-6)}`,
    title: `${moduleRef} entitled`,
    status: 'ENTITLED',
    tenantId,
    moduleRefs: [moduleRef],
    effectiveAt,
    reason: reason.trim(),
    activatesModule: false,
  }, actor))
  tenant.lastEvent = `${moduleRef} entitled`
  audit(db, actor, 'entitlement.grant', tenant, `${moduleRef} entitled. The module is not activated.`)
  saveDb(db)
  return { ok: true, data: entitlement }
}

export function withdrawEntitlement(actor: Actor, tenantId: string, moduleRef: string, reason: string): ApiResult<DemoRecord> {
  const denied = requirePlatform(actor, 'platform.tenant.manage')
  if (denied) return denied
  if (!reason.trim()) return fail(422, 'Enter a reason.', { reason: 'Enter a reason.' })
  const db = loadDb()
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === tenantId && row.status === 'RECORDED')
  if (!entitlement) return fail(404, 'Tenant entitlement not found.')
  const active = Array.isArray(entitlement.businessModulesActive) ? entitlement.businessModulesActive.map(String) : []
  if (active.includes(moduleRef) || HARBOR_ENTITLEMENT_REFS.includes(moduleRef)) {
    return fail(409, 'Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.')
  }
  return fail(409, 'Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.')
}

export function firstAdminActor(db: DemoDb, adminId: string): Actor | null {
  const admin = db.collections.tenantAdmins.find((row) => row.id === adminId)
  const tenant = db.collections.tenants.find((row) => row.id === admin?.tenantId)
  if (!admin || !tenant || admin.status !== 'ACTIVE' || tenant.status === 'SUSPENDED') return null
  const base: Actor = {
    id: 'first_admin',
    name: String(admin.displayName ?? admin.title),
    title: 'First administrator',
    purpose: 'Customer administrator during setup',
    scope: 'COMPANY',
    scopeMeaning: 'Own tenant setup only',
    userId: admin.id,
    employeeId: null,
    companyId: tenant.companyId ? String(tenant.companyId) : null,
    siteIds: [],
    departmentId: null,
    teamId: null,
    permissions: Array.isArray(admin.permissions) ? admin.permissions.map(String) : [...SETUP_PERMISSIONS],
  }
  const context = resolveWorkContext(base, db)
  const roleIds = Array.isArray(admin.roleIds) ? admin.roleIds.map(String) : []
  const granted = roleIds.flatMap((roleId) => {
    const role = db.collections.roles.find((row) => row.id === roleId && row.businessId === context.businessId && row.status === 'ACTIVE')
    return Array.isArray(role?.permissions) ? role.permissions.map(String) : []
  })
  const stored = Array.isArray(admin.permissions) ? admin.permissions.map(String) : [...SETUP_PERMISSIONS]
  const retained = stored.filter((code) => code !== 'property.configure' && code !== 'rooms.configure')
  const allowlist = stored.filter((code) => code === 'property.configure' || code === 'rooms.configure')
  const roleBusinesses = roleIds.map((roleId) => db.collections.roles.find((row) => row.id === roleId)?.businessId)
  const allowlistHere = roleIds.length === 0 || roleBusinesses.includes(context.businessId) ? allowlist : []
  return {
    ...base,
    siteIds: db.collections.sites.filter((row) => row.businessId === context.businessId).map((row) => row.id),
    permissions: [...new Set([...retained, ...allowlistHere, ...granted])],
  }
}
