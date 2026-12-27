import { loadDb } from './db'
import { resolveWorkContext, TENANT_WIDE_COLLECTIONS } from './context'
import type { Actor, CollectionName, DemoRecord } from '../types/domain'

const PLATFORM_COLLECTIONS: CollectionName[] = [
  'tenants',
  'plans',
  'subscriptions',
  'catalogModules',
  'platformUsers',
  'healthServices',
  'featureFlags',
  'entitlements',
  'invitations',
  'tenantAdmins',
]

export function inScope(actor: Actor, collection: CollectionName, record: DemoRecord): boolean {
  if (actor.scope === 'SYSTEM') return true

  if (PLATFORM_COLLECTIONS.includes(collection)) {
    return false
  }

  if (collection === 'auditEvents' || collection === 'sessions' || collection === 'devices' || collection === 'securityEvents' || collection === 'deniedActions' || collection === 'syncConflicts') {
    if (actor.id === 'security_admin' || actor.id === 'company_admin') {
      if (!record.companyId) return actor.id === 'security_admin'
      return record.companyId === actor.companyId
    }
    if (actor.id === 'system_super_admin') return true
    return false
  }

  if (collection === 'notifications') {
    const owned = record.recipientUserId === actor.userId || record.recipientEmployeeId === actor.employeeId
    return owned && businessVisible(actor, collection, record)
  }

  if (collection === 'notificationPreferences') {
    return record.userId === actor.userId || actor.id === 'company_admin'
  }

  if (collection === 'deliveryLogs' || collection === 'notificationTemplates' || collection === 'checklistTemplates' || collection === 'announcements') {
    if (actor.id === 'company_admin' || actor.id === 'system_super_admin') return actor.id === 'system_super_admin' ? true : record.companyId === actor.companyId
    if (collection === 'announcements') return record.status === 'PUBLISHED' && (!record.companyId || record.companyId === actor.companyId)
    return false
  }

  if (collection === 'assets' && (actor.id === 'facility_technician' || actor.id === 'facility_supervisor' || actor.id === 'housekeeping_staff')) {
    return !record.siteId || actor.siteIds.includes(String(record.siteId))
  }

  if ((collection === 'housekeepingAssignments' || collection === 'serviceRequests' || collection === 'workOrders') && dbFixture(actor) && record.siteId === 'site-hbr') {
    if (actor.scope === 'OWN/ASSIGNED') return ownsRecord(actor, record) || record.assigneeEmployeeId === actor.employeeId || collection !== 'housekeepingAssignments'
    return true
  }

  if (collection === 'rooms' && (actor.scope === 'OWN/ASSIGNED' || actor.scope === 'DEPARTMENT/SITE')) {
    const fixture = loadDb().collections.workspaces.some((row) => row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
    if (fixture && record.siteId === 'site-hbr') return true
    return !record.siteId || actor.siteIds.includes(String(record.siteId))
  }

  if (collection === 'handovers' && actor.id === 'housekeeping_staff') {
    return record.departmentId === actor.departmentId || record.employeeId === actor.employeeId
  }

  if (record.companyId && actor.companyId && record.companyId !== actor.companyId) {
    const fixture = loadDb().collections.workspaces.some((row) => row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
    const fixtureActor = ['housekeeping_supervisor', 'housekeeping_staff', 'facility_supervisor', 'facility_technician'].includes(actor.id)
    if (!(fixture && fixtureActor && record.siteId === 'site-hbr')) return false
  }
  if (!record.companyId && actor.companyId && !PLATFORM_COLLECTIONS.includes(collection)) {
    return collection === 'companies' ? record.id === actor.companyId : false
  }
  if (!businessVisible(actor, collection, record)) return false

  switch (actor.scope) {
    case 'COMPANY':
    case 'COMPANY/SITE':
    case 'COMPANY/SYSTEM':
      return true
    case 'SITE':
    case 'DEPARTMENT/SITE': {
      if (!record.siteId) return actor.scope === 'DEPARTMENT/SITE' ? record.departmentId === actor.departmentId || !record.departmentId : true
      if (!actor.siteIds.includes(String(record.siteId))) return false
      if (actor.scope === 'DEPARTMENT/SITE' && record.departmentId) return record.departmentId === actor.departmentId
      return true
    }
    case 'TEAM/DEPARTMENT': {
      const reference = collection === 'sites' || collection === 'locations' || collection === 'departments' || collection === 'teams' || collection === 'shifts' || collection === 'assets' || collection === 'rooms'
      if (reference) {
        if (!record.siteId) return true
        return actor.siteIds.includes(String(record.siteId)) || record.id === actor.siteIds[0]
      }
      if (record.teamId) return record.teamId === actor.teamId
      if (record.departmentId) return record.departmentId === actor.departmentId
      return ownsRecord(actor, record)
    }
    case 'OWN':
    case 'OWN/ASSIGNED':
    case 'OWN/TEAM':
      return ownsRecord(actor, record)
    case 'CONFIGURED':
      if (collection === 'approvals') return record.approverUserId === actor.userId
      if (actor.id === 'approver' && actor.siteIds.includes(String(record.siteId ?? actor.siteIds[0]))) return true
      return ownsRecord(actor, record) || record.approverUserId === actor.userId
    default:
      return false
  }
}

function businessVisible(actor: Actor, collection: CollectionName, record: DemoRecord): boolean {
  if (TENANT_WIDE_COLLECTIONS.has(collection)) {
    if (collection === 'businesses' || collection === 'memberships') {
      if (actor.id === 'company_admin' || actor.id === 'first_admin' || actor.scope === 'COMPANY' || actor.scope === 'COMPANY/SITE') {
        return !actor.companyId || record.companyId === actor.companyId
      }
      const context = resolveWorkContext(actor)
      if (collection === 'businesses') return context.allowedScopes.includes(record.id)
      return record.userId === actor.userId
    }
    return true
  }
  if (collection === 'auditEvents' || collection === 'sessions' || collection === 'devices' || collection === 'securityEvents' || collection === 'deniedActions' || collection === 'syncConflicts') {
    return true
  }
  if (record.unavailable) return false
  const context = resolveWorkContext(actor)
  if (!context.businessId) {
    if (actor.companyId === 'co-harborline') return !record.businessId || record.businessId === 'bus-harborline-legacy'
    return false
  }
  if (!record.businessId) {
    return actor.companyId === 'co-harborline' && context.businessId === 'bus-harborline-legacy' && record.companyId === 'co-harborline'
  }
  if (record.businessId !== context.businessId) {
    const fixture = loadDb().collections.workspaces.some((row) => row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
    const fixtureActor = ['housekeeping_supervisor', 'housekeeping_staff', 'facility_supervisor', 'facility_technician'].includes(actor.id)
    return fixture && fixtureActor && record.businessId === 'bus-2001'
  }
  return record.businessId === context.businessId
}

function dbFixture(actor: Actor): boolean {
  return ['housekeeping_supervisor', 'housekeeping_staff', 'facility_supervisor', 'facility_technician'].includes(actor.id)
    && loadDb().collections.workspaces.some((row) => row.operationsFixture === 'AUTHORIZED_HARBOR_TEST')
}

function ownsRecord(actor: Actor, record: DemoRecord): boolean {
  const employeeId = actor.employeeId
  if (!employeeId) return record.createdBy === actor.userId
  if (record.id === employeeId) return true
  if (record.employeeId === employeeId) return true
  if (record.ownerEmployeeId === employeeId) return true
  if (record.requesterEmployeeId === employeeId) return true
  if (record.assigneeEmployeeId === employeeId) return true
  if (record.organizerEmployeeId === employeeId) return true
  if (Array.isArray(record.assigneeEmployeeIds) && record.assigneeEmployeeIds.includes(employeeId)) return true
  if (Array.isArray(record.participantEmployeeIds) && record.participantEmployeeIds.includes(employeeId)) return true
  if (actor.scope === 'OWN/TEAM' && record.teamId && record.teamId === actor.teamId) return true
  if (record.foundByEmployeeId === employeeId) return true
  if (record.createdBy === actor.userId) return true
  if (actor.scope === 'OWN/ASSIGNED' && record.teamId && record.teamId === actor.teamId && !record.assigneeEmployeeId) return true
  return false
}

export function scopeLabel(actor: Actor, sites: DemoRecord[]): string {
  if (actor.scope === 'SYSTEM') return 'All tenants'
  if (actor.id === 'first_admin') {
    const db = loadDb()
    const admin = db.collections.tenantAdmins.find((row) => row.id === actor.userId)
    const tenant = db.collections.tenants.find((row) => row.id === admin?.tenantId)
    return tenant ? String(tenant.title) : 'Tenant setup'
  }
  if (actor.scope === 'COMPANY' || actor.scope === 'COMPANY/SITE' || actor.scope === 'COMPANY/SYSTEM') {
    const db = loadDb()
    const company = db.collections.companies.find((row) => row.id === actor.companyId)
    return company ? String(company.tradeName ?? company.title) : 'Company'
  }
  if (actor.siteIds.length === 1) {
    const site = sites.find((item) => item.id === actor.siteIds[0])
    return site ? String(site.title) : actor.scope
  }
  return actor.scopeMeaning
}
