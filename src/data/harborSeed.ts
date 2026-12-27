import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'
import { createCleanSeed } from './seed'

const STAMP = '2026-12-27T04:00:00.000Z'
const COMPANY = 'co-harbor'
const TENANT = 'tnt-2001'
const ADMIN = 'admin-nadia'
const HARBOR = 'bus-2001'
const RIVER = 'bus-river'
const QUAY = 'bus-quay'
const SITE = 'site-hbr'

function row(partial: Partial<DemoRecord> & Pick<DemoRecord, 'id' | 'ref' | 'title' | 'status'>): DemoRecord {
  return {
    companyId: COMPANY,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: STAMP,
    updatedAt: STAMP,
    createdBy: ADMIN,
    version: 1,
    ...partial,
  }
}

export const HARBOR_DEMO_CREDENTIAL = 'harbor-demo'

export function createHarborSeed(): DemoDb {
  const seed = createCleanSeed()
  const collections = seed.collections
  collections.catalogModules = collections.catalogModules.map((module) => ({ ...module, status: 'PUBLISHED' }))
  collections.tenants = [row({
    id: TENANT,
    companyId: COMPANY,
    ref: 'TNT-2001',
    title: 'Harbor Hotels',
    status: 'ACTIVE',
    planId: 'plan-ent',
    administratorState: 'ACTIVE',
    invitationState: 'CONSUMED',
  })]
  collections.companies = [row({
    id: COMPANY,
    companyId: COMPANY,
    tenantId: TENANT,
    ref: 'CO-HBR',
    title: 'Harbor Hotels',
    name: 'Harbor Hotels',
    timezone: 'Asia/Dhaka',
    currency: 'BDT',
    organizationStructureEnabled: true,
    status: 'ACTIVE',
  })]
  collections.tenantAdmins = [row({
    id: ADMIN,
    tenantId: TENANT,
    ref: 'USR-2001',
    title: 'Nadia Islam',
    displayName: 'Nadia Islam',
    email: 'n.islam@harbor.example',
    status: 'ACTIVE',
    permissions: ['core.tenant.configure', 'core.user.create', 'core.role.manage'],
    credentialSalt: 'harbor-salt',
    credentialHash: 'ad64983a',
  })]
  collections.entitlements = [row({
    id: 'ent-2001',
    tenantId: TENANT,
    ref: 'ENT-2001',
    title: 'Harbor Hotels entitlement',
    status: 'RECORDED',
    moduleRefs: ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057'],
  })]
  collections.businesses = [
    row({ id: HARBOR, ref: 'BUS-2001', title: 'Harbor Hotels', status: 'ACTIVE', tenantId: TENANT, workspaceState: 'CONFIGURING', activatedModules: ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'] }),
    row({ id: RIVER, ref: 'BUS-RIVER', title: 'River', status: 'ACTIVE', tenantId: TENANT, workspaceState: 'SETUP', activatedModules: [] }),
    row({ id: QUAY, ref: 'BUS-QUAY', title: 'Quay', status: 'ACTIVE', tenantId: TENANT, workspaceState: 'SETUP', activatedModules: [] }),
  ]
  collections.memberships = [row({
    id: 'mem-nadia-harbor',
    businessId: HARBOR,
    userId: ADMIN,
    ref: 'MEM-2001',
    title: 'Nadia Islam',
    status: 'ACTIVE',
    role: 'first_admin',
    scope: 'COMPANY',
  })]
  collections.workspaces = [
    row({ id: 'ws-2001', businessId: HARBOR, ref: 'WS-2001', title: 'Harbor workspace', status: 'CONFIGURING', state: 'CONFIGURING' }),
    row({ id: 'ws-river', businessId: RIVER, ref: 'WS-RIVER', title: 'River workspace', status: 'SETUP', state: 'SETUP' }),
    row({ id: 'ws-quay', businessId: QUAY, ref: 'WS-QUAY', title: 'Quay workspace', status: 'SETUP', state: 'SETUP' }),
  ]
  collections.sites = [
    row({ id: SITE, businessId: HARBOR, siteId: SITE, ref: 'HBR', title: 'Harbor Court', name: 'Harbor Court', siteCode: 'HBR', timezone: 'Asia/Dhaka', currency: 'BDT', status: 'ACTIVE', isActive: true }),
    row({ id: 'site-rvr', businessId: RIVER, siteId: 'site-rvr', ref: 'RVR', title: 'River site', name: 'River site', siteCode: 'RVR', timezone: 'Asia/Dhaka', currency: 'BDT', status: 'ACTIVE', isActive: true }),
    row({ id: 'site-quay', businessId: QUAY, siteId: 'site-quay', ref: 'QUAY', title: 'Quay', name: 'Quay', siteCode: 'QUAY', timezone: 'Asia/Dhaka', currency: 'BDT', status: 'ACTIVE', isActive: true }),
  ]
  collections.workspaceDrafts = [row({
    id: 'draft-2001',
    businessId: HARBOR,
    ref: 'DRF-2001',
    title: 'Harbor hotel draft',
    status: 'DRAFT',
    systemIds: ['SYS-HOTEL'],
    moduleIds: ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'],
    submoduleIds: [],
  })]
  collections.properties = [row({
    id: 'prp-quay',
    businessId: QUAY,
    siteId: 'site-quay',
    ref: 'PRP-QUAY',
    title: 'Quay',
    status: 'ACTIVE',
    timezone: 'Asia/Dhaka',
    currency: 'BDT',
    businessDate: '2026-12-27',
    businessDateOrigin: 'Isolation fixture',
  })]
  collections.employees = [row({
    id: 'emp-290',
    businessId: QUAY,
    siteId: 'site-quay',
    propertyId: 'prp-quay',
    ref: 'EMP-290',
    employeeNo: 'EMP-290',
    title: 'Sabrina Quay',
    firstName: 'Sabrina',
    lastName: 'Quay',
    departmentName: 'Front office',
    status: 'ACTIVE',
    personKind: 'MINIMUM',
    linkedUserId: null,
  })]
  collections.workspaceTemplates = seed.collections.workspaceTemplates
  for (const name of Object.keys(collections) as CollectionName[]) {
    if (!collections[name]) collections[name] = []
  }
  return { schemaVersion: 13, scenario: 'harbor', migrationVersion: 1, migrationDiagnostics: [], collections, idempotency: {} }
}
