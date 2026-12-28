import type { DemoDb, DemoRecord } from '../types/domain'

const LOOKUPS: Array<{ field: string; collection: keyof DemoDb['collections'] }> = [
  { field: 'siteId', collection: 'sites' },
  { field: 'primarySiteId', collection: 'sites' },
  { field: 'departmentId', collection: 'departments' },
  { field: 'teamId', collection: 'teams' },
  { field: 'employeeId', collection: 'employees' },
  { field: 'managerEmployeeId', collection: 'employees' },
  { field: 'assigneeEmployeeId', collection: 'employees' },
  { field: 'requesterEmployeeId', collection: 'employees' },
  { field: 'organizerEmployeeId', collection: 'employees' },
  { field: 'ownerEmployeeId', collection: 'employees' },
  { field: 'locationId', collection: 'locations' },
  { field: 'parentId', collection: 'locations' },
  { field: 'assetId', collection: 'assets' },
  { field: 'roomId', collection: 'rooms' },
  { field: 'foundByEmployeeId', collection: 'employees' },
  { field: 'slaPolicyId', collection: 'slaPolicies' },
  { field: 'planId', collection: 'plans' },
  { field: 'tenantId', collection: 'tenants' },
  { field: 'integrationId', collection: 'integrations' },
  { field: 'requestId', collection: 'serviceRequests' },
  { field: 'approverRoleId', collection: 'roles' },
  { field: 'shiftId', collection: 'shifts' },
  { field: 'rosterId', collection: 'rosters' },
  { field: 'attendanceRecordId', collection: 'attendanceRecords' },
  { field: 'eventId', collection: 'attendanceEvents' },
  { field: 'policyId', collection: 'attendancePolicies' },
  { field: 'leaderEmployeeId', collection: 'employees' },
  { field: 'headEmployeeId', collection: 'employees' },
  { field: 'userId', collection: 'users' },
  { field: 'recipientUserId', collection: 'users' },
  { field: 'recipientEmployeeId', collection: 'employees' },
  { field: 'approverUserId', collection: 'users' },
  { field: 'createdBy', collection: 'users' },
  { field: 'targetSiteId', collection: 'sites' },
  { field: 'targetDepartmentId', collection: 'departments' },
  { field: 'targetRoleId', collection: 'roles' },
  { field: 'checklistTemplateId', collection: 'checklistTemplates' },
]

export function labelFor(db: DemoDb, collection: keyof DemoDb['collections'], id: unknown): string {
  if (id == null || id === '') return '—'
  const row = db.collections[collection]?.find((item) => item.id === id)
  if (!row) return String(id)
  return `${row.ref} · ${row.title}`
}

export function displayValue(db: DemoDb, _record: DemoRecord, field: string, value: unknown): string {
  if (value == null || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)) {
    return new Date(value).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }
  const lookup = LOOKUPS.find((item) => item.field === field)
  if (lookup) return labelFor(db, lookup.collection, value)
  if (field === 'roles' && Array.isArray(value)) {
    return value.map((id) => labelFor(db, 'roles', id)).join(', ')
  }
  if (field === 'assigneeEmployeeIds' || field === 'participantEmployeeIds') {
    if (!Array.isArray(value)) return String(value)
    return value.map((id) => labelFor(db, 'employees', id)).join(', ')
  }
  if (field === 'scopeIds' && Array.isArray(value)) {
    return value
      .map((id) => {
        const site = db.collections.sites.find((item) => item.id === id)
        const dept = db.collections.departments.find((item) => item.id === id)
        const team = db.collections.teams.find((item) => item.id === id)
        return site?.title || dept?.title || team?.title || String(id)
      })
      .join(', ')
  }
  if (Array.isArray(value)) return value.map((item) => (typeof item === 'object' ? JSON.stringify(item) : String(item))).join(', ')
  if (typeof value === 'object') return JSON.stringify(value)
  if ((field.endsWith('Id') || field === 'createdBy') && typeof value === 'string') {
    for (const rows of Object.values(db.collections)) {
      const row = rows.find((item) => item.id === value)
      if (row?.title) return `${row.ref} · ${row.title}`
    }
  }
  return String(value)
}

export function siteName(db: DemoDb, siteId: unknown): string {
  if (!siteId) return 'Company-wide'
  return db.collections.sites.find((item) => item.id === siteId)?.title ?? String(siteId)
}
