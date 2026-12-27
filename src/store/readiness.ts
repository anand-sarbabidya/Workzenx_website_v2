import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb } from './db'
import { moduleIsActive } from './eligibility'

export type CheckGroup = 'organization' | 'capabilities' | 'operating'
export type CheckResult = 'pass' | 'fail' | 'na'

export type ReadinessCheck = {
  id: string
  label: string
  group: CheckGroup
  owner: string
  ownerPermission: string
  applicable: boolean
  result: CheckResult
  ok: boolean
  blockingReason: string
  evidence: string
  sourceRecord: { collection: string; id: string; ref: string } | null
  route: string
  evaluatedAt: string
}

export type ReadinessEvaluation = {
  businessId: string | null
  businessTitle: string
  workspaceState: 'Configuring' | 'Ready' | 'Active' | 'Setup'
  checks: ReadinessCheck[]
  passed: number
  failed: number
  notApplicable: number
  applicable: number
  ready: boolean
  fingerprint: string
  evaluatedAt: string
  stale: boolean
  postActivationIssue: string | null
  proposal: string | null
  history: Array<{ at: string; action: string; detail: string }>
  selectedModules: string[]
  activeModules: string[]
}

const HOTEL_MODULES = ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006']
const SHARED = ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057']

function fail<T>(status: 403 | 404 | 409 | 422, message: string): ApiResult<T> {
  return { ok: false, error: { status, message } }
}

function modulesOf(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String) : []
}

function selectedModules(db: DemoDb, business: DemoRecord | undefined): string[] {
  const draft = db.collections.workspaceDrafts.find((row) => row.businessId === business?.id)
  return [...new Set([...modulesOf(draft?.moduleIds), ...modulesOf(business?.activatedModules)])]
}

function activeModules(business: DemoRecord | undefined): string[] {
  return modulesOf(business?.activatedModules)
}

function workspaceLabel(state: unknown): ReadinessEvaluation['workspaceState'] {
  if (state === 'ACTIVE') return 'Active'
  if (state === 'READY') return 'Ready'
  if (state === 'SETUP') return 'Setup'
  return 'Configuring'
}

function check(partial: Omit<ReadinessCheck, 'result' | 'ok' | 'evaluatedAt'> & { evaluatedAt: string }): ReadinessCheck {
  const result: CheckResult = !partial.applicable ? 'na' : partial.blockingReason ? 'fail' : 'pass'
  return { ...partial, result, ok: result !== 'fail' }
}

function source(collection: string, record: DemoRecord | undefined | null): ReadinessCheck['sourceRecord'] {
  if (!record) return null
  return { collection, id: record.id, ref: String(record.ref ?? record.id) }
}

export function readinessFingerprint(checks: ReadinessCheck[]): string {
  return checks.map((row) => `${row.id}:${row.result}:${row.sourceRecord?.id ?? ''}:${row.evidence}`).join('|')
}

export function evaluateReadiness(actor: Actor, businessId?: string): ReadinessEvaluation {
  const db = loadDb()
  const evaluatedAt = nowIso()
  const context = resolveWorkContext(actor, db)
  const id = businessId ?? context.businessId
  const business = db.collections.businesses.find((row) => row.id === id && row.companyId === actor.companyId)
  const workspace = db.collections.workspaces.find((row) => row.businessId === business?.id)
  const tenant = db.collections.tenants.find((row) => row.companyId === actor.companyId)
  const company = db.collections.companies.find((row) => row.id === actor.companyId)
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === tenant?.id || row.companyId === actor.companyId)
  const selected = selectedModules(db, business)
  const active = activeModules(business)
  const harborline = actor.companyId === 'co-harborline'
  const hotel = !harborline && (selected.some((moduleId) => HOTEL_MODULES.includes(moduleId)) || active.some((moduleId) => HOTEL_MODULES.includes(moduleId)))
  const attendance = harborline || selected.includes('MOD-031') || Boolean(business && moduleIsActive(db, actor, 'MOD-031', business.id))
  const reservations = hotel && (selected.includes('MOD-003') || Boolean(business && moduleIsActive(db, actor, 'MOD-003', business.id)))
  const housekeeping = hotel && (selected.includes('MOD-006') || Boolean(business && moduleIsActive(db, actor, 'MOD-006', business.id)))
  const folio = hotel && (selected.includes('MOD-005') || Boolean(business && moduleIsActive(db, actor, 'MOD-005', business.id)))
  const property = db.collections.properties.find((row) => row.businessId === business?.id && row.status === 'ACTIVE')
    ?? db.collections.properties.find((row) => row.businessId === business?.id)
  const types = db.collections.roomTypes.filter((row) => row.businessId === business?.id && row.status === 'ACTIVE')
  const missingCapacity = types.find((type) => !db.collections.occupancyCapacities.some((row) => row.roomTypeId === type.id && row.roomId == null))
  const rooms = db.collections.rooms.filter((row) => row.businessId === business?.id && row.status !== 'INACTIVE' && row.activeFlag !== false)
  const policy = db.collections.propertyPolicies.find((row) => row.businessId === business?.id)
  const inspectionRequired = policy ? policy.inspectionRequired !== false : housekeeping
  const employees = db.collections.employees.filter((row) => row.businessId === business?.id && row.status === 'ACTIVE')
  const attendancePolicy = db.collections.attendancePolicies.find((row) => row.businessId === business?.id)
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === tenant?.id && row.status === 'RECORDED')
  const entitled = modulesOf(entitlement?.moduleRefs)
  const exceptions = db.collections.configurationExceptions.filter((row) => row.businessId === business?.id && row.status === 'OPEN')
  const businessDate = property?.businessDate ? String(property.businessDate) : ''
  const sellLimit = db.collections.sellLimits.find((row) => row.businessId === business?.id && row.date === businessDate)
  const ratePlan = db.collections.ratePlans.find((row) => row.businessId === business?.id && row.status === 'ACTIVE')
  const reservationRole = db.collections.roles.find((row) => row.businessId === business?.id && row.status === 'ACTIVE' && modulesOf(row.permissions).includes('reservations.manage'))
  const site = db.collections.sites.find((row) => row.businessId === business?.id)
  const rows: ReadinessCheck[] = []
  const add = (item: Omit<ReadinessCheck, 'result' | 'ok' | 'evaluatedAt'>) => rows.push(check({ ...item, evaluatedAt }))

  add({
    id: 'tenant', label: 'Active tenant', group: 'organization', owner: 'Platform administrator', ownerPermission: 'platform.tenant.manage',
    applicable: true, blockingReason: tenant?.status === 'ACTIVE' || harborline ? '' : 'The tenant is not Active.',
    evidence: tenant ? `${tenant.ref} ${tenant.status}` : harborline ? 'Harborline tenant' : 'No tenant',
    sourceRecord: source('tenants', tenant), route: harborline ? '/company' : '/m/tenants',
  })
  add({
    id: 'admin', label: 'First administrator', group: 'organization', owner: 'Platform administrator', ownerPermission: 'platform.tenant.manage',
    applicable: true, blockingReason: harborline || admin?.status === 'ACTIVE' ? '' : 'The first administrator is not Active.',
    evidence: admin ? `${admin.title} ${admin.status}` : harborline ? 'Harborline company administrator' : 'No first administrator',
    sourceRecord: source('tenantAdmins', admin), route: '/onboarding/ready',
  })
  add({
    id: 'profile', label: 'Company profile', group: 'organization', owner: 'Company administrator', ownerPermission: 'core.tenant.configure',
    applicable: true, blockingReason: company?.timezone || company?.title || company?.name ? '' : 'Save the company profile.',
    evidence: company ? String(company.title ?? company.name) : 'No company profile',
    sourceRecord: source('companies', company), route: '/company',
  })
  add({
    id: 'business', label: 'Selected business', group: 'organization', owner: 'Company administrator', ownerPermission: 'core.tenant.configure',
    applicable: true, blockingReason: business ? '' : 'Select a business.',
    evidence: business ? `${business.ref} ${business.title}` : 'No business selected',
    sourceRecord: source('businesses', business), route: '/businesses',
  })
  add({
    id: 'authority', label: 'Setup authority', group: 'organization', owner: 'Company administrator', ownerPermission: 'core.tenant.configure',
    applicable: true, blockingReason: actorHas(actor, 'core.tenant.configure') || actorHas(actor, 'core.module.configure') ? '' : 'The current account cannot configure this business.',
    evidence: actorHas(actor, 'core.tenant.configure') ? 'Current account can configure' : 'Current account lacks setup authority',
    sourceRecord: null, route: '/m/roles',
  })
  add({
    id: 'entitlement', label: 'Entitlement', group: 'organization', owner: 'Platform administrator', ownerPermission: 'platform.tenant.manage',
    applicable: true,
    blockingReason: harborline || entitled.length > 0 ? '' : 'No recorded entitlement.',
    evidence: harborline ? 'Harborline module configuration' : entitled.join(', ') || 'None',
    sourceRecord: source('entitlements', entitlement), route: '/modules/health',
  })
  add({
    id: 'dependencies', label: 'Mandatory dependencies', group: 'capabilities', owner: 'Company administrator', ownerPermission: 'core.module.configure',
    applicable: true,
    blockingReason: !business ? 'Select a business.' : harborline || SHARED.every((moduleId) => active.includes(moduleId) || moduleIsActive(db, actor, moduleId, business.id)) ? '' : 'Activate the shared services required by the selected modules.',
    evidence: business ? active.filter((moduleId) => SHARED.includes(moduleId)).join(', ') || 'None active' : 'No business',
    sourceRecord: source('businesses', business), route: business ? `/businesses/${business.id}/builder` : '/solution',
  })
  add({
    id: 'site', label: 'Site', group: 'operating', owner: 'Company administrator', ownerPermission: 'core.tenant.configure',
    applicable: true, blockingReason: site ? '' : 'Save a site for this business.',
    evidence: site ? `${site.ref} ${site.title}` : 'No site',
    sourceRecord: source('sites', site), route: '/organization',
  })

  add({
    id: 'attendance-module', label: 'Attendance module', group: 'capabilities', owner: 'Company administrator', ownerPermission: 'core.module.configure',
    applicable: attendance, blockingReason: attendance && business && (harborline || moduleIsActive(db, actor, 'MOD-031', business.id)) ? '' : attendance ? 'MOD-031 is not active.' : '',
    evidence: attendance ? 'Attendance is selected' : 'Attendance is not selected',
    sourceRecord: source('businesses', business), route: business ? `/businesses/${business.id}/builder` : '/solution',
  })
  add({
    id: 'attendance-policy', label: 'Attendance policy', group: 'operating', owner: 'Company administrator', ownerPermission: 'core.tenant.configure',
    applicable: attendance, blockingReason: attendance && !attendancePolicy && !harborline ? 'Save an attendance policy.' : '',
    evidence: attendancePolicy ? String(attendancePolicy.ref) : harborline ? 'Harborline attendance policy' : 'No attendance policy',
    sourceRecord: source('attendancePolicies', attendancePolicy), route: '/attendance/policies',
  })
  add({
    id: 'attendance-employee', label: 'Minimum employee', group: 'operating', owner: 'Company administrator', ownerPermission: 'core.user.create',
    applicable: attendance, blockingReason: attendance && employees.length === 0 && !harborline ? 'Save at least one active employee.' : '',
    evidence: attendance ? `${employees.length} active employees` : 'Attendance is not selected',
    sourceRecord: source('employees', employees[0]), route: '/attendance/employees',
  })

  add({
    id: 'property', label: 'Active property', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'property.configure',
    applicable: hotel, blockingReason: hotel && property?.status !== 'ACTIVE' ? 'Activate the property.' : '',
    evidence: property ? `${property.ref} ${property.status}` : 'No property',
    sourceRecord: source('properties', property), route: '/hotel/properties',
  })
  add({
    id: 'rooms-module', label: 'Rooms module', group: 'capabilities', owner: 'Company administrator', ownerPermission: 'core.module.configure',
    applicable: hotel, blockingReason: hotel && business && !moduleIsActive(db, actor, 'MOD-002', business.id) ? 'MOD-002 is required and not active.' : '',
    evidence: hotel ? (business && moduleIsActive(db, actor, 'MOD-002', business.id) ? 'MOD-002 active' : 'MOD-002 inactive') : 'Hotel rooms are not selected',
    sourceRecord: source('businesses', business), route: '/solution',
  })
  add({
    id: 'room-type', label: 'Active room type', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'rooms.configure',
    applicable: hotel, blockingReason: hotel && types.length === 0 ? 'Save an active room type.' : '',
    evidence: types.map((row) => String(row.ref)).join(', ') || 'No active room type',
    sourceRecord: source('roomTypes', types[0]), route: '/hotel/room-types',
  })
  add({
    id: 'capacity', label: 'Capacity on each active type', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'rooms.configure',
    applicable: hotel,
    blockingReason: hotel && (types.length === 0 || missingCapacity) ? `${missingCapacity ? String(missingCapacity.ref) : 'A room type'} has no capacity.` : '',
    evidence: missingCapacity ? `${String(missingCapacity.ref)} capacity missing` : types.map((type) => {
      const capacity = db.collections.occupancyCapacities.find((row) => row.roomTypeId === type.id && !row.roomId)
      return `${String(type.ref)} ${String(capacity?.maxAdults ?? '')}/${String(capacity?.maxOccupancy ?? '')} v${String(capacity?.version ?? '')}`
    }).join(', ') || 'No room type',
    sourceRecord: source('roomTypes', missingCapacity ?? types[0]),
    route: missingCapacity ? `/hotel/room-types/${missingCapacity.id}/capacity?return=${encodeURIComponent('/hotel/readiness')}&filter=failed&focus=capacity` : '/hotel/room-types',
  })
  add({
    id: 'physical-room', label: 'Active physical room', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'rooms.configure',
    applicable: hotel, blockingReason: hotel && rooms.length === 0 ? 'Save an active physical room.' : '',
    evidence: `${rooms.length} active rooms`,
    sourceRecord: source('rooms', rooms[0]), route: '/hotel/rooms',
  })
  add({
    id: 'business-date', label: 'Business date', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'property.configure',
    applicable: hotel, blockingReason: hotel && !businessDate ? 'The property has no business date.' : '',
    evidence: businessDate || 'No business date',
    sourceRecord: source('properties', property), route: '/hotel/business-date',
  })
  add({
    id: 'rate-plan', label: 'Active rate plan', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'rates.configure',
    applicable: reservations, blockingReason: reservations && !ratePlan ? 'Activate a rate plan.' : '',
    evidence: ratePlan ? String(ratePlan.ref) : 'No active rate plan',
    sourceRecord: source('ratePlans', ratePlan), route: '/hotel/rate-plans',
  })
  add({
    id: 'availability', label: 'Reviewable availability', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'rooms.configure',
    applicable: reservations, blockingReason: reservations && !sellLimit ? 'Save a sell limit for the business date so availability can be reviewed.' : '',
    evidence: sellLimit ? `${String(sellLimit.ref)} limit ${String(sellLimit.limit)}` : 'Availability is Unknown without a sell limit',
    sourceRecord: source('sellLimits', sellLimit), route: '/hotel/availability',
  })
  add({
    id: 'reservation-policy', label: 'Reservation policy', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'reservations.policy.configure',
    applicable: reservations, blockingReason: reservations && !db.collections.reservationPolicies.some((row) => row.businessId === business?.id) ? 'Save the reservation policy.' : '',
    evidence: db.collections.reservationPolicies.some((row) => row.businessId === business?.id) ? 'Reservation policy saved' : 'No reservation policy',
    sourceRecord: source('reservationPolicies', db.collections.reservationPolicies.find((row) => row.businessId === business?.id)), route: '/hotel/reservation-policies',
  })
  add({
    id: 'group-policy', label: 'Group policy', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'reservations.policy.configure',
    applicable: reservations, blockingReason: reservations && !db.collections.groupPolicies.some((row) => row.businessId === business?.id) ? 'Save the group inventory policy.' : '',
    evidence: db.collections.groupPolicies.some((row) => row.businessId === business?.id) ? 'Group policy saved' : 'No group policy',
    sourceRecord: source('groupPolicies', db.collections.groupPolicies.find((row) => row.businessId === business?.id)), route: '/hotel/group-policy',
  })
  add({
    id: 'reservation-role', label: 'Reservation role', group: 'capabilities', owner: 'Company administrator', ownerPermission: 'core.role.manage',
    applicable: reservations, blockingReason: reservations && !reservationRole ? 'Save a role that includes reservations.manage.' : '',
    evidence: reservationRole ? String(reservationRole.title) : 'No reservation role',
    sourceRecord: source('roles', reservationRole), route: '/m/roles',
  })
  add({
    id: 'housekeeping', label: 'Housekeeping codes and schedule', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'housekeeping.configure',
    applicable: housekeeping,
    blockingReason: housekeeping && !(db.collections.housekeepingStatuses.some((row) => row.businessId === business?.id && row.status === 'ACTIVE') && db.collections.cleaningSchedules.some((row) => row.businessId === business?.id && row.trigger === 'Departure' && row.status === 'ACTIVE')) ? 'Save housekeeping codes and a departure schedule.' : '',
    evidence: housekeeping ? 'Codes and departure schedule' : 'Housekeeping is not selected',
    sourceRecord: source('housekeepingStatuses', db.collections.housekeepingStatuses.find((row) => row.businessId === business?.id)), route: '/hk/configuration',
  })
  add({
    id: 'personnel', label: 'Eligible housekeeping personnel', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'housekeeping.configure',
    applicable: housekeeping, blockingReason: housekeeping && !db.collections.housekeepingEligibility.some((row) => row.businessId === business?.id && row.eligible === true && row.status === 'ACTIVE') ? 'Mark at least one person eligible.' : '',
    evidence: `${db.collections.housekeepingEligibility.filter((row) => row.businessId === business?.id && row.eligible === true).length} eligible`,
    sourceRecord: source('housekeepingEligibility', db.collections.housekeepingEligibility.find((row) => row.businessId === business?.id && row.eligible === true)), route: '/hk/personnel',
  })
  add({
    id: 'checklist', label: 'Inspection checklist', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'housekeeping.configure',
    applicable: housekeeping && inspectionRequired, blockingReason: housekeeping && inspectionRequired && !db.collections.checklistTemplates.some((row) => row.businessId === business?.id && row.status === 'ACTIVE' && row.roomTypeId) ? 'Save a checklist for inspection.' : '',
    evidence: inspectionRequired ? 'Inspection is required' : 'Inspection is not required',
    sourceRecord: source('checklistTemplates', db.collections.checklistTemplates.find((row) => row.businessId === business?.id)), route: '/hk/checklists',
  })
  add({
    id: 'charge-type', label: 'Active charge type', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'folio.configure',
    applicable: folio, blockingReason: folio && !db.collections.chargeTypes.some((row) => row.businessId === business?.id && row.status === 'ACTIVE') ? 'Save an active charge type.' : '',
    evidence: folio ? 'Folio is selected' : 'Folio is not selected',
    sourceRecord: source('chargeTypes', db.collections.chargeTypes.find((row) => row.businessId === business?.id && row.status === 'ACTIVE')), route: '/folio/charge-types',
  })
  add({
    id: 'exceptions', label: 'Configuration exceptions', group: 'operating', owner: 'Hotel configuration administrator', ownerPermission: 'core.tenant.configure',
    applicable: hotel, blockingReason: hotel && exceptions.length ? `${exceptions.length} configuration exception${exceptions.length === 1 ? '' : 's'} remain open.` : '',
    evidence: exceptions.length ? exceptions.map((row) => String(row.ref)).join(', ') : 'No open exceptions',
    sourceRecord: source('configurationExceptions', exceptions[0]), route: '/hotel/exceptions',
  })

  const applicable = rows.filter((row) => row.applicable)
  const passed = applicable.filter((row) => row.result === 'pass').length
  const failed = applicable.filter((row) => row.result === 'fail').length
  const notApplicable = rows.filter((row) => !row.applicable).length
  const fingerprint = readinessFingerprint(rows)
  const stored = workspace?.readinessFingerprint ? String(workspace.readinessFingerprint) : ''
  const state = workspaceLabel(workspace?.state ?? business?.workspaceState)
  const ready = failed === 0 && applicable.length > 0
  const history = Array.isArray(workspace?.readinessHistory) ? workspace.readinessHistory as Array<{ at: string; action: string; detail: string }> : []
  const postActivationIssue = state === 'Active' && !ready
    ? applicable.filter((row) => row.result === 'fail').map((row) => row.label).join(', ')
    : null
  return {
    businessId: business?.id ?? null,
    businessTitle: String(business?.title ?? 'No business'),
    workspaceState: state,
    checks: rows,
    passed,
    failed,
    notApplicable,
    applicable: applicable.length,
    ready,
    fingerprint,
    evaluatedAt,
    stale: Boolean(stored && stored !== fingerprint),
    postActivationIssue,
    proposal: postActivationIssue
      ? 'Labeled proposal: keep the workspace Active, show the failing check, and leave unrelated modules active. This post-activation rule is not an approved specification decision.'
      : null,
    history,
    selectedModules: selected,
    activeModules: active,
  }
}

function audit(db: DemoDb, actor: Actor, action: string, record: DemoRecord, comment: string): void {
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: actor.companyId,
    businessId: record.businessId ?? null,
    siteId: record.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${db.collections.auditEvents.length + 1}`,
    title: `${action} · ${record.ref}`,
    actorName: actor.name,
    action,
    module: 'readiness',
    targetCollection: 'workspaces',
    targetId: record.id,
    occurredAt: nowIso(),
    comment,
  })
}

function pushHistory(workspace: DemoRecord, action: string, detail: string): void {
  const history = Array.isArray(workspace.readinessHistory) ? [...workspace.readinessHistory] : []
  history.unshift({ at: nowIso(), action, detail })
  workspace.readinessHistory = history
}

export function markWorkspaceReady(actor: Actor, businessId?: string): ApiResult<ReadinessEvaluation> {
  if (!actorHas(actor, 'core.tenant.configure') && !actorHas(actor, 'property.configure')) return fail(403, 'Marking ready needs setup authority.')
  const evaluation = evaluateReadiness(actor, businessId)
  if (!evaluation.ready) return fail(422, 'Readiness checks have not passed.')
  if (!evaluation.businessId) return fail(409, 'Select a business.')
  const db = loadDb()
  const workspace = db.collections.workspaces.find((row) => row.businessId === evaluation.businessId)
  const business = db.collections.businesses.find((row) => row.id === evaluation.businessId)
  if (!workspace || !business) return fail(404, 'Workspace not found.')
  if (workspace.state === 'ACTIVE') return fail(409, 'This workspace is already Active. Readiness history stays on the workspace.')
  workspace.state = 'READY'
  workspace.status = 'READY'
  workspace.readinessFingerprint = evaluation.fingerprint
  workspace.readinessMarkedAt = nowIso()
  workspace.version = Number(workspace.version) + 1
  workspace.updatedAt = nowIso()
  business.workspaceState = 'READY'
  business.readiness = 'READY'
  pushHistory(workspace, 'readiness.mark', `Marked ready for ${evaluation.businessTitle}. Modules ${evaluation.activeModules.join(', ') || 'none'}. No reservation was created.`)
  const property = db.collections.properties.find((row) => row.businessId === evaluation.businessId)
  if (property) {
    property.hotelReady = true
    property.hotelReadyAt = nowIso()
  }
  audit(db, actor, 'readiness.mark', workspace, `Marked ready. Fingerprint recorded. No reservation was created.`)
  saveDb(db)
  return { ok: true, data: evaluateReadiness(actor, evaluation.businessId) }
}

export function activateReadyWorkspace(actor: Actor, businessId?: string, expectedFingerprint?: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.module.configure') && !actorHas(actor, 'core.tenant.configure')) return fail(403, 'Workspace activation needs setup authority.')
  const evaluation = evaluateReadiness(actor, businessId)
  if (!evaluation.businessId) return fail(409, 'Select a business.')
  const db = loadDb()
  const workspace = db.collections.workspaces.find((row) => row.businessId === evaluation.businessId)
  const business = db.collections.businesses.find((row) => row.id === evaluation.businessId)
  if (!workspace || !business) return fail(404, 'Workspace not found.')
  if (workspace.state === 'ACTIVE') return fail(409, 'This workspace is already Active.')
  if (workspace.state !== 'READY') return fail(409, 'Mark the workspace ready before activation.')
  const current = evaluateReadiness(actor, evaluation.businessId)
  if (!current.ready) return fail(422, 'Readiness checks no longer pass. Activation was refused.')
  if (expectedFingerprint && expectedFingerprint !== current.fingerprint) return fail(409, 'Readiness changed since it was marked. Recheck and mark ready again.')
  if (String(workspace.readinessFingerprint ?? '') !== current.fingerprint) return fail(409, 'Readiness is stale. Recheck and mark ready again.')
  workspace.state = 'ACTIVE'
  workspace.status = 'ACTIVE'
  workspace.activatedAt = nowIso()
  workspace.version = Number(workspace.version) + 1
  workspace.updatedAt = nowIso()
  business.workspaceState = 'ACTIVE'
  business.readiness = 'READY'
  pushHistory(workspace, 'workspace.activate', `Activated ${current.businessTitle}. No reservation was created.`)
  audit(db, actor, 'workspace.activate', workspace, `Workspace activated for ${current.businessTitle}. No reservation was created.`)
  saveDb(db)
  return { ok: true, data: workspace }
}

export function managementSummary(actor: Actor, businessId?: string) {
  const evaluation = evaluateReadiness(actor, businessId)
  const db = loadDb()
  const invitations = db.collections.invitations.filter((row) => row.businessId === evaluation.businessId)
  const users = db.collections.users.filter((row) => row.businessId === evaluation.businessId)
  const access = users.find((row) => row.grantEffective === true && row.status === 'ACTIVE' && row.workspaceAccessedAt)
  return {
    evaluation,
    invitations: invitations.length,
    invitationIds: invitations.map((row) => row.id),
    grants: users.filter((row) => row.grantEffective === true).length,
    firstAccessUserId: access?.id ?? null,
    firstAccessName: access ? String(access.title) : null,
  }
}
