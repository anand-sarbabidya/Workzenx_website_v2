import { Alert, Button, Card, Checkbox, Drawer, Input, Modal, Select, Space, Steps, Tabs, Tag, Typography } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { INDUSTRY_PREVIEWS, catalogEntry, resolveCatalogId, SOLUTION_CATALOG } from '../data/solutionCatalog'
import { resolveWorkContext, selectBusiness } from '../store/context'
import { loadDb } from '../store/db'
import {
  activeComparison,
  applyTemplate,
  currentDraft,
  dependencyReview,
  discardDraft,
  draftSelection,
  editTemplateAsDraft,
  entitledModuleIds,
  previewDraft,
  publishTemplate,
  relationshipsFor,
  removeSystem,
  retireTemplate,
  saveDraft,
  saveTemplateDraft,
  sharedRemovalImpact,
  startBlank,
  validateSelection,
  type DraftSelection,
} from '../store/workspace'
import { message } from '../ui/message'
import { BuilderActivationPanel } from './AccessPages'

const STEPS = ['systems', 'modules', 'submodules', 'dependencies', 'review'] as const

function canOpen(actor: { permissions: string[] }) {
  return actor.permissions.includes('core.tenant.configure') || actor.permissions.includes('core.module.configure')
}

function confirmReplace(draft: unknown): boolean {
  if (!draft || typeof draft !== 'object') return true
  const moduleIds = 'moduleIds' in draft ? draft.moduleIds : []
  const selected = Array.isArray(moduleIds) ? moduleIds.map(String).join(', ') : 'none'
  return window.confirm(`Replace draft? Affected selections: ${selected || 'none'}. Cancel keeps editing.`)
}

function workflowsOf(moduleIds: string[]): string {
  return [...new Set(moduleIds.flatMap((id) => catalogEntry(id)?.nav ?? []))].join(', ') || 'None mapped'
}

export function WorkspaceSetupPage() {
  const { id = '' } = useParams()
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  void revision
  const db = loadDb()
  const business = db.collections.businesses.find((row) => row.id === id)
  const draft = business ? db.collections.workspaceDrafts.find((row) => row.businessId === business.id) : null
  const workspace = business ? db.collections.workspaces.find((row) => row.businessId === business.id) : null
  const templates = db.collections.workspaceTemplates.filter((row) => {
    const visible = row.status === 'PUBLISHED' || actor.id === 'system_super_admin'
    return visible && String(row.title).toLowerCase().includes(query.toLowerCase())
  })
  const entitled = entitledModuleIds(actor, db)
  const preview = templates.find((row) => row.id === previewId) ?? db.collections.workspaceTemplates.find((row) => row.id === previewId)
  const activeWorkspace = workspace?.state === 'ACTIVE'
  if (!canOpen(actor)) return <Alert type="warning" showIcon title="Access denied" description="Workspace setup needs company setup authority." />
  if (!business) return <Alert type="warning" showIcon title="Business unavailable" description="Open workspace setup from a business in this tenant." />
  if (resolveWorkContext(actor, db).businessId !== business.id) {
    return <Alert type="info" showIcon title="Switch to this business" description="Workspace setup uses the current business only." action={<Button onClick={() => { selectBusiness(actor, business.id); navigate(`/businesses/${business.id}/setup`) }}>Switch</Button>} />
  }
  const apply = (templateId: string, replace = false) => {
    const result = applyTemplate(actor, templateId, business.id, replace)
    if (!result.ok) {
      message.error(result.error.message)
      return
    }
    message.success('Template copied into an editable draft. Modules were not activated.')
    navigate(`/businesses/${business.id}/builder`)
  }
  return (
    <div>
      <Typography.Title level={3}>Workspace setup · {String(business.title)}</Typography.Title>
      <Typography.Paragraph type="secondary">Start from a published template, start blank, or resume a saved draft. Applying a template does not activate modules or grant roles.</Typography.Paragraph>
      {activeWorkspace ? <Alert type="info" showIcon title="Active workspace" description="This workspace stays active. A template or blank start cannot replace it. Open the builder to compare proposed changes with the active configuration." style={{ marginBottom: 16 }} /> : null}
      <Space wrap style={{ marginBottom: 16 }}>
        <Button disabled={activeWorkspace} onClick={() => {
          if (!confirmReplace(draft)) return
          const result = startBlank(actor, business.id, Boolean(draft))
          if (!result.ok) message.error(result.error.message)
          else navigate(`/businesses/${business.id}/builder`)
        }}>Start blank</Button>
        {draft ? <Link to={`/businesses/${business.id}/builder`}><Button type="primary">Resume draft</Button></Link> : null}
        <Link to={`/businesses/${business.id}/builder`}><Button>Open proposed changes</Button></Link>
      </Space>
      {draft ? <Alert type="info" showIcon title="A draft is saved" description="Starting another method asks Keep editing or Replace draft. The active workspace is not replaced." style={{ marginBottom: 16 }} /> : null}
      <Input.Search aria-label="Search templates" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search template name" style={{ maxWidth: 320, marginBottom: 16 }} />
      <Tabs items={[
        {
          key: 'templates',
          label: 'Start from template',
          children: (
            <Space orientation="vertical" style={{ width: '100%' }}>
              {templates.filter((row) => row.status === 'PUBLISHED').map((row) => {
                const moduleIds = Array.isArray(row.moduleIds) ? row.moduleIds.map(String) : []
                const gaps = moduleIds.filter((moduleId) => catalogEntry(moduleId)?.kind !== 'system' && !entitled.has(moduleId))
                return (
                  <Card key={row.id} title={`${row.title} · version ${String(row.templateVersion)}`} extra={<Tag>{String(row.industry)}</Tag>}>
                    <p>{String(row.description ?? '')}</p>
                    <p>Intended industry: {String(row.industry)}</p>
                    <p>Included workflows: {workflowsOf(moduleIds)}</p>
                    <p>Included optional services: {moduleIds.filter((moduleId) => catalogEntry(moduleId)?.kind === 'service').join(', ') || 'None listed'}</p>
                    <p>Required dependencies: {moduleIds.filter((moduleId) => (catalogEntry(moduleId)?.required.length ?? 0) > 0).map((moduleId) => `${moduleId} needs ${(catalogEntry(moduleId)?.required ?? []).join(', ')}`).join('; ') || 'None listed'}</p>
                    <p>Missing entitlements: {gaps.length ? gaps.join(', ') : 'None'}</p>
                    <Space>
                      <Button onClick={() => setPreviewId(row.id)}>Preview</Button>
                      <Button type="primary" disabled={activeWorkspace} onClick={() => {
                        if (!confirmReplace(draft)) return
                        apply(row.id, Boolean(draft))
                      }}>Apply template</Button>
                    </Space>
                  </Card>
                )
              })}
              {INDUSTRY_PREVIEWS.map((item) => (
                <Card key={item.id} title={`${item.name} preview`}>
                  <Typography.Paragraph>{item.note}</Typography.Paragraph>
                </Card>
              ))}
            </Space>
          ),
        },
        {
          key: 'active',
          label: 'Active configuration',
          children: <Typography.Paragraph>Active modules: {activeComparison(actor).join(', ') || 'None active'}. This tab is read-only. Proposed changes stay on the builder.</Typography.Paragraph>,
        },
        {
          key: 'proposed',
          label: 'Proposed changes',
          children: <Typography.Paragraph>{draft ? `Draft modules: ${(draft.moduleIds as string[]).join(', ') || 'None'}.` : 'No draft is saved.'} <Link to={`/businesses/${business.id}/builder`}>Edit the draft</Link></Typography.Paragraph>,
        },
      ]} />
      <Drawer title={preview ? `Preview ${preview.title}` : 'Preview'} open={Boolean(preview)} onClose={() => setPreviewId(null)} width={420}>
        {preview ? (
          <div>
            <Typography.Paragraph>Preview changes nothing. Cancel leaves the workspace as it is.</Typography.Paragraph>
            <p>Systems: {(preview.systemIds as string[]).map((item) => catalogEntry(item)?.name ?? item).join(', ')}</p>
            <p>Menu tree:</p>
            <ul>{previewDraft(actor, draftSelection(preview)).nav.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>Roles: the current administrator can continue setup. Preview grants no role.</p>
            <p>{previewDraft(actor, draftSelection(preview)).firstTask}</p>
            <Button onClick={() => setPreviewId(null)}>Cancel preview</Button>
          </div>
        ) : null}
      </Drawer>
    </div>
  )
}

export function SolutionBuilderPage() {
  const { id } = useParams()
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  void revision
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const businessId = id ?? context.businessId
  const business = db.collections.businesses.find((row) => row.id === businessId && row.companyId === actor.companyId)
  const saved = business ? currentDraft(actor, business.id) : null
  const [selection, setSelection] = useState<DraftSelection>(() => draftSelection(saved))
  const [step, setStep] = useState(() => Math.max(0, STEPS.indexOf((saved?.step as typeof STEPS[number]) ?? 'systems')))
  const [search, setSearch] = useState(String(saved?.search ?? ''))
  const [version, setVersion] = useState(Number(saved?.version ?? 0))
  const [drawer, setDrawer] = useState<string | null>(null)
  const [sheet, setSheet] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [stale, setStale] = useState(false)
  const [impactId, setImpactId] = useState<string | null>(null)
  const mainRef = useRef<HTMLDivElement | null>(null)
  const scrollByStep = useRef<Record<number, number>>({})
  const loadedBusiness = useRef(business?.id ?? '')
  const entitled = entitledModuleIds(actor, db)
  const review = dependencyReview(selection, entitled)
  const preview = previewDraft(actor, selection)
  const active = activeComparison(actor)
  const query = search.toLowerCase()
  const systems = SOLUTION_CATALOG.filter((entry) => entry.kind === 'system' && entry.name.toLowerCase().includes(query))
  const modules = SOLUTION_CATALOG.filter((entry) => (entry.kind === 'module' || entry.kind === 'service') && `${entry.id} ${entry.name}`.toLowerCase().includes(query))
  const unresolved = db.collections.moduleConfigs.filter((row) => row.companyId === actor.companyId).flatMap((row) => {
    const resolved = resolveCatalogId(String(row.moduleKey ?? ''))
    return resolved.unresolved ? [{ key: String(row.moduleKey), id: resolved.id, title: `${row.title} has no reviewed catalog identifier and stays unresolved as ${resolved.id}` }] : []
  })

  useEffect(() => {
    if (!business || loadedBusiness.current === business.id) return
    loadedBusiness.current = business.id
    const latest = currentDraft(actor, business.id)
    setSelection(draftSelection(latest))
    setVersion(Number(latest?.version ?? 0))
    setStep(Math.max(0, STEPS.indexOf((latest?.step as typeof STEPS[number]) ?? 'systems')))
    setSearch(String(latest?.search ?? ''))
  }, [actor, business])

  const summary = {
    systems: selection.systemIds.length,
    modules: new Set(selection.moduleIds).size,
    submodules: selection.submoduleIds.length,
    blockers: review.blockers.length,
  }

  if (!canOpen(actor)) return <Alert type="warning" showIcon title="Access denied" description="The solution builder needs setup authority." />
  if (!business) return <Alert type="info" showIcon title="Select a business" description="Open a business, then configure its workspace." />

  const go = (next: number) => {
    if (mainRef.current) scrollByStep.current[step] = mainRef.current.scrollTop
    setStep(next)
    requestAnimationFrame(() => {
      if (mainRef.current) mainRef.current.scrollTop = scrollByStep.current[next] ?? 0
    })
  }

  const persist = () => {
    const result = saveDraft(actor, selection, version, business.id, { step: STEPS[step], search })
    if (!result.ok) {
      setStale(result.error.status === 409)
      message.error(result.error.message)
      return false
    }
    setStale(false)
    setVersion(Number(result.data.version))
    message.success('Draft saved. Live access is unchanged.')
    return true
  }

  const reloadDraft = () => {
    const latest = currentDraft(actor, business.id)
    if (!latest) {
      message.warning('No draft is saved for this business.')
      return
    }
    setSelection(draftSelection(latest))
    setVersion(Number(latest.version))
    setStep(Math.max(0, STEPS.indexOf((latest.step as typeof STEPS[number]) ?? 'systems')))
    setSearch(String(latest.search ?? ''))
    setStale(false)
    message.success('Current draft reloaded.')
  }

  const toggleSystem = (systemId: string) => {
    if (selection.systemIds.includes(systemId)) {
      const next = removeSystem(selection, systemId)
      setSelection(next.selection)
      if (next.retained.length) message.info(`${next.retained.join(', ')} stays because another selected system still needs it.`)
      return
    }
    const added = SOLUTION_CATALOG.filter((entry) => entry.kind === 'module' && entry.systemIds.includes(systemId)).map((entry) => entry.id)
    const moduleIds = [...new Set([...selection.moduleIds, ...added])]
    setSelection({ ...selection, systemIds: [...selection.systemIds, systemId], moduleIds })
  }

  const setModule = (moduleId: string, checked: boolean) => {
    if (!checked) {
      const impact = sharedRemovalImpact(selection, moduleId)
      if (impact.parents.length > 1 || impact.dependents.length > 0) {
        setImpactId(moduleId)
        return
      }
    }
    const moduleIds = checked ? [...new Set([...selection.moduleIds, moduleId])] : selection.moduleIds.filter((item) => item !== moduleId)
    const submoduleIds = checked ? selection.submoduleIds : selection.submoduleIds.filter((item) => catalogEntry(item)?.parentId !== moduleId)
    setSelection({ ...selection, moduleIds, submoduleIds })
    if (checked && !entitled.has(moduleId)) message.warning(`${moduleId} is not entitled. Ask the platform administrator to grant it. The draft stays recoverable.`)
  }

  const requiredServices = [...new Set(selection.moduleIds.flatMap((id) => catalogEntry(id)?.required ?? []))].filter((id) => catalogEntry(id)?.kind === 'service')
  const impact = impactId ? sharedRemovalImpact(selection, impactId) : null

  return (
    <div className="solution-builder">
      <Typography.Title level={3}>Solution builder · {String(business.title)}</Typography.Title>
      <Typography.Paragraph type="secondary">Selections stay on this business draft. The live sidebar and active modules do not change until a later activation step.</Typography.Paragraph>
      <Steps current={step} onChange={go} items={STEPS.map((item) => ({ title: item }))} />
      <Typography.Text type="secondary">Step {step + 1} of {STEPS.length}</Typography.Text>
      <Input.Search aria-label="Search solution" placeholder="Search systems, modules, or submodules" value={search} onChange={(event) => setSearch(event.target.value)} style={{ width: 320, maxWidth: '100%', margin: '16px 0' }} />
      {stale ? <Alert type="warning" showIcon title="This draft changed since you opened it." action={<Button onClick={reloadDraft}>Reload current draft</Button>} style={{ marginBottom: 12 }} /> : null}
      {unresolved.length ? <Alert type="warning" showIcon title="Unresolved catalog entries" description={unresolved.map((item) => item.title).join('. ')} style={{ marginBottom: 12 }} /> : null}
      <Tabs items={[
        { key: 'active', label: 'Active configuration', children: <Typography.Paragraph>Read-only active modules: {active.join(', ') || 'None active'}.</Typography.Paragraph> },
        { key: 'proposed', label: 'Proposed changes', children: <Typography.Paragraph>Draft modules: {selection.moduleIds.join(', ') || 'None'}.</Typography.Paragraph> },
      ]} />
      <div className="solution-layout">
        <nav className="solution-nav" aria-label="Solution categories">
          {STEPS.map((item, index) => <Button key={item} type={index === step ? 'primary' : 'default'} onClick={() => go(index)}>{item}</Button>)}
        </nav>
        <div className="solution-main" ref={mainRef}>
          {step === 0 ? systems.map((system) => {
            const available = [...entitled].some((moduleId) => {
              const entry = catalogEntry(moduleId)
              return entry?.kind === 'module' && entry.systemIds.includes(system.id)
            })
            const owned = SOLUTION_CATALOG.filter((entry) => entry.kind === 'module' && entry.systemIds.includes(system.id)).map((entry) => entry.id)
            const selectedCount = owned.filter((moduleId) => selection.moduleIds.includes(moduleId)).length
            return (
              <Card key={system.id} title={system.name} extra={(
                <Checkbox
                  checked={selection.systemIds.includes(system.id)}
                  indeterminate={selectedCount > 0 && selectedCount < owned.length}
                  disabled={!available}
                  onChange={() => toggleSystem(system.id)}
                >Select</Checkbox>
              )}>
                <p>{available ? 'Entitled modules can be selected.' : 'Unavailable until the platform administrator entitles this system. It cannot be selected.'}</p>
              </Card>
            )
          }) : null}
          {step === 0 && selection.systemIds.length === 0 ? <Typography.Paragraph type="secondary">Blank start has no industry preselected. Required platform services are listed on the dependency step after a module is chosen.</Typography.Paragraph> : null}
          {step === 1 ? modules.map((module) => {
            const checked = selection.moduleIds.includes(module.id)
            const parents = selection.systemIds.filter((systemId) => module.systemIds.includes(systemId) || (selection.relationships[module.id] ?? []).includes(systemId))
            const children = SOLUTION_CATALOG.filter((entry) => entry.parentId === module.id)
            const childSelected = children.filter((entry) => selection.submoduleIds.includes(entry.id)).length
            const locked = requiredServices.includes(module.id) && checked
            const requiredBy = SOLUTION_CATALOG.filter((entry) => entry.required.includes(module.id) && selection.moduleIds.includes(entry.id)).map((entry) => entry.id)
            return (
              <Card key={module.id} title={<Button type="link" onClick={() => setDrawer(module.id)}>{module.id} · {module.name}</Button>}>
                <p>Parents: {parents.join(', ') || module.systemIds.join(', ') || 'Shared service'}</p>
                <p>Relationships: {(relationshipsFor(selection.systemIds, selection.moduleIds)[module.id] ?? []).length}</p>
                <p>Entitlement: {entitled.has(module.id) ? 'Entitled' : 'Not entitled'}</p>
                <p>State: {checked ? 'Selected in draft' : 'Not selected'} · {active.includes(module.id) ? 'Active' : 'Not active'}</p>
                <p>Required by: {requiredBy.length ? requiredBy.map((owner) => <Button key={owner} type="link" onClick={() => setDrawer(owner)}>{owner}</Button>) : 'None'}</p>
                <p>Optional connections: {module.optional.join(', ') || 'None'}</p>
                {locked ? <Tag>Locked · required by {requiredBy.join(', ') || 'the selected module'}</Tag> : null}
                {!entitled.has(module.id) ? <Alert type="warning" showIcon title="Request access" description="Ask the platform administrator to entitle this module on the catalog and entitlement screens. This screen does not send a message or record a purchase." /> : null}
                <Checkbox
                  checked={checked}
                  disabled={locked}
                  indeterminate={children.length > 0 && childSelected > 0 && childSelected < children.length}
                  onChange={(event) => setModule(module.id, event.target.checked)}
                >Include in draft</Checkbox>
              </Card>
            )
          }) : null}
          {step === 2 ? SOLUTION_CATALOG.filter((entry) => entry.kind === 'module').map((parent) => {
            const children = SOLUTION_CATALOG.filter((entry) => entry.kind === 'submodule' && entry.parentId === parent.id && `${entry.id} ${entry.name}`.toLowerCase().includes(query))
            if (!children.length) return null
            const parentOn = selection.moduleIds.includes(parent.id)
            const selectedCount = children.filter((entry) => selection.submoduleIds.includes(entry.id)).length
            return (
              <Card key={parent.id} title={(
                <Checkbox
                  checked={parentOn && selectedCount === children.length}
                  indeterminate={selectedCount > 0 && selectedCount < children.length}
                  disabled={!parentOn}
                  onChange={(event) => {
                    const ids = children.map((entry) => entry.id)
                    setSelection({
                      ...selection,
                      submoduleIds: event.target.checked ? [...new Set([...selection.submoduleIds, ...ids])] : selection.submoduleIds.filter((id) => !ids.includes(id)),
                    })
                  }}
                >{parent.id} · {parent.name}</Checkbox>
              )}>
                {children.map((item) => (
                  <div key={item.id}>
                    <p>{item.id} · {item.name}. {parentOn ? 'Eligible' : `Disabled until ${item.parentId} is selected.`}</p>
                    <Checkbox disabled={!parentOn} checked={selection.submoduleIds.includes(item.id)} onChange={(event) => {
                      const submoduleIds = event.target.checked ? [...selection.submoduleIds, item.id] : selection.submoduleIds.filter((id) => id !== item.id)
                      setSelection({ ...selection, submoduleIds })
                    }}>Select submodule</Checkbox>
                  </div>
                ))}
              </Card>
            )
          }) : null}
          {step === 3 ? (
            <div>
              <Typography.Paragraph>Required: {review.required.join(', ') || 'None'}</Typography.Paragraph>
              <Typography.Paragraph>Optional: {review.optional.join(', ') || 'None'}</Typography.Paragraph>
              <Typography.Paragraph>Missing: {review.missing.join(', ') || 'None'}</Typography.Paragraph>
              {review.blockers.map((item) => <Alert key={item} type="warning" showIcon title={item} style={{ marginBottom: 8 }} />)}
              {review.unentitled.length ? <Alert type="warning" showIcon title="Request access" description={`Ask the platform administrator to grant ${review.unentitled.join(', ')}. No purchase or message is sent from this draft.`} style={{ marginBottom: 8 }} /> : null}
              <Button onClick={() => {
                const addable = review.missing.filter((item) => entitled.has(item))
                if (!addable.length) {
                  message.warning(review.missing.length ? `No entitled required module can be added. Still missing: ${review.missing.join(', ')}. Ask the platform administrator to grant an unentitled dependency.` : 'No required module is missing.')
                  return
                }
                setSelection({ ...selection, moduleIds: [...new Set([...selection.moduleIds, ...addable])] })
                message.success(`Added ${addable.join(', ')} to the draft.`)
              }}>Add required</Button>
              <Button type="link" onClick={() => go(1)}>Back to modules</Button>
            </div>
          ) : null}
          {step === 4 ? (
            <div>
              <Typography.Title level={5}>Review changes</Typography.Title>
              <p>Added: {selection.moduleIds.filter((item) => !active.includes(item)).join(', ') || 'None'}</p>
              <p>Retained: {selection.moduleIds.filter((item) => active.includes(item)).join(', ') || 'None'}</p>
              <p>Removed: {active.filter((item) => !selection.moduleIds.includes(item)).join(', ') || 'None'}</p>
              <p>Blocked: {review.blockers.join(' ') || 'None'}</p>
              <p>Sidebar preview: {preview.nav.join(', ') || 'No operational menu yet'}</p>
              <p>Roles needed: setup stays with the current administrator. A draft does not grant a disabled module permission.</p>
              <p>Outstanding setup: confirm each activation. A failed change keeps the previous set.</p>
              <BuilderActivationPanel businessId={business.id} selectedIds={[...selection.moduleIds, ...selection.submoduleIds]} />
              <Typography.Paragraph type="secondary">{review.blockers.length ? 'Next action: resolve the dependency blockers, then activate eligible modules.' : 'Next action: confirm activation for each eligible module. A failed activation keeps the previous set.'}</Typography.Paragraph>
              <Button type="link" onClick={() => go(3)}>Edit dependencies</Button>
              <Button type="link" onClick={() => go(1)}>Edit modules</Button>
            </div>
          ) : null}
          <Space wrap style={{ marginTop: 16 }}>
            <Button disabled={step === 0} onClick={() => go(step - 1)}>Back</Button>
            <Button disabled={step === STEPS.length - 1} onClick={() => go(step + 1)}>Next</Button>
            <Button onClick={() => persist()}>Save draft</Button>
            <Button onClick={() => setPreviewOpen(true)}>Preview</Button>
            <Button onClick={() => {
              if (!window.confirm('Discard this draft? Live records stay unchanged.')) return
              const result = discardDraft(actor, business.id)
              if (!result.ok) message.error(result.error.message)
              else {
                setSelection(draftSelection(null))
                setVersion(0)
                message.success('Draft discarded. Live records are unchanged.')
              }
            }}>Discard changes</Button>
            <Button onClick={reloadDraft}>Resume</Button>
            <Button onClick={reloadDraft}>Reload current draft</Button>
          </Space>
        </div>
        <aside className="solution-summary">
          <Typography.Title level={5}>Selection summary</Typography.Title>
          <p>Systems: {summary.systems}</p>
          <p>Unique modules: {summary.modules}</p>
          <p>Optional submodules: {summary.submodules}</p>
          <p>Blockers: {summary.blockers}</p>
          <p>Sidebar preview</p>
          <ul>{preview.nav.map((item) => <li key={item}>{item}</li>)}</ul>
          <Button type="primary" onClick={() => go(summary.blockers ? 3 : 4)}>{summary.blockers ? 'Review dependencies' : 'Review changes'}</Button>
        </aside>
      </div>
      <Button className="solution-sheet-btn" onClick={() => setSheet(true)}>View selection</Button>
      <Drawer title="View selection" open={sheet} onClose={() => setSheet(false)}>
        <p>Systems: {selection.systemIds.join(', ') || 'None'}</p>
        <p>Modules: {selection.moduleIds.join(', ') || 'None'}</p>
        <p>Blockers: {summary.blockers}</p>
        <p>Sidebar preview: {preview.nav.join(', ') || 'None'}</p>
      </Drawer>
      <Drawer title="Preview configuration" open={previewOpen} onClose={() => setPreviewOpen(false)}>
        <p>Preview changed nothing.</p>
        <ul>{preview.nav.map((item) => <li key={item}>{item}</li>)}</ul>
        <p>{preview.firstTask}</p>
        <Button onClick={() => setPreviewOpen(false)}>Close preview</Button>
      </Drawer>
      <Drawer title={drawer ?? 'Module'} open={Boolean(drawer)} onClose={() => setDrawer(null)}>
        {drawer ? (
          <div>
            <p>{catalogEntry(drawer)?.name}</p>
            <p>Purpose: {catalogEntry(drawer)?.note ?? catalogEntry(drawer)?.name}</p>
            <p>Dependencies: {catalogEntry(drawer)?.required.join(', ') || 'None'}</p>
            <p>Standalone: {catalogEntry(drawer)?.standalone ? 'Yes' : 'No'}</p>
            <p>Navigation: {catalogEntry(drawer)?.nav.join(', ') || 'None'}</p>
            <p>Checking the box changes only the draft.</p>
          </div>
        ) : null}
      </Drawer>
      <Modal
        title="Remove shared module"
        open={Boolean(impactId)}
        onCancel={() => setImpactId(null)}
        footer={[
          <Button key="keep" onClick={() => setImpactId(null)}>Keep module</Button>,
          <Button key="remove" danger onClick={() => {
            if (!impactId) return
            setSelection({
              ...selection,
              moduleIds: selection.moduleIds.filter((item) => item !== impactId),
              submoduleIds: selection.submoduleIds.filter((item) => catalogEntry(item)?.parentId !== impactId),
            })
            setImpactId(null)
          }}>Remove from draft</Button>,
        ]}
      >
        <p>Affected systems: {impact?.parents.join(', ') || 'None'}</p>
        <p>Workflows: {impact?.workflows.join(', ') || 'None'}</p>
        <p>Dependent selections: {impact?.dependents.join(', ') || 'None'}</p>
      </Modal>
      <Button type="link" onClick={() => navigate(`/businesses/${business.id}/setup`)}>Back to workspace setup</Button>
    </div>
  )
}

export function PlatformTemplatesPage() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [industry, setIndustry] = useState('Hotel')
  const [systemIds, setSystemIds] = useState<string[]>([])
  const [moduleIds, setModuleIds] = useState<string[]>([])
  const [submoduleIds, setSubmoduleIds] = useState<string[]>([])
  if (!actorHas(actor, 'platform.catalog.manage')) return <Alert type="warning" showIcon title="Access denied" description="Workspace templates are managed by the platform administrator." />
  const preview = db.collections.workspaceTemplates.find((row) => row.id === previewId)
  const published = new Set(db.collections.catalogModules.filter((row) => row.status === 'PUBLISHED').flatMap((row) => {
    const resolved = resolveCatalogId(String(row.ref))
    return resolved.unresolved ? [] : [resolved.id]
  }))
  const loadDraft = (id: string) => {
    const row = db.collections.workspaceTemplates.find((item) => item.id === id)
    if (!row || row.status !== 'DRAFT') {
      message.error('Only a draft template can be edited. Use Edit as new draft for a published version.')
      return
    }
    setEditingId(row.id)
    setName(String(row.title))
    setDescription(String(row.description ?? ''))
    setIndustry(String(row.industry ?? 'Hotel'))
    setSystemIds(Array.isArray(row.systemIds) ? row.systemIds.map(String) : [])
    setModuleIds(Array.isArray(row.moduleIds) ? row.moduleIds.map(String) : [])
    setSubmoduleIds(Array.isArray(row.submoduleIds) ? row.submoduleIds.map(String) : [])
  }
  const payload = { id: editingId ?? undefined, name, description, industry, systemIds, moduleIds, submoduleIds }
  return (
    <div>
      <Typography.Title level={3}>Workspace templates</Typography.Title>
      <Typography.Paragraph type="secondary">Template editing and version rules are demonstration proposals. A published version is immutable.</Typography.Paragraph>
      <Card title={editingId ? 'Edit template draft' : 'New template'} style={{ marginBottom: 16 }}>
        <Space orientation="vertical" style={{ width: '100%' }}>
          <Input aria-label="Template name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Template name" />
          <Input.TextArea aria-label="Template description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Description" />
          <Select aria-label="Template industry" value={industry} onChange={setIndustry} options={['Hotel', 'Attendance only', 'Restaurant', 'Software'].map((value) => ({ value, label: value }))} style={{ width: 240 }} />
          <Typography.Text>Published systems</Typography.Text>
          {SOLUTION_CATALOG.filter((entry) => entry.kind === 'system').map((entry) => {
            const selectable = entry.required.every((id) => published.has(id) || published.size === 0) || [...published].some((id) => catalogEntry(id)?.systemIds.includes(entry.id))
            return <Checkbox key={entry.id} disabled={!selectable && published.size > 0} checked={systemIds.includes(entry.id)} onChange={(event) => setSystemIds(event.target.checked ? [...systemIds, entry.id] : systemIds.filter((id) => id !== entry.id))}>{entry.name}</Checkbox>
          })}
          <Typography.Text>Published modules and services</Typography.Text>
          {SOLUTION_CATALOG.filter((entry) => entry.kind === 'module' || entry.kind === 'service').map((entry) => (
            <Checkbox key={entry.id} disabled={!published.has(entry.id)} checked={moduleIds.includes(entry.id)} onChange={(event) => setModuleIds(event.target.checked ? [...moduleIds, entry.id] : moduleIds.filter((id) => id !== entry.id))}>
              {entry.id} · {entry.name}{published.has(entry.id) ? '' : ' · not published'}
            </Checkbox>
          ))}
          <Typography.Text>Eligible submodules</Typography.Text>
          {SOLUTION_CATALOG.filter((entry) => entry.kind === 'submodule').map((entry) => (
            <Checkbox key={entry.id} disabled={!moduleIds.includes(String(entry.parentId))} checked={submoduleIds.includes(entry.id)} onChange={(event) => setSubmoduleIds(event.target.checked ? [...submoduleIds, entry.id] : submoduleIds.filter((id) => id !== entry.id))}>
              {entry.id} · {entry.name}
            </Checkbox>
          ))}
          <Space wrap>
            <Button onClick={() => {
              const problem = validateSelection({ systemIds, moduleIds, submoduleIds, relationships: {} })
              if (problem) message.error(problem)
              else message.success('Template selection is valid.')
            }}>Validate</Button>
            <Button type="primary" onClick={() => {
              const result = saveTemplateDraft(actor, payload)
              if (!result.ok) message.error(result.error.message)
              else {
                setEditingId(result.data.id)
                message.success('Template draft saved')
              }
            }}>Save draft</Button>
          </Space>
        </Space>
      </Card>
      {db.collections.workspaceTemplates.map((row) => (
        <Card key={row.id} title={`${row.title} · ${row.ref}`} extra={<Tag>{row.status}</Tag>} style={{ marginBottom: 12 }}>
          <p>Industry {String(row.industry)} · version {String(row.templateVersion)} · updated {String(row.updatedAt)}</p>
          <p>Included systems: {Array.isArray(row.includedSystems) ? row.includedSystems.join(', ') : '—'}</p>
          <Space wrap>
            <Button onClick={() => setPreviewId(row.id)}>Preview</Button>
            {row.status === 'DRAFT' ? <Button onClick={() => loadDraft(row.id)}>Edit</Button> : null}
            <Button onClick={() => {
              const problem = publishTemplate(actor, row.id)
              if (!problem.ok) message.error(problem.error.message)
              else message.success('Template published')
            }}>Publish</Button>
            <Button onClick={() => {
              const result = editTemplateAsDraft(actor, row.id)
              if (!result.ok) message.error(result.error.message)
              else message.success('New draft version created')
            }}>Edit as new draft</Button>
            <Button danger onClick={() => {
              const result = retireTemplate(actor, row.id)
              if (!result.ok) message.error(result.error.message)
              else message.success('Template retired')
            }}>Retire</Button>
          </Space>
        </Card>
      ))}
      <Drawer title="Template preview" open={Boolean(preview)} onClose={() => setPreviewId(null)}>
        {preview ? (
          <div>
            <p>{(preview.moduleIds as string[]).join(', ')}. Preview changes nothing.</p>
            <ul>{previewDraft(actor, draftSelection(preview)).nav.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ) : null}
      </Drawer>
    </div>
  )
}
