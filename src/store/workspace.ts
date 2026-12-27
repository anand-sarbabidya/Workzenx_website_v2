import { actorHas } from '../auth/actors'
import {
  catalogEntry,
  modulesForSystems,
  previewNavigation,
  requiredClosure,
  resolveCatalogId,
  SOLUTION_CATALOG,
} from '../data/solutionCatalog'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb } from './db'

export type DraftSelection = {
  systemIds: string[]
  moduleIds: string[]
  submoduleIds: string[]
  relationships: Record<string, string[]>
}

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function audit(db: DemoDb, actor: Actor, action: string, record: DemoRecord, comment: string): void {
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: record.companyId,
    businessId: record.businessId ?? null,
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
    module: 'workspace',
    targetCollection: 'workspaceDrafts',
    targetId: record.id,
    occurredAt: nowIso(),
    comment,
  })
}

function canConfigure(actor: Actor): boolean {
  return actorHas(actor, 'core.tenant.configure') || actorHas(actor, 'core.module.configure')
}

export function entitledModuleIds(actor: Actor, db: DemoDb = loadDb()): Set<string> {
  const ids = new Set<string>()
  if (actor.companyId === 'co-harborline') {
    db.collections.moduleConfigs.filter((row) => row.entitled).forEach((row) => {
      const resolved = resolveCatalogId(String(row.moduleKey ?? row.ref))
      if (!resolved.unresolved) ids.add(resolved.id)
    })
    return ids
  }
  const tenant = db.collections.tenants.find((row) => row.companyId === actor.companyId)
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === tenant?.id && row.status === 'RECORDED')
  const refs = Array.isArray(entitlement?.moduleRefs) ? entitlement.moduleRefs.map(String) : []
  refs.forEach((ref) => ids.add(ref))
  return ids
}

export function publishedModuleIds(db: DemoDb = loadDb()): Set<string> {
  return new Set(db.collections.catalogModules.filter((row) => row.status === 'PUBLISHED').map((row) => String(row.ref)))
}

function businessFor(actor: Actor, businessId?: string): DemoRecord | null {
  const db = loadDb()
  const id = businessId ?? resolveWorkContext(actor, db).businessId
  if (!id) return null
  return db.collections.businesses.find((row) => row.id === id && row.companyId === actor.companyId) ?? null
}

function workspaceFor(db: DemoDb, businessId: string): DemoRecord | undefined {
  return db.collections.workspaces.find((row) => row.businessId === businessId)
}

export function currentDraft(actor: Actor, businessId?: string): DemoRecord | null {
  const business = businessFor(actor, businessId)
  if (!business) return null
  return loadDb().collections.workspaceDrafts.find((row) => row.businessId === business.id) ?? null
}

function selectionOf(record: DemoRecord): DraftSelection {
  return {
    systemIds: Array.isArray(record.systemIds) ? record.systemIds.map(String) : [],
    moduleIds: Array.isArray(record.moduleIds) ? record.moduleIds.map(String) : [],
    submoduleIds: Array.isArray(record.submoduleIds) ? record.submoduleIds.map(String) : [],
    relationships: record.relationships && typeof record.relationships === 'object' ? record.relationships as Record<string, string[]> : {},
  }
}

export function relationshipsFor(systemIds: string[], moduleIds: string[]): Record<string, string[]> {
  const relationships: Record<string, string[]> = {}
  for (const moduleId of moduleIds) {
    const entry = catalogEntry(moduleId)
    const parents = systemIds.filter((systemId) => {
      if (entry?.systemIds.includes(systemId)) return true
      const owned = modulesForSystems([systemId])
      return owned.includes(moduleId) || owned.some((id) => catalogEntry(id)?.required.includes(moduleId))
    })
    relationships[moduleId] = parents
  }
  return relationships
}

export function sharedRemovalImpact(selection: DraftSelection, moduleId: string) {
  const parents = relationshipsFor(selection.systemIds, selection.moduleIds.includes(moduleId) ? selection.moduleIds : [...selection.moduleIds, moduleId])[moduleId] ?? []
  const dependents = selection.moduleIds.filter((id) => catalogEntry(id)?.required.includes(moduleId))
  return {
    parents,
    dependents,
    workflows: dependents.flatMap((id) => catalogEntry(id)?.nav ?? []),
    submodules: selection.submoduleIds.filter((id) => catalogEntry(id)?.parentId === moduleId),
  }
}

function catalogPublished(db: DemoDb, ref: string): boolean {
  return db.collections.catalogModules.some((row) => {
    const resolved = resolveCatalogId(String(row.ref))
    const matches = String(row.ref) === ref || resolved.id === ref
    return matches && row.status === 'PUBLISHED'
  })
}

export function validateSelection(selection: DraftSelection): string | null {
  for (const id of [...selection.systemIds, ...selection.moduleIds, ...selection.submoduleIds]) {
    if (!catalogEntry(id)) return `Unknown identifier ${id}.`
  }
  for (const submoduleId of selection.submoduleIds) {
    const parent = catalogEntry(submoduleId)?.parentId
    if (!parent || !selection.moduleIds.includes(parent)) return `${submoduleId} needs parent ${parent}.`
  }
  for (const moduleId of selection.moduleIds) {
    const missing = (catalogEntry(moduleId)?.required ?? []).filter((dep) => !selection.moduleIds.includes(dep))
    if (missing.length) return `${moduleId} is missing ${missing.join(', ')}.`
  }
  return null
}

export function dependencyReview(selection: DraftSelection, entitled: Set<string>) {
  const required = requiredClosure(selection.moduleIds.filter((id) => catalogEntry(id)?.kind === 'module' || catalogEntry(id)?.kind === 'service'))
  const missing = required.filter((id) => !selection.moduleIds.includes(id))
  const unentitled = required.filter((id) => catalogEntry(id) && !entitled.has(id) && catalogEntry(id)?.kind !== 'system')
  return {
    required,
    optional: selection.moduleIds.flatMap((id) => catalogEntry(id)?.optional ?? []).filter((id, index, all) => all.indexOf(id) === index),
    missing,
    unentitled,
    blockers: [
      ...missing.map((id) => `${id} is required and not selected.`),
      ...unentitled.map((id) => `${id} is not entitled. Ask the platform administrator to grant it.`),
    ],
  }
}

export function previewDraft(actor: Actor, selection: DraftSelection) {
  const db = loadDb()
  const before = JSON.stringify({
    modules: db.collections.moduleConfigs.map((row) => [row.id, row.status, row.activated]),
    roles: db.collections.roles.map((row) => [row.id, row.version]),
    drafts: db.collections.workspaceDrafts.map((row) => row.version),
  })
  const nav = previewNavigation(selection.moduleIds, selection.submoduleIds)
  const afterDb = loadDb()
  const after = JSON.stringify({
    modules: afterDb.collections.moduleConfigs.map((row) => [row.id, row.status, row.activated]),
    roles: afterDb.collections.roles.map((row) => [row.id, row.version]),
    drafts: afterDb.collections.workspaceDrafts.map((row) => row.version),
  })
  return {
    nav,
    hotel: nav.some((item) => ['Property setup', 'Rooms', 'Reservations', 'Front desk', 'Folio'].includes(item)),
    payroll: nav.includes('Employees') || selection.moduleIds.includes('MOD-029'),
    shifts: nav.includes('Shifts'),
    firstTask: selection.submoduleIds.includes('SUB-0046')
      ? 'A person with attendance.clock.execute can clock in after activation in a later batch. Preview grants nothing.'
      : 'No first operational task is available from this selection yet.',
    unchanged: before === after,
    actor: actor.name,
  }
}

function writeDraft(actor: Actor, business: DemoRecord, selection: DraftSelection, extra: Partial<DemoRecord>, expectedVersion?: number): ApiResult<DemoRecord> {
  const invalid = validateSelection(selection)
  if (invalid && extra.allowIncomplete !== true) return fail(422, invalid)
  const db = loadDb()
  const existing = db.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  if (existing && expectedVersion != null && existing.version !== expectedVersion) {
    return fail(409, 'This draft changed since you opened it. Reload the current draft.')
  }
  const stamp = nowIso()
  const relationships = relationshipsFor(selection.systemIds, selection.moduleIds)
  if (existing) {
    existing.systemIds = selection.systemIds
    existing.moduleIds = selection.moduleIds
    existing.submoduleIds = selection.submoduleIds
    existing.relationships = relationships
    existing.updatedAt = stamp
    existing.version = Number(existing.version) + 1
    Object.assign(existing, extra)
    audit(db, actor, 'workspace.draft.save', existing, 'Draft saved. Modules were not activated.')
    saveDb(db)
    return { ok: true, data: existing }
  }
  const draft: DemoRecord = {
    id: newId('drf'),
    companyId: business.companyId,
    businessId: business.id,
    tenantId: business.tenantId ?? null,
    siteId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'DRAFT',
    ref: `DRF-${business.ref}`,
    title: `${business.title} draft`,
    systemIds: selection.systemIds,
    moduleIds: selection.moduleIds,
    submoduleIds: selection.submoduleIds,
    relationships,
    ...extra,
  }
  db.collections.workspaceDrafts.unshift(draft)
  audit(db, actor, 'workspace.draft.save', draft, 'Draft saved. Modules were not activated.')
  saveDb(db)
  return { ok: true, data: draft }
}

export function saveDraft(actor: Actor, selection: DraftSelection, expectedVersion: number, businessId?: string, view?: { step?: string; search?: string }): ApiResult<DemoRecord> {
  if (!canConfigure(actor)) return fail(403, 'Saving a workspace draft needs setup authority.')
  const business = businessFor(actor, businessId)
  if (!business) return fail(409, 'Select a business before saving a draft.')
  return writeDraft(actor, business, selection, { step: view?.step ?? 'review', search: view?.search ?? '', allowIncomplete: true }, expectedVersion)
}

export function applyTemplate(actor: Actor, templateId: string, businessId?: string, replace = false): ApiResult<DemoRecord> {
  if (!canConfigure(actor)) return fail(403, 'Applying a template needs setup authority.')
  const business = businessFor(actor, businessId)
  if (!business) return fail(409, 'Select a business before applying a template.')
  const db = loadDb()
  const template = db.collections.workspaceTemplates.find((row) => row.id === templateId)
  if (!template) return fail(404, 'Template not found.')
  if (template.status !== 'PUBLISHED') return fail(409, 'Only a published template can be applied.')
  const workspace = workspaceFor(db, business.id)
  if (workspace?.state === 'ACTIVE') return fail(409, 'An active workspace cannot be replaced from this screen.')
  const existing = db.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  if (existing && !replace) return fail(409, 'A draft already exists. Keep editing or confirm replacement.')
  const selection: DraftSelection = {
    systemIds: Array.isArray(template.systemIds) ? template.systemIds.map(String) : [],
    moduleIds: Array.isArray(template.moduleIds) ? template.moduleIds.map(String) : [],
    submoduleIds: Array.isArray(template.submoduleIds) ? template.submoduleIds.map(String) : [],
    relationships: {},
  }
  if (existing && replace) {
    db.collections.workspaceDrafts = db.collections.workspaceDrafts.filter((row) => row.id !== existing.id)
    saveDb(db)
  }
  const saved = writeDraft(actor, business, selection, {
    sourceTemplateId: template.id,
    sourceVersion: template.templateVersion,
    sourceSnapshot: JSON.stringify(selection),
    method: 'TEMPLATE',
    allowIncomplete: true,
  })
  if (!saved.ok) return saved
  const live = loadDb()
  const ws = workspaceFor(live, business.id)
  if (ws) {
    ws.state = 'CONFIGURING'
    ws.status = 'CONFIGURING'
    ws.updatedAt = nowIso()
    ws.version = Number(ws.version) + 1
  }
  const liveBusiness = live.collections.businesses.find((row) => row.id === business.id)
  if (liveBusiness) liveBusiness.workspaceState = 'CONFIGURING'
  saveDb(live)
  return { ok: true, data: saved.data }
}

export function startBlank(actor: Actor, businessId?: string, replace = false): ApiResult<DemoRecord> {
  if (!canConfigure(actor)) return fail(403, 'Starting a blank workspace needs setup authority.')
  const business = businessFor(actor, businessId)
  if (!business) return fail(409, 'Select a business before starting blank.')
  const db = loadDb()
  const workspace = workspaceFor(db, business.id)
  if (workspace?.state === 'ACTIVE') return fail(409, 'An active workspace cannot be replaced from this screen.')
  const existing = db.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  if (existing && !replace) return fail(409, 'A draft already exists. Keep editing or confirm replacement.')
  if (existing && replace) {
    db.collections.workspaceDrafts = db.collections.workspaceDrafts.filter((row) => row.id !== existing.id)
    saveDb(db)
  }
  const saved = writeDraft(actor, business, { systemIds: [], moduleIds: [], submoduleIds: [], relationships: {} }, {
    method: 'BLANK',
    requiredServices: ['MOD-048', 'MOD-049', 'MOD-050'],
    allowIncomplete: true,
  })
  if (!saved.ok) return saved
  const live = loadDb()
  const ws = workspaceFor(live, business.id)
  if (ws) {
    ws.state = 'CONFIGURING'
    ws.status = 'CONFIGURING'
    ws.updatedAt = nowIso()
  }
  const liveBusiness = live.collections.businesses.find((row) => row.id === business.id)
  if (liveBusiness) liveBusiness.workspaceState = 'CONFIGURING'
  saveDb(live)
  return saved
}

export function discardDraft(actor: Actor, businessId?: string): ApiResult<DemoRecord> {
  if (!canConfigure(actor)) return fail(403, 'Discarding a draft needs setup authority.')
  const business = businessFor(actor, businessId)
  if (!business) return fail(409, 'Select a business before discarding a draft.')
  const db = loadDb()
  const draft = db.collections.workspaceDrafts.find((row) => row.businessId === business.id)
  if (!draft) return fail(404, 'No draft is saved for this business.')
  db.collections.workspaceDrafts = db.collections.workspaceDrafts.filter((row) => row.id !== draft.id)
  audit(db, actor, 'workspace.draft.discard', draft, 'Draft discarded. The active configuration was not changed.')
  saveDb(db)
  return { ok: true, data: draft }
}

export function removeSystem(selection: DraftSelection, systemId: string): { selection: DraftSelection; retained: string[]; removed: string[] } {
  const systemIds = selection.systemIds.filter((id) => id !== systemId)
  const stillNeeded = new Set(modulesForSystems(systemIds))
  const retained: string[] = []
  const removed: string[] = []
  const moduleIds = selection.moduleIds.filter((id) => {
    const entry = catalogEntry(id)
    if (entry?.kind === 'service') return true
    if (entry?.systemIds.includes(systemId) && !stillNeeded.has(id) && !entry.systemIds.some((parent) => systemIds.includes(parent))) {
      removed.push(id)
      return false
    }
    if (entry?.systemIds.includes(systemId)) retained.push(id)
    return true
  })
  const submoduleIds = selection.submoduleIds.filter((id) => moduleIds.includes(String(catalogEntry(id)?.parentId)))
  return {
    selection: { systemIds, moduleIds, submoduleIds, relationships: relationshipsFor(systemIds, moduleIds) },
    retained,
    removed,
  }
}

export function activeComparison(actor: Actor): string[] {
  const db = loadDb()
  if (actor.companyId === 'co-harborline') {
    return db.collections.moduleConfigs.filter((row) => row.activated).map((row) => {
      const resolved = resolveCatalogId(String(row.moduleKey ?? ''))
      return resolved.unresolved ? `${resolved.id} unresolved` : resolved.id
    })
  }
  const business = businessFor(actor)
  const active = Array.isArray(business?.activatedModules) ? business.activatedModules.map(String) : []
  return active
}

export function draftSelection(record: DemoRecord | null): DraftSelection {
  if (!record) return { systemIds: [], moduleIds: [], submoduleIds: [], relationships: {} }
  return selectionOf(record)
}

function templatePayload(input: { name: string; description: string; industry: string; systemIds: string[]; moduleIds: string[]; submoduleIds: string[] }): string | null {
  if (!input.name.trim()) return 'Enter a template name.'
  const selection = { ...input, relationships: {} }
  return validateSelection(selection)
}

export function saveTemplateDraft(actor: Actor, input: { id?: string; name: string; description: string; industry: string; systemIds: string[]; moduleIds: string[]; submoduleIds: string[] }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'platform.catalog.manage')) return fail(403, 'Template editing needs catalog authority.')
  const problem = templatePayload(input)
  if (problem) return fail(422, problem)
  const db = loadDb()
  const stamp = nowIso()
  if (input.id) {
    const current = db.collections.workspaceTemplates.find((row) => row.id === input.id)
    if (!current) return fail(404, 'Template not found.')
    if (current.status === 'PUBLISHED') return fail(409, 'A published version is immutable. Edit as a new draft.')
    if (current.status === 'RETIRED') return fail(409, 'A retired template cannot be edited.')
    current.title = input.name.trim()
    current.description = input.description.trim()
    current.industry = input.industry
    current.systemIds = input.systemIds
    current.moduleIds = input.moduleIds
    current.submoduleIds = input.submoduleIds
    current.includedSystems = input.systemIds.map((id) => catalogEntry(id)?.name ?? id)
    current.updatedAt = stamp
    current.version = Number(current.version) + 1
    audit(db, actor, 'template.save', current, 'Template draft saved.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record: DemoRecord = {
    id: newId('tpl'),
    companyId: null,
    siteId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'DRAFT',
    ref: `TPL-${db.collections.workspaceTemplates.length + 1}`,
    title: input.name.trim(),
    description: input.description.trim(),
    industry: input.industry,
    templateVersion: 1,
    systemIds: input.systemIds,
    moduleIds: input.moduleIds,
    submoduleIds: input.submoduleIds,
    includedSystems: input.systemIds.map((id) => catalogEntry(id)?.name ?? id),
    proposal: 'Template editing and version rules are demonstration proposals.',
  }
  db.collections.workspaceTemplates.unshift(record)
  audit(db, actor, 'template.create', record, 'Template draft created.')
  saveDb(db)
  return { ok: true, data: record }
}

export function publishTemplate(actor: Actor, id: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'platform.catalog.manage')) return fail(403, 'Publishing a template needs catalog authority.')
  const db = loadDb()
  const template = db.collections.workspaceTemplates.find((row) => row.id === id)
  if (!template) return fail(404, 'Template not found.')
  const problem = validateSelection(selectionOf(template))
  if (problem) return fail(422, problem)
  const unpublished = (Array.isArray(template.moduleIds) ? template.moduleIds.map(String) : []).filter((ref) => {
    const entry = catalogEntry(ref)
    if (!entry || entry.kind === 'system' || entry.kind === 'submodule') return false
    return !catalogPublished(db, ref)
  })
  if (unpublished.length) return fail(422, `Publish the catalog modules first: ${unpublished.join(', ')}.`)
  template.status = 'PUBLISHED'
  template.updatedAt = nowIso()
  template.version = Number(template.version) + 1
  audit(db, actor, 'template.publish', template, 'Published version is immutable.')
  saveDb(db)
  return { ok: true, data: template }
}

export function retireTemplate(actor: Actor, id: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'platform.catalog.manage')) return fail(403, 'Retiring a template needs catalog authority.')
  const db = loadDb()
  const template = db.collections.workspaceTemplates.find((row) => row.id === id)
  if (!template) return fail(404, 'Template not found.')
  template.status = 'RETIRED'
  template.updatedAt = nowIso()
  template.version = Number(template.version) + 1
  audit(db, actor, 'template.retire', template, 'Retired templates cannot be newly applied. Existing drafts keep their snapshot.')
  saveDb(db)
  return { ok: true, data: template }
}

export function editTemplateAsDraft(actor: Actor, id: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'platform.catalog.manage')) return fail(403, 'Template editing needs catalog authority.')
  const db = loadDb()
  const current = db.collections.workspaceTemplates.find((row) => row.id === id)
  if (!current) return fail(404, 'Template not found.')
  const stamp = nowIso()
  const draft: DemoRecord = {
    ...current,
    id: newId('tpl'),
    status: 'DRAFT',
    templateVersion: Number(current.templateVersion ?? 1) + 1,
    previousVersionId: current.id,
    version: 1,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    ref: `${current.ref}-D${Number(current.templateVersion ?? 1) + 1}`,
  }
  db.collections.workspaceTemplates.unshift(draft)
  audit(db, actor, 'template.new-draft', draft, 'Earlier published version stays unchanged.')
  saveDb(db)
  return { ok: true, data: draft }
}

export function catalogChoices() {
  return SOLUTION_CATALOG
}
