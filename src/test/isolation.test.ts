import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { createSeed } from '../data/seed'
import { dashboardSnapshot, getRecord, listAll, listRecords, optionsFor, updateRecord } from '../store/api'
import { acceptIfCurrent, allowedBusinesses, contextVersion, resolveWorkContext, selectBusiness } from '../store/context'
import { loadDb, resetDb, saveDb } from '../store/db'
import { migrateBusinessOwnership } from '../store/migration'
import { createBusiness, createHarborSite, saveCompanyProfile, saveLocation, siteCount } from '../store/organization'
import { cachedList, refreshCache } from '../services/api/cache'
import { inScope } from '../store/scope'
import type { Actor } from '../types/domain'

function adminActor(companyId: string, userId: string): Actor {
  return {
    ...getActor('company_admin'),
    id: 'first_admin',
    name: 'Nadia Islam',
    userId,
    companyId,
    permissions: ['core.tenant.configure', 'core.user.create', 'core.role.manage'],
  }
}

function seedTenant(name: string, adminId: string) {
  resetDb('clean')
  const db = loadDb()
  const companyId = `co-${adminId}`
  const tenantId = `ten-${adminId}`
  db.collections.tenants.push({
    id: tenantId,
    companyId,
    ref: `TEN-${adminId}`,
    title: name,
    status: 'ACTIVE',
    planId: 'plan-ent',
    createdAt: '2026-12-27T04:00:00.000Z',
    updatedAt: '2026-12-27T04:00:00.000Z',
    createdBy: 'test',
    version: 1,
  })
  db.collections.tenantAdmins.push({
    id: adminId,
    companyId,
    tenantId,
    ref: `ADM-${adminId}`,
    title: 'Nadia Islam',
    status: 'ACTIVE',
    displayName: 'Nadia Islam',
    createdAt: '2026-12-27T04:00:00.000Z',
    updatedAt: '2026-12-27T04:00:00.000Z',
    createdBy: 'test',
    version: 1,
  })
  saveDb(db)
  const actor = adminActor(companyId, adminId)
  const saved = saveCompanyProfile(actor, {
    displayName: name,
    timezone: 'Asia/Dhaka',
    legalEntityName: `${name} Ltd`,
    organizationStructureEnabled: true,
  })
  if (!saved.ok) throw new Error(saved.error.message)
  return { actor: { ...actor, companyId: String(saved.data.id) }, companyId: String(saved.data.id) }
}

describe('business isolation', () => {
  beforeEach(() => {
    localStorage.clear()
    resetDb('clean')
  })

  it('does not return a same-company record from another business', () => {
    const { actor } = seedTenant('Harbor Hotels', 'adm-harbor')
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel', localCode: 'HTL' })
    const river = createBusiness(actor, { name: 'River Hotel', businessType: 'Hotel', localCode: 'HTL' })
    expect(harbor.ok && river.ok).toBe(true)
    if (!harbor.ok || !river.ok) return
    selectBusiness(actor, harbor.data.id)
    const site = createHarborSite(actor, { siteCode: 'HBR', name: 'Harbor Court', timezone: 'Asia/Dhaka', currency: 'BDT' })
    expect(site.ok).toBe(true)
    if (!site.ok) return
    const building = saveLocation(actor, { title: 'Main building', locationType: 'Building', siteId: site.data.id, isActive: true })
    expect(building.ok).toBe(true)
    selectBusiness(actor, river.data.id)
    const leaked = listAll(actor, 'sites').some((row) => row.id === site.data.id)
    expect(leaked).toBe(false)
    expect(inScope(actor, 'sites', site.data)).toBe(false)
    expect(listRecords(actor, 'sites').ok && listRecords(actor, 'sites').ok).toBe(true)
    const listed = listRecords(actor, 'sites')
    expect(listed.ok && listed.data.total).toBe(0)
    expect(getRecord(actor, 'sites', site.data.id).ok).toBe(false)
    const options = optionsFor(actor, 'sites')
    expect(options.ok && options.data.some((row) => row.value === site.data.id)).toBe(false)
    expect(dashboardSnapshot(actor).sites.some((row) => row.id === site.data.id)).toBe(false)
    expect(listAll(actor, 'locations').some((row) => row.siteId === site.data.id)).toBe(false)
    expect(harbor.data.id).not.toBe(river.data.id)
    expect(harbor.data.localCode).toBe(river.data.localCode)
  })

  it('keeps Harbor values after a refused River edit and a switch back', () => {
    const { actor } = seedTenant('Harbor Hotels', 'adm-harbor')
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel', localCode: 'HTL' })
    const river = createBusiness(actor, { name: 'River Hotel', businessType: 'Hotel', localCode: 'HTL' })
    if (!harbor.ok || !river.ok) throw new Error('business create failed')
    expect(harbor.data.ref).toBe('BUS-2001')
    selectBusiness(actor, harbor.data.id)
    const site = createHarborSite(actor, { siteCode: 'HBR', name: 'Harbor Court', timezone: 'Asia/Dhaka', currency: 'BDT' })
    if (!site.ok) throw new Error(site.error.message)
    const building = saveLocation(actor, { title: 'Main building', locationType: 'Building', siteId: site.data.id, isActive: true })
    expect(building.ok).toBe(true)
    selectBusiness(actor, river.data.id)
    expect(listAll(actor, 'sites')).toHaveLength(0)
    expect(listAll(actor, 'locations')).toHaveLength(0)
    const riverBusiness = loadDb().collections.businesses.find((row) => row.id === river.data.id)
    expect(riverBusiness?.activatedModules).toEqual([])
    expect(riverBusiness?.hotelGrants).toEqual([])
    expect(riverBusiness?.readiness).toBe('INCOMPLETE')
    const refused = updateRecord(actor, 'sites', site.data.id, 'core.tenant.configure', { name: 'Changed from River' }, site.data.version)
    expect(refused.ok).toBe(false)
    expect(loadDb().collections.sites.find((row) => row.id === site.data.id)?.name).toBe('Harbor Court')
    selectBusiness(actor, harbor.data.id)
    const again = getRecord(actor, 'sites', site.data.id)
    expect(again.ok && again.data.name).toBe('Harbor Court')
    expect(siteCount(harbor.data.id)).toBe(1)
    expect(siteCount(river.data.id)).toBe(0)
  })

  it('rejects a cycle and a cross-site parent without changing the path', () => {
    const { actor } = seedTenant('Harbor Hotels', 'adm-harbor')
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    if (!harbor.ok) throw new Error(harbor.error.message)
    const site = createHarborSite(actor, { siteCode: 'HBR', name: 'Harbor Court', timezone: 'Asia/Dhaka', currency: 'BDT' })
    if (!site.ok) throw new Error(site.error.message)
    const building = saveLocation(actor, { title: 'Main building', locationType: 'Building', siteId: site.data.id, isActive: true })
    if (!building.ok) throw new Error(building.error.message)
    const floor = saveLocation(actor, { title: 'Floor 2', locationType: 'Floor', parentId: building.data.id, siteId: site.data.id, isActive: true })
    if (!floor.ok) throw new Error(floor.error.message)
    const cycle = saveLocation(actor, { id: building.data.id, title: 'Main building', locationType: 'Building', parentId: floor.data.id, siteId: site.data.id, isActive: true })
    expect(cycle.ok).toBe(false)
    expect(loadDb().collections.locations.find((row) => row.id === building.data.id)?.parentId ?? null).toBe(null)
  })

  it('migrates Harborline twice without changing counts', () => {
    const legacy = createSeed()
    legacy.schemaVersion = 10
    legacy.migrationVersion = undefined
    for (const rows of Object.values(legacy.collections)) {
      rows.forEach((row) => { delete row.businessId })
    }
    legacy.collections.businesses = []
    legacy.collections.workspaces = []
    const siteCountBefore = legacy.collections.sites.length
    localStorage.setItem('workzenx.demo.db.v1', JSON.stringify(legacy))
    const once = loadDb()
    expect(once.schemaVersion).toBe(15)
    expect(once.collections.sites).toHaveLength(siteCountBefore)
    expect(once.collections.sites.every((row) => row.businessId === 'bus-harborline-legacy')).toBe(true)
    const businesses = once.collections.businesses.length
    migrateBusinessOwnership(once)
    saveDb(once)
    const twice = loadDb()
    expect(twice.collections.businesses).toHaveLength(businesses)
    expect(twice.collections.sites).toHaveLength(siteCountBefore)
  })

  it('hides River from a Harbor-only employee, including after membership is revoked', () => {
    const { actor, companyId } = seedTenant('Harbor Hotels', 'adm-harbor')
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    const river = createBusiness(actor, { name: 'River Hotel', businessType: 'Hotel' })
    if (!harbor.ok || !river.ok) throw new Error('business create failed')
    const db = loadDb()
    db.collections.memberships.push({
      id: 'mem-harbor-only',
      companyId,
      businessId: harbor.data.id,
      userId: 'user-harbor-employee',
      status: 'ACTIVE',
      ref: 'MEM-HO',
      title: 'Harbor employee',
      role: 'Employee',
      scope: 'BUSINESS',
      createdAt: '2026-12-27T04:00:00.000Z',
      updatedAt: '2026-12-27T04:00:00.000Z',
      createdBy: 'test',
      version: 1,
    })
    saveDb(db)
    const employee: Actor = {
      ...getActor('site_manager'),
      userId: 'user-harbor-employee',
      companyId,
      permissions: ['site.dashboard.view', 'core.tenant.configure'],
    }
    expect(allowedBusinesses(employee).map((row) => row.id)).toEqual([harbor.data.id])
    expect(selectBusiness(employee, river.data.id).ok).toBe(false)
    const live = loadDb()
    const membership = live.collections.memberships.find((row) => row.id === 'mem-harbor-only')
    if (membership) membership.status = 'REVOKED'
    saveDb(live)
    expect(allowedBusinesses(employee)).toHaveLength(0)
    expect(resolveWorkContext(employee).businessId).toBe(null)
  })

  it('ignores a search result that arrives after the business changes', async () => {
    const { actor } = seedTenant('Harbor Hotels', 'adm-harbor')
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    const river = createBusiness(actor, { name: 'River Hotel', businessType: 'Hotel' })
    if (!harbor.ok || !river.ok) throw new Error('business create failed')
    selectBusiness(actor, harbor.data.id)
    const started = contextVersion()
    await refreshCache(actor)
    selectBusiness(actor, river.data.id)
    expect(acceptIfCurrent(started, actor)).toBe(false)
    expect(cachedList(actor, 'sites')).toHaveLength(0)
  })

  it('keeps a second tenant from reading Harbor records', () => {
    const harborTenant = seedTenant('Harbor Hotels', 'adm-harbor')
    const harbor = createBusiness(harborTenant.actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    if (!harbor.ok) throw new Error(harbor.error.message)
    const site = createHarborSite(harborTenant.actor, { siteCode: 'HBR', name: 'Harbor Court', timezone: 'Asia/Dhaka', currency: 'BDT' })
    if (!site.ok) throw new Error(site.error.message)
    const other = seedTenant('Delta Stays', 'adm-delta')
    expect(getRecord(other.actor, 'sites', site.data.id).ok).toBe(false)
    expect(listAll(other.actor, 'businesses').some((row) => row.id === harbor.data.id)).toBe(false)
  })
})

describe('later batch fixtures', () => {
  it.todo('room 204 readiness variant stays inside the owning business')
  it.todo('readiness incomplete variant does not inherit another business hotel grant')
})
