import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'
import { LEGACY_BUSINESS_ID } from '../data/seed'

const TENANT_WIDE = new Set<CollectionName>([
  'tenants', 'plans', 'subscriptions', 'catalogModules', 'platformUsers', 'healthServices', 'featureFlags',
  'companies', 'entitlements', 'invitations', 'tenantAdmins', 'businesses', 'memberships', 'legalEntities',
])

function stamp(): string {
  return '2026-12-01T04:00:00.000Z'
}

function legacyBusiness(companyId: string, tenantId: string | null): DemoRecord {
  const at = stamp()
  return {
    id: LEGACY_BUSINESS_ID,
    companyId,
    tenantId,
    businessId: LEGACY_BUSINESS_ID,
    siteId: null,
    createdAt: at,
    updatedAt: at,
    createdBy: 'migration',
    version: 1,
    status: 'ACTIVE',
    ref: 'BUS-LEGACY',
    title: 'Harborline Hospitality',
    name: 'Harborline Hospitality',
    businessType: 'Hotel',
    localCode: 'HTL',
    workspaceState: 'ACTIVE',
    legacyDemo: true,
  }
}

function legacyWorkspace(companyId: string, tenantId: string | null): DemoRecord {
  const at = stamp()
  return {
    id: 'ws-harborline-legacy',
    companyId,
    tenantId,
    businessId: LEGACY_BUSINESS_ID,
    siteId: null,
    createdAt: at,
    updatedAt: at,
    createdBy: 'migration',
    version: 1,
    status: 'ACTIVE',
    ref: 'WS-LEGACY',
    title: 'Harborline workspace',
    state: 'ACTIVE',
  }
}

export function migrateBusinessOwnership(db: DemoDb): DemoDb {
  if (!db.collections.businesses) db.collections.businesses = []
  if (!db.collections.memberships) db.collections.memberships = []
  if (!db.collections.workspaces) db.collections.workspaces = []
  if (!db.collections.legalEntities) db.collections.legalEntities = []
  const diagnostics: string[] = []
  const harborline = db.collections.companies.find((row) => row.id === 'co-harborline')
  const tenant = db.collections.tenants.find((row) => row.companyId === 'co-harborline' || row.id === 'ten-harbor')
  if (harborline && !db.collections.businesses.some((row) => row.id === LEGACY_BUSINESS_ID)) {
    db.collections.businesses.push(legacyBusiness('co-harborline', tenant ? tenant.id : 'ten-harbor'))
  }
  if (harborline && !db.collections.workspaces.some((row) => row.id === 'ws-harborline-legacy')) {
    db.collections.workspaces.push(legacyWorkspace('co-harborline', tenant ? tenant.id : 'ten-harbor'))
  }
  if (harborline && db.collections.legalEntities.length === 0) {
    const at = stamp()
    db.collections.legalEntities.push({
      id: 'le-harborline',
      companyId: 'co-harborline',
      tenantId: tenant ? tenant.id : 'ten-harbor',
      siteId: null,
      createdAt: at,
      updatedAt: at,
      createdBy: 'migration',
      version: 1,
      status: 'ACTIVE',
      ref: 'LE-HL',
      title: String(harborline.legalName ?? harborline.title),
      name: String(harborline.legalName ?? harborline.title),
    })
  }

  const knownCompanies = new Set(db.collections.companies.map((row) => row.id))
  for (const name of Object.keys(db.collections) as CollectionName[]) {
    if (TENANT_WIDE.has(name)) continue
    for (const row of db.collections[name] ?? []) {
      if (row.businessId) continue
      if (row.companyId === 'co-harborline' && harborline) {
        row.businessId = LEGACY_BUSINESS_ID
        continue
      }
      if (!row.companyId) continue
      if (!knownCompanies.has(String(row.companyId))) {
        diagnostics.push(`${name} ${row.ref} has no known company and stays unavailable.`)
        row.unavailable = true
        continue
      }
      diagnostics.push(`${name} ${row.ref} is not mapped to a business and stays unavailable.`)
      row.unavailable = true
    }
  }
  const previous = db.migrationDiagnostics ?? []
  db.migrationDiagnostics = [...new Set([...previous, ...diagnostics])]
  db.migrationVersion = 1
  return db
}
