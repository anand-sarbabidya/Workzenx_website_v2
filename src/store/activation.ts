import { actorHas } from '../auth/actors'
import { catalogEntry, requiredClosure, SOLUTION_CATALOG } from '../data/solutionCatalog'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb } from './db'
import { moduleEntitled, moduleIsActive } from './eligibility'

function fail<T>(status: 403 | 404 | 409 | 422, message: string): ApiResult<T> {
  return { ok: false, error: { status, message } }
}

function canActivate(actor: Actor): boolean {
  return actorHas(actor, 'core.module.configure') || actorHas(actor, 'core.tenant.configure')
}

function businessOf(actor: Actor, businessId?: string): DemoRecord | null {
  const db = loadDb()
  const id = businessId ?? resolveWorkContext(actor, db).businessId
  return db.collections.businesses.find((row) => row.id === id && row.companyId === actor.companyId) ?? null
}

function activeModules(business: DemoRecord): string[] {
  return Array.isArray(business.activatedModules) ? business.activatedModules.map(String) : []
}

function activeSubmodules(business: DemoRecord): string[] {
  return Array.isArray(business.activeSubmodules) ? business.activeSubmodules.map(String) : []
}

export function dependencyOrder(moduleIds: string[]): { order: string[]; cycle: string[] } {
  const order: string[] = []
  const visiting = new Set<string>()
  const visited = new Set<string>()
  const cycle: string[] = []
  const visit = (id: string) => {
    if (visited.has(id) || cycle.length) return
    if (visiting.has(id)) {
      cycle.push(id)
      return
    }
    visiting.add(id)
    for (const dep of catalogEntry(id)?.required ?? []) visit(dep)
    visiting.delete(id)
    visited.add(id)
    if (moduleIds.includes(id) || requiredClosure(moduleIds).includes(id)) order.push(id)
  }
  moduleIds.forEach(visit)
  return { order, cycle }
}

export function activationBlockers(actor: Actor, moduleId: string, businessId?: string): string[] {
  const db = loadDb()
  const business = businessOf(actor, businessId)
  const blockers: string[] = []
  const entry = catalogEntry(moduleId)
  if (!entry) return [`Unknown identifier ${moduleId}.`]
  if (entry.kind === 'module' || entry.kind === 'service') {
    const published = db.collections.catalogModules.some((row) => String(row.ref) === moduleId && row.status === 'PUBLISHED')
    if (actor.companyId !== 'co-harborline' && !published) blockers.push(`${moduleId} is not published.`)
    if (!moduleEntitled(db, actor, moduleId) && actor.companyId !== 'co-harborline') blockers.push(`${moduleId} is not entitled. Ask the platform administrator.`)
  }
  if (!business) blockers.push('Select a business before activation.')
  const sites = db.collections.sites.filter((row) => row.businessId === business?.id && row.status === 'ACTIVE')
  if ((moduleId === 'MOD-001' || moduleId === 'MOD-031' || moduleId === 'MOD-050') && business && sites.length === 0) {
    blockers.push(`${moduleId} needs an active site in this business.`)
  }
  if (moduleId === 'MOD-002' && business && !activeModules(business).includes('MOD-001') && !moduleIsActive(db, actor, 'MOD-001', business.id)) {
    blockers.push('MOD-002 needs an active property module MOD-001.')
  }
  const extra = db.collections as Record<string, typeof db.collections.rooms | undefined>
  const properties = extra.properties
  if ((moduleId === 'MOD-002' || moduleId === 'MOD-003') && business && Array.isArray(properties) && !properties.some((row) => row.businessId === business.id && row.status === 'ACTIVE')) {
    blockers.push(`${moduleId} needs an Active property.`)
  }
  const roomTypes = extra.roomTypes
  if (moduleId === 'MOD-003' && business && Array.isArray(roomTypes) && !roomTypes.some((row) => row.businessId === business.id)) {
    blockers.push('MOD-003 needs a room type. Room management creates that master data after MOD-002 is active.')
  }
  if (moduleId === 'MOD-003' && business && !activeModules(business).includes('MOD-002') && !moduleIsActive(db, actor, 'MOD-002', business.id)) {
    blockers.push('MOD-003 needs active room management MOD-002.')
  }
  if (moduleId === 'MOD-004' && business && !db.collections.rooms.some((row) => row.businessId === business.id || row.siteId && sites.some((site) => site.id === row.siteId))) {
    blockers.push('MOD-004 needs rooms and reservations.')
  }
  if (moduleId === 'MOD-004' && business && (!activeModules(business).includes('MOD-002') || !activeModules(business).includes('MOD-003'))) {
    blockers.push('MOD-004 needs active rooms and reservations.')
  }
  if (moduleId === 'MOD-005' && business && !activeModules(business).includes('MOD-004')) blockers.push('MOD-005 needs active front desk MOD-004.')
  for (const dep of entry.required) {
    if (catalogEntry(dep)?.kind === 'submodule') continue
    if (actor.companyId === 'co-harborline') continue
    if (business && !moduleIsActive(db, actor, dep, business.id) && !activeModules(business).includes(dep)) {
      blockers.push(`${moduleId} needs ${dep} active first.`)
    }
  }
  return [...new Set(blockers)]
}

function audit(db: DemoDb, actor: Actor, action: string, record: DemoRecord, comment: string): void {
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: record.companyId,
    businessId: record.businessId ?? record.id,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${Math.floor(Math.random() * 9000 + 1000)}`,
    title: `${action} · ${record.ref}`,
    actorName: actor.name,
    action,
    module: 'activation',
    targetCollection: 'businesses',
    targetId: record.id,
    occurredAt: nowIso(),
    comment,
  })
}

export function changeModuleState(actor: Actor, moduleId: string, next: 'ACTIVE' | 'INACTIVE', businessId?: string): ApiResult<DemoRecord> {
  if (!canActivate(actor)) return fail(403, 'Changing module state needs setup or module authority.')
  const business = businessOf(actor, businessId)
  if (!business) return fail(409, 'Select a business before changing module state.')
  const before = activeModules(business)
  const order = dependencyOrder([moduleId, ...before])
  if (order.cycle.length) return fail(422, `Dependency cycle includes ${order.cycle.join(', ')}.`)
  if (next === 'ACTIVE') {
    const blockers = activationBlockers(actor, moduleId, business.id)
    if (blockers.length) return fail(422, blockers.join(' '))
  }
  if (next === 'INACTIVE') {
    const dependents = SOLUTION_CATALOG.filter((entry) => entry.required.includes(moduleId) && before.includes(entry.id))
    if (dependents.length) return fail(409, `Deactivate ${dependents.map((entry) => entry.id).join(', ')} before removing ${moduleId}.`)
  }
  const db = loadDb()
  const live = db.collections.businesses.find((row) => row.id === business.id)
  if (!live) return fail(404, 'Business not found.')
  const previous = activeModules(live)
  live.activatedModules = next === 'ACTIVE' ? [...new Set([...previous, moduleId])] : previous.filter((id) => id !== moduleId)
  if (next === 'INACTIVE') {
    live.activeSubmodules = activeSubmodules(live).filter((id) => catalogEntry(id)?.parentId !== moduleId)
  }
  live.updatedAt = nowIso()
  live.version = Number(live.version) + 1
  if (actor.companyId === 'co-harborline') {
    const config = db.collections.moduleConfigs.find((row) => {
      const key = String(row.moduleKey ?? '')
      return (moduleId === 'MOD-031' && key === 'attendance') || (moduleId === 'MOD-006' && key === 'housekeeping') || (moduleId === 'MOD-029' && key === 'workforce')
    })
    if (config) {
      config.status = next
      config.activated = next === 'ACTIVE'
      config.version = Number(config.version) + 1
    }
  }
  audit(db, actor, next === 'ACTIVE' ? 'module.activate' : 'module.deactivate', live, `${moduleId} ${previous.includes(moduleId) ? 'ACTIVE' : 'INACTIVE'} → ${next}. Previous set is restored if this save fails.`)
  try {
    saveDb(db)
  } catch {
    live.activatedModules = previous
    saveDb(db)
    return fail(409, 'Activation was not saved. The previous module set is unchanged.')
  }
  return { ok: true, data: live }
}

export function changeSubmoduleState(actor: Actor, submoduleId: string, next: 'ACTIVE' | 'INACTIVE', businessId?: string): ApiResult<DemoRecord> {
  if (!canActivate(actor)) return fail(403, 'Changing a submodule needs setup or module authority.')
  const business = businessOf(actor, businessId)
  if (!business) return fail(409, 'Select a business before changing a submodule.')
  const parent = catalogEntry(submoduleId)?.parentId
  if (!parent) return fail(422, 'Unknown submodule.')
  const db = loadDb()
  if (next === 'ACTIVE' && !moduleIsActive(db, actor, parent, business.id) && !activeModules(business).includes(parent)) {
    return fail(409, `${submoduleId} cannot activate while ${parent} is inactive.`)
  }
  const live = db.collections.businesses.find((row) => row.id === business.id)
  if (!live) return fail(404, 'Business not found.')
  const current = activeSubmodules(live)
  const baseline = current.length || Array.isArray(live.activeSubmodules) ? current : (actor.companyId === 'co-harborline' ? ['SUB-0046'] : [])
  live.activeSubmodules = next === 'ACTIVE' ? [...new Set([...baseline, submoduleId])] : baseline.filter((id) => id !== submoduleId)
  live.updatedAt = nowIso()
  live.version = Number(live.version) + 1
  audit(db, actor, next === 'ACTIVE' ? 'submodule.activate' : 'submodule.deactivate', live, `${submoduleId} → ${next}`)
  saveDb(db)
  return { ok: true, data: live }
}

export function moduleHealth(actor: Actor, businessId?: string) {
  const db = loadDb()
  const business = businessOf(actor, businessId)
  const draft = db.collections.workspaceDrafts.find((row) => row.businessId === business?.id)
  const pending = Array.isArray(draft?.moduleIds) ? draft.moduleIds.map(String) : []
  return SOLUTION_CATALOG.filter((entry) => entry.kind === 'module' || entry.kind === 'service' || entry.kind === 'submodule').map((entry) => {
    const active = entry.kind === 'submodule'
      ? Boolean(business && (activeSubmodules(business).includes(entry.id) || (!Array.isArray(business.activeSubmodules) && actor.companyId === 'co-harborline' && (entry.id === 'SUB-0046' || entry.id === 'SUB-0047') && moduleIsActive(db, actor, 'MOD-031', business.id))))
      : Boolean(business && moduleIsActive(db, actor, entry.id, business.id))
    const blockers = entry.kind === 'submodule' ? [] : activationBlockers(actor, entry.id, business?.id)
    const state = active ? 'active' : blockers.length ? 'blocked' : pending.includes(entry.id) ? 'pending-change' : 'inactive'
    return { id: entry.id, name: entry.name, state, blockers, required: entry.required, optional: entry.optional, owner: blockers.length ? 'Company administrator or platform administrator' : 'Company administrator' }
  })
}

export function attendanceReadiness(actor: Actor, businessId?: string) {
  const db = loadDb()
  const business = businessOf(actor, businessId)
  const workspace = db.collections.workspaces.find((row) => row.businessId === business?.id)
  const tenant = db.collections.tenants.find((row) => row.companyId === actor.companyId)
  const employees = db.collections.employees.filter((row) => row.businessId === business?.id && row.status === 'ACTIVE')
  const policy = db.collections.attendancePolicies.find((row) => row.businessId === business?.id || row.siteId && db.collections.sites.some((site) => site.id === row.siteId && site.businessId === business?.id))
  const admin = db.collections.tenantAdmins.find((row) => row.companyId === actor.companyId || row.tenantId === tenant?.id)
  const company = db.collections.companies.find((row) => row.id === actor.companyId)
  const checks = [
    { id: 'tenant', label: 'Tenant Active', ok: tenant?.status === 'ACTIVE' || actor.companyId === 'co-harborline', route: '/company' },
    { id: 'admin', label: 'First administrator Active', ok: actor.companyId === 'co-harborline' || admin?.status === 'ACTIVE', route: '/onboarding/ready' },
    { id: 'profile', label: 'Company profile saved', ok: Boolean(company?.timezone || company?.title || company?.name), route: '/company' },
    { id: 'business', label: 'Business exists', ok: Boolean(business), route: '/businesses' },
    { id: 'site', label: 'Site exists', ok: db.collections.sites.some((row) => row.businessId === business?.id), route: '/organization' },
    { id: 'entitled', label: 'MOD-031 entitled', ok: Boolean(business && (actor.companyId === 'co-harborline' || moduleEntitled(db, actor, 'MOD-031'))), route: '/modules/health' },
    { id: 'deps', label: 'Mandatory dependencies active', ok: Boolean(business && (actor.companyId === 'co-harborline' || ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'].every((id) => moduleIsActive(db, actor, id, business.id) || activeModules(business).includes(id)))), route: business ? `/businesses/${business.id}/builder` : '/solution' },
    { id: 'attendance', label: 'MOD-031 active', ok: Boolean(business && moduleIsActive(db, actor, 'MOD-031', business.id)), route: business ? `/businesses/${business.id}/builder` : '/solution' },
    { id: 'clock', label: 'SUB-0046 active', ok: Boolean(business && (activeSubmodules(business).includes('SUB-0046') || (!Array.isArray(business.activeSubmodules) && actor.companyId === 'co-harborline'))), route: business ? `/businesses/${business.id}/builder` : '/solution' },
    { id: 'policy', label: 'Attendance policy saved', ok: Boolean(policy), route: '/attendance/policies' },
    { id: 'employee', label: 'Active minimum employee', ok: employees.length > 0, route: '/attendance/employees' },
    { id: 'administer', label: 'Tenant administrator can administer', ok: actorHas(actor, 'core.tenant.configure') || actorHas(actor, 'core.module.configure'), route: '/m/roles' },
  ]
  return { checks, ready: checks.every((check) => check.ok), workspace }
}

export function activateWorkspace(actor: Actor, businessId?: string): ApiResult<DemoRecord> {
  if (!canActivate(actor)) return fail(403, 'Workspace activation needs setup authority.')
  const readiness = attendanceReadiness(actor, businessId)
  if (!readiness.ready) return fail(422, 'Readiness checks have not passed.')
  const business = businessOf(actor, businessId)
  if (!business) return fail(409, 'Select a business.')
  const db = loadDb()
  const workspace = db.collections.workspaces.find((row) => row.businessId === business.id)
  if (!workspace) return fail(404, 'Workspace not found.')
  workspace.state = 'ACTIVE'
  workspace.status = 'ACTIVE'
  workspace.version = Number(workspace.version) + 1
  const live = db.collections.businesses.find((row) => row.id === business.id)
  if (live) {
    live.workspaceState = 'ACTIVE'
    live.readiness = 'READY'
  }
  saveDb(db)
  return { ok: true, data: workspace }
}
