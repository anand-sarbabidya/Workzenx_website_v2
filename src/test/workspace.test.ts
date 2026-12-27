import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { loadDb, resetDb, saveDb } from '../store/db'
import { createBusiness, saveCompanyProfile } from '../store/organization'
import { selectBusiness } from '../store/context'
import {
  applyTemplate,
  currentDraft,
  draftSelection,
  previewDraft,
  relationshipsFor,
  removeSystem,
  retireTemplate,
  saveDraft,
  saveTemplateDraft,
  startBlank,
} from '../store/workspace'
import { resolveCatalogId } from '../data/solutionCatalog'
import type { Actor } from '../types/domain'

function publish(refs: string[]) {
  const db = loadDb()
  db.collections.catalogModules.forEach((row) => {
    if (refs.includes(String(row.ref))) row.status = 'PUBLISHED'
  })
  saveDb(db)
}

function admin(companyId: string, userId: string): Actor {
  return {
    ...getActor('company_admin'),
    id: 'first_admin',
    name: 'Nadia Islam',
    userId,
    companyId,
    permissions: ['core.tenant.configure', 'core.user.create', 'core.role.manage'],
  }
}

function tenant(name: string, adminId: string, refs: string[]) {
  resetDb('clean')
  publish(refs)
  const db = loadDb()
  db.collections.tenants.push({
    id: `ten-${adminId}`,
    companyId: `co-${adminId}`,
    ref: `TEN-${adminId}`,
    title: name,
    status: 'ACTIVE',
    createdAt: '2026-12-27T04:00:00.000Z',
    updatedAt: '2026-12-27T04:00:00.000Z',
    createdBy: 'test',
    version: 1,
  })
  db.collections.tenantAdmins.push({
    id: adminId,
    tenantId: `ten-${adminId}`,
    companyId: `co-${adminId}`,
    ref: adminId,
    title: 'Nadia Islam',
    status: 'ACTIVE',
    createdAt: '2026-12-27T04:00:00.000Z',
    updatedAt: '2026-12-27T04:00:00.000Z',
    createdBy: 'test',
    version: 1,
  })
  db.collections.entitlements.push({
    id: `ent-${adminId}`,
    tenantId: `ten-${adminId}`,
    companyId: null,
    ref: `ENT-${adminId}`,
    title: name,
    status: 'RECORDED',
    moduleRefs: refs,
    businessModulesActive: [],
    createdAt: '2026-12-27T04:00:00.000Z',
    updatedAt: '2026-12-27T04:00:00.000Z',
    createdBy: 'test',
    version: 1,
  })
  saveDb(db)
  const actor = admin(`co-${adminId}`, adminId)
  const saved = saveCompanyProfile(actor, { displayName: name, timezone: 'Asia/Dhaka', organizationStructureEnabled: true })
  if (!saved.ok) throw new Error(saved.error.message)
  return { ...actor, companyId: String(saved.data.id) }
}

const HOTEL = ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
const ATTENDANCE = ['MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']

describe('workspace templates and drafts', () => {
  beforeEach(() => {
    localStorage.clear()
    resetDb('clean')
  })

  it('saves different Harbor and River drafts and resumes the selected ids', () => {
    const actor = tenant('Harbor Hotels', 'adm-harbor', HOTEL)
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    const river = createBusiness(actor, { name: 'River Hotel', businessType: 'Hotel' })
    if (!harbor.ok || !river.ok) throw new Error('business create failed')
    selectBusiness(actor, harbor.data.id)
    const applied = applyTemplate(actor, 'tpl-hotel-v1', harbor.data.id)
    expect(applied.ok).toBe(true)
    selectBusiness(actor, river.data.id)
    const blank = startBlank(actor, river.data.id)
    expect(blank.ok).toBe(true)
    const riverSave = saveDraft(actor, { systemIds: [], moduleIds: ['MOD-049'], submoduleIds: [], relationships: {} }, Number(blank.ok ? blank.data.version : 0), river.data.id)
    expect(riverSave.ok).toBe(true)
    const reloaded = loadDb()
    expect(reloaded.collections.workspaceDrafts.find((row) => row.businessId === harbor.data.id)?.moduleIds).toContain('MOD-001')
    expect(reloaded.collections.workspaceDrafts.find((row) => row.businessId === river.data.id)?.moduleIds).toEqual(['MOD-049'])
    expect(reloaded.collections.businesses.find((row) => row.id === harbor.data.id)?.activatedModules).toEqual([])
  })

  it('keeps preview read-only and does not activate modules', () => {
    const actor = tenant('Harbor Hotels', 'adm-harbor', HOTEL)
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    if (!harbor.ok) throw new Error(harbor.error.message)
    const before = JSON.stringify(loadDb().collections.moduleConfigs)
    const roles = JSON.stringify(loadDb().collections.roles)
    const preview = previewDraft(actor, { systemIds: ['SYS-HOTEL'], moduleIds: ['MOD-001', 'MOD-049', 'MOD-050'], submoduleIds: [], relationships: {} })
    expect(preview.unchanged).toBe(true)
    expect(JSON.stringify(loadDb().collections.moduleConfigs)).toBe(before)
    expect(JSON.stringify(loadDb().collections.roles)).toBe(roles)
  })

  it('builds an attendance-only preview without hotel, payroll, or shifts', () => {
    const actor = tenant('Northline', 'adm-att', ATTENDANCE)
    const business = createBusiness(actor, { name: 'Northline Attendance', businessType: 'Attendance only' })
    if (!business.ok) throw new Error(business.error.message)
    const blank = startBlank(actor, business.data.id)
    if (!blank.ok) throw new Error(blank.error.message)
    const selection = {
      systemIds: ['SYS-ATT'],
      moduleIds: ['MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'],
      submoduleIds: ['SUB-0046'],
      relationships: {},
    }
    const saved = saveDraft(actor, selection, Number(blank.data.version), business.data.id)
    expect(saved.ok).toBe(true)
    const preview = previewDraft(actor, selection)
    expect(preview.nav).toContain('Attendance')
    expect(preview.hotel).toBe(false)
    expect(preview.payroll).toBe(false)
    expect(preview.shifts).toBe(false)
    expect(loadDb().collections.entitlements.find((row) => row.tenantId === 'ten-adm-att')?.moduleRefs).toEqual(ATTENDANCE)
  })

  it('keeps a shared module when one parent system is removed', () => {
    const selection = {
      systemIds: ['SYS-HOTEL', 'SYS-ATT'],
      moduleIds: ['MOD-001', 'MOD-031', 'MOD-050'],
      submoduleIds: [],
      relationships: { 'MOD-050': ['SYS-HOTEL', 'SYS-ATT'] },
    }
    const next = removeSystem(selection, 'SYS-HOTEL')
    expect(next.selection.moduleIds).toContain('MOD-050')
    expect(next.selection.systemIds).toEqual(['SYS-ATT'])
  })

  it('refuses a retired template and leaves a saved draft unchanged when the template changes', () => {
    const actor = tenant('Harbor Hotels', 'adm-harbor', HOTEL)
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    if (!harbor.ok) throw new Error(harbor.error.message)
    const applied = applyTemplate(actor, 'tpl-hotel-v1', harbor.data.id)
    if (!applied.ok) throw new Error(applied.error.message)
    const snapshot = JSON.stringify(applied.data.moduleIds)
    const db = loadDb()
    const template = db.collections.workspaceTemplates.find((row) => row.id === 'tpl-hotel-v1')
    if (template) template.moduleIds = ['MOD-001']
    saveDb(db)
    expect(JSON.stringify(currentDraft(actor, harbor.data.id)?.moduleIds)).toBe(snapshot)
    const platform = getActor('system_super_admin')
    expect(retireTemplate(platform, 'tpl-hotel-v1').ok).toBe(true)
    const river = createBusiness(actor, { name: 'River Hotel', businessType: 'Hotel' })
    if (!river.ok) throw new Error(river.error.message)
    expect(applyTemplate(actor, 'tpl-hotel-v1', river.data.id).ok).toBe(false)
  })

  it('records two relationships for one shared module and keeps it after one parent is removed', () => {
    const selection = {
      systemIds: ['SYS-HOTEL', 'SYS-ATT'],
      moduleIds: ['MOD-001', 'MOD-031', 'MOD-050'],
      submoduleIds: [],
      relationships: {},
    }
    expect(relationshipsFor(selection.systemIds, selection.moduleIds)['MOD-050']).toEqual(['SYS-HOTEL', 'SYS-ATT'])
    const next = removeSystem(selection, 'SYS-HOTEL')
    expect(next.selection.moduleIds.filter((id) => id === 'MOD-050')).toHaveLength(1)
    expect(relationshipsFor(next.selection.systemIds, next.selection.moduleIds)['MOD-050']).toEqual(['SYS-ATT'])
  })

  it('refuses a stale save and leaves unresolved legacy keys unresolved', () => {
    const actor = tenant('Harbor Hotels', 'adm-harbor', HOTEL)
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    if (!harbor.ok) throw new Error(harbor.error.message)
    const blank = startBlank(actor, harbor.data.id)
    if (!blank.ok) throw new Error(blank.error.message)
    const first = saveDraft(actor, { systemIds: [], moduleIds: ['MOD-049'], submoduleIds: [], relationships: {} }, Number(blank.data.version), harbor.data.id)
    expect(first.ok).toBe(true)
    const stale = saveDraft(actor, { systemIds: [], moduleIds: ['MOD-050'], submoduleIds: [], relationships: {} }, Number(blank.data.version), harbor.data.id)
    expect(stale.ok).toBe(false)
    if (!stale.ok) expect(stale.error.status).toBe(409)
    expect(resolveCatalogId('mod-tasks')).toEqual({ id: 'MOD-TASK', unresolved: true })
    expect(resolveCatalogId('attendance')).toEqual({ id: 'MOD-031', unresolved: false })
    expect(resolveCatalogId('tasks')).toEqual({ id: 'MOD-TASK', unresolved: true })
    expect(saveTemplateDraft(actor, { name: 'Nope', description: '', industry: 'Hotel', systemIds: [], moduleIds: [], submoduleIds: [] }).ok).toBe(false)
  })

  it('does not grant permissions from a draft', () => {
    const actor = tenant('Harbor Hotels', 'adm-harbor', HOTEL)
    const before = loadDb().collections.roles.map((row) => row.id)
    const harbor = createBusiness(actor, { name: 'Harbor Hotels', businessType: 'Hotel' })
    if (!harbor.ok) throw new Error(harbor.error.message)
    applyTemplate(actor, 'tpl-hotel-v1', harbor.data.id)
    expect(loadDb().collections.roles.map((row) => row.id)).toEqual(before)
    expect(draftSelection(currentDraft(actor, harbor.data.id)).moduleIds.length).toBeGreaterThan(0)
  })
})
