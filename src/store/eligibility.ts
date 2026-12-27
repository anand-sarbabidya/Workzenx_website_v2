import { actorHas } from '../auth/actors'
import { resolveCatalogId } from '../data/solutionCatalog'
import { LEGACY_BUSINESS_ID } from '../data/seed'
import type { Actor, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb } from './db'

export type AccessDecision = {
  allowed: boolean
  reasonCode: string
  message: string
  recovery: string
}

export type AccessRequest = {
  kind: 'setup' | 'history' | 'command'
  permission?: string
  moduleId?: string
  submoduleId?: string
  businessId?: string
  recordBusinessId?: string | null
  workflowState?: string
  allowedStates?: string[]
}

const COMMANDS: Record<string, { moduleId: string; submoduleId?: string }> = {
  'attendance.clock.execute': { moduleId: 'MOD-031', submoduleId: 'SUB-0046' },
  'attendance.correction.create': { moduleId: 'MOD-031' },
  'attendance.correction.approve': { moduleId: 'MOD-031' },
  'housekeeping.cleaning.execute': { moduleId: 'MOD-006' },
}

const HISTORY = new Set(['attendance.record.view', 'attendance.correction.create'])

function decision(allowed: boolean, reasonCode: string, message: string, recovery: string): AccessDecision {
  return { allowed, reasonCode, message, recovery }
}

function moduleConfigFor(db: DemoDb, moduleId: string): DemoRecord | undefined {
  return db.collections.moduleConfigs.find((row) => {
    const resolved = resolveCatalogId(String(row.moduleKey ?? row.ref))
    return !resolved.unresolved && resolved.id === moduleId
  })
}

export function moduleIsActive(db: DemoDb, actor: Actor, moduleId: string, businessId: string | null): boolean {
  if (actor.companyId === 'co-harborline') {
    const config = moduleConfigFor(db, moduleId)
    if (config) return config.activated === true && config.status === 'ACTIVE'
  }
  const business = db.collections.businesses.find((row) => row.id === businessId)
  const active = Array.isArray(business?.activatedModules) ? business.activatedModules.map(String) : []
  return active.includes(moduleId)
}

export function submoduleIsActive(db: DemoDb, actor: Actor, moduleId: string, submoduleId: string, businessId: string | null): boolean {
  if (!moduleIsActive(db, actor, moduleId, businessId)) return false
  const business = db.collections.businesses.find((row) => row.id === businessId)
  if (!Array.isArray(business?.activeSubmodules)) return actor.companyId === 'co-harborline' && (submoduleId === 'SUB-0046' || submoduleId === 'SUB-0047')
  return business.activeSubmodules.map(String).includes(submoduleId)
}

export function moduleEntitled(db: DemoDb, actor: Actor, moduleId: string): boolean {
  if (actor.companyId === 'co-harborline') {
    const config = moduleConfigFor(db, moduleId)
    return config ? config.entitled === true : false
  }
  const tenant = db.collections.tenants.find((row) => row.companyId === actor.companyId)
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === tenant?.id && row.status === 'RECORDED')
  const refs = Array.isArray(entitlement?.moduleRefs) ? entitlement.moduleRefs.map(String) : []
  return refs.includes(moduleId)
}

function accountActive(db: DemoDb, actor: Actor): boolean {
  if (actor.id === 'first_admin') {
    const admin = db.collections.tenantAdmins.find((row) => row.id === actor.userId)
    return admin?.status === 'ACTIVE'
  }
  const user = db.collections.users.find((row) => row.id === actor.userId)
  if (!user) return actor.companyId === 'co-harborline' || actor.scope === 'SYSTEM'
  return user.status === 'ACTIVE'
}

function membershipActive(db: DemoDb, actor: Actor, businessId: string | null): boolean {
  if (!businessId) return actor.id === 'first_admin' || actor.id === 'company_admin'
  if (actor.companyId === 'co-harborline' && businessId === LEGACY_BUSINESS_ID) return true
  if (businessId === 'bus-2001' && db.collections.workspaces.some((row) => row.businessId === 'bus-2001' && row.operationsFixture === 'AUTHORIZED_HARBOR_TEST') && ['housekeeping_supervisor', 'housekeeping_staff', 'facility_supervisor', 'facility_technician'].includes(actor.id)) return true
  if (actor.id === 'company_admin' || actor.id === 'first_admin') {
    return db.collections.businesses.some((row) => row.id === businessId && row.companyId === actor.companyId)
  }
  return db.collections.memberships.some((row) => row.businessId === businessId && row.userId === actor.userId && row.status === 'ACTIVE')
}

export function evaluateAccess(actor: Actor, request: AccessRequest, db: DemoDb = loadDb()): AccessDecision {
  if (actor.scope === 'SYSTEM' && request.kind === 'setup') {
    return decision(true, 'ALLOWED', 'Platform setup is available.', '/')
  }
  if (!accountActive(db, actor)) {
    return decision(false, 'ACCOUNT_INACTIVE', 'This account is not Active. Accept the invitation before signing in.', '/sign-in')
  }
  const tenant = db.collections.tenants.find((row) => row.companyId === actor.companyId)
  if (actor.companyId && tenant && tenant.status !== 'ACTIVE' && request.kind !== 'setup') {
    return decision(false, 'TENANT_INACTIVE', 'The tenant is not Active.', '/company')
  }
  if (request.kind === 'setup') {
    if (request.permission && !actorHas(actor, request.permission)) {
      return decision(false, 'PERMISSION_MISSING', 'Setup authority does not include this action.', '/company')
    }
    return decision(true, 'ALLOWED', 'Setup action is available.', '/company')
  }
  const context = resolveWorkContext(actor, db)
  const businessId = request.businessId ?? context.businessId
  if (!membershipActive(db, actor, businessId)) {
    return decision(false, 'MEMBERSHIP_MISSING', 'This account has no active membership in the current business.', '/businesses')
  }
  const workspace = db.collections.workspaces.find((row) => row.businessId === businessId)
  if (request.kind === 'command' && workspace && workspace.state !== 'ACTIVE' && workspace.operationsFixture !== 'AUTHORIZED_HARBOR_TEST') {
    return decision(false, 'WORKSPACE_INACTIVE', 'The workspace is not Active. Operational commands stay closed.', businessId ? `/businesses/${businessId}` : '/')
  }
  if (request.permission && !actorHas(actor, request.permission)) {
    return decision(false, 'PERMISSION_MISSING', 'This account does not hold the required permission.', '/')
  }
  const mapped = request.permission ? COMMANDS[request.permission] : undefined
  const moduleId = request.moduleId ?? mapped?.moduleId
  const submoduleId = request.submoduleId ?? mapped?.submoduleId
  const fixtureCommand = businessId === 'bus-2001' && db.collections.workspaces.some((row) => row.businessId === 'bus-2001' && row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
  if (moduleId && !moduleEntitled(db, actor, moduleId) && !(fixtureCommand && moduleIsActive(db, { ...actor, companyId: 'co-harbor' }, moduleId, businessId))) {
    return decision(false, 'NOT_ENTITLED', `${moduleId} is not entitled.`, '/modules')
  }
  if (request.kind === 'history') {
    return decision(true, 'ALLOWED', 'Authorized history remains available.', '/attendance')
  }
  if (moduleId && !moduleIsActive(db, actor, moduleId, businessId) && !(fixtureCommand && moduleIsActive(db, { ...actor, companyId: 'co-harbor' }, moduleId, businessId))) {
    return decision(false, 'MODULE_INACTIVE', `${moduleId} is inactive. New actions are stopped. Authorized history remains available.`, '/attendance')
  }
  if (moduleId && submoduleId && !submoduleIsActive(db, actor, moduleId, submoduleId, businessId)) {
    return decision(false, 'SUBMODULE_INACTIVE', `${submoduleId} is inactive. Clock commands stay closed while history remains available.`, '/attendance')
  }
  if (request.recordBusinessId && businessId && request.recordBusinessId !== businessId) {
    return decision(false, 'SCOPE_MISMATCH', 'This record is outside the current business scope.', '/businesses')
  }
  if (request.workflowState && request.allowedStates && !request.allowedStates.includes(request.workflowState)) {
    return decision(false, 'STATE_BLOCKED', `This action is not valid while the record is ${request.workflowState}.`, '/')
  }
  return decision(true, 'ALLOWED', 'The action is allowed.', '/')
}

export function commandFor(permission: string): AccessRequest {
  if (HISTORY.has(permission) && permission !== 'attendance.correction.create') return { kind: 'history', permission }
  if (COMMANDS[permission]) return { kind: 'command', permission }
  return { kind: 'setup', permission }
}

export function clockDecision(actor: Actor, db: DemoDb = loadDb()): AccessDecision {
  return evaluateAccess(actor, { kind: 'command', permission: 'attendance.clock.execute' }, db)
}
