import { Alert, Button, Card, Space, Typography } from 'antd'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { SchemaForm } from '../engines/SchemaForm'
import { SchemaList } from '../engines/SchemaList'
import { StandardDetailPage } from '../engines/StandardDetailPage'
import { MODULES } from '../metadata/modules'
import { createRecord, getRecord, rememberEditorContext, updateRecord } from '../services/api'
import { FORMS } from '../metadata/forms'
import { SchemaForm as LocationForm } from '../engines/SchemaForm'
import { createRecord as createLocation } from '../services/api'
import { listAll } from '../services/api'
import { useEffect, useState } from 'react'
import type { DemoDb } from '../types/domain'
import { CorrectionReviewPage } from './WorkforcePages'
import { CatalogPage, SaasTenantDetail, TenantPortfolioPage } from './PlatformPages'
import { MeetingDetailPage } from './MeetingPages'
import { IntegrationDetailPage, WebhookDetailPage } from './ConnectPages'
import { downloadCsv, exportAuditCsv } from '../services/api'
import { message } from '../ui/message'

function createPermissionFor(moduleKey: string, actorPermission: string | undefined, actor: { permissions: string[] }): string | undefined {
  if (moduleKey === 'leaveRequests') return actor.permissions.includes('leave.manage') ? 'leave.manage' : 'leave.request'
  return actorPermission
}

export function ModuleListPage() {
  const { moduleKey = '' } = useParams()
  const { actor } = useActor()
  const config = MODULES[moduleKey]
  if (!config) return <Alert type="error" title="This workspace page is not available." />
  const createPermission = createPermissionFor(moduleKey, config.createPermission, actor)
  if (moduleKey === 'webhooks') return <Navigate to="/connect/webhooks" replace />
  if (moduleKey === 'approvalRules') return <Navigate to="/admin/approval-rules" replace />
  if (moduleKey === 'catalogModules') return <CatalogPage />
  if (moduleKey === 'tenants') return <TenantPortfolioPage />
  return (
    <SchemaList
      schema={config.list}
      collection={config.collection}
      createPath={config.form && createPermission ? `/m/${moduleKey}/new` : undefined}
      createPermission={createPermission}
      exportLabel={moduleKey === 'auditEvents' && actorHas(actor, 'audit.export') ? 'Export Audit (CSV)' : undefined}
      onExport={moduleKey === 'auditEvents' && actorHas(actor, 'audit.export') ? async ({ search, filters }) => {
        const exported = await exportAuditCsv(actor, { search, filters })
        if (!exported.ok) {
          message.error(exported.error.message)
          return
        }
        downloadCsv('workzenx-audit.csv', exported.data)
        message.success('Audit export downloaded')
      } : undefined}
    />
  )
}

export function ModuleCreatePage() {
  const { moduleKey = '' } = useParams()
  const config = MODULES[moduleKey]
  const { actor } = useActor()
  const navigate = useNavigate()
  const createPermission = createPermissionFor(moduleKey, config?.createPermission, actor)
  if (moduleKey === 'webhooks') return <Navigate to="/connect/webhooks/new" replace />
  if (!config?.form || !createPermission) return <Alert type="error" title="Create is not available for this module." />
  if (!actorHas(actor, createPermission)) {
    return <Alert type="warning" showIcon title="Access denied" description="You do not have permission to create this record." />
  }
  const initialValues = moduleKey === 'tasks'
    ? { siteId: actor.siteIds[0], departmentId: actor.departmentId, priority: 'MEDIUM', assigneeEmployeeIds: actor.id === 'employee' && actor.employeeId ? [actor.employeeId] : [], requiresVerification: actor.id === 'team_leader' }
    : moduleKey === 'serviceRequests'
      ? { siteId: actor.siteIds[0], priority: 'MEDIUM' }
      : moduleKey === 'leaveRequests'
        ? { employeeId: actor.employeeId }
        : moduleKey === 'lostFound'
          ? { foundBy: actor.name }
          : moduleKey === 'meetings'
            ? { timezone: 'Asia/Dhaka', participantEmployeeIds: actor.employeeId ? [actor.employeeId] : [] }
            : undefined
  return (
    <Card>
      <Typography.Title level={3}>{config.form.title}</Typography.Title>
      <SchemaForm
        schema={config.form}
        initialValues={initialValues}
        submitLabel="Create"
        readOnlyNames={moduleKey === 'leaveRequests' && actor.id === 'employee' ? ['employeeId'] : moduleKey === 'lostFound' ? ['foundBy'] : []}
        onCancel={() => navigate(moduleKey === 'leaveRequests' && actor.id === 'employee' ? '/schedule' : `/m/${moduleKey}`)}
        onSubmit={async (values) => {
          const result = await createRecord(actor, config.collection, createPermission, values)
          if (!result.ok) return result.error.fields ?? { form: result.error.message }
          message.success(`${result.data.ref} saved`)
          navigate(`/m/${moduleKey}/${result.data.id}`)
        }}
      />
    </Card>
  )
}

export function ModuleDetailRoute() {
  const { moduleKey = '', id = '' } = useParams()
  const { actor } = useActor()
  const config = MODULES[moduleKey]
  if (!config) return <Alert type="error" title="Record type not found." />
  if (moduleKey === 'attendanceCorrections') return <CorrectionReviewPage />
  if (moduleKey === 'meetings') return <MeetingDetailPage />
  if (moduleKey === 'housekeepingAssignments' && actor.id === 'housekeeping_staff') return <Navigate to={`/hk/rooms/${id}`} replace />
  if (moduleKey === 'housekeepingAssignments' && actor.id === 'housekeeping_supervisor') return <Navigate to={`/hk/inspect/${id}`} replace />
  if (moduleKey === 'workOrders' && actor.id === 'facility_technician') return <Navigate to={`/fac/work/${id}`} replace />
  if (moduleKey === 'workOrders' && actor.id === 'facility_supervisor') return <Navigate to={`/fac/dispatch/${id}`} replace />
  if (moduleKey === 'serviceRequests' && actor.id === 'facility_supervisor') return <Navigate to={`/fac/triage/${id}`} replace />
  if (moduleKey === 'integrations') return <IntegrationDetailPage />
  if (moduleKey === 'webhooks') return <WebhookDetailPage />
  if (moduleKey === 'tenants') {
    return <TenantDetailSwitch id={id} />
  }
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <StandardDetailPage
        collection={config.collection}
        id={id}
        editPath={config.form ? `/m/${moduleKey}/${id}/edit` : undefined}
        editPermission={config.editPermission}
      />
      {moduleKey === 'sites' ? <SiteLocations siteId={id} /> : null}
    </Space>
  )
}

export function ModuleEditPage() {
  const { moduleKey = '', id = '' } = useParams()
  const config = MODULES[moduleKey]
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const [current, setCurrent] = useState<Awaited<ReturnType<typeof getRecord>> | null>(null)
  useEffect(() => {
    if (!config) return
    getRecord(actor, config.collection, id).then((result) => {
      rememberEditorContext()
      setCurrent(result)
    })
  }, [actor, config, id, revision])
  if (moduleKey === 'webhooks') return <Navigate to={`/connect/webhooks/${id}/edit`} replace />
  if (moduleKey === 'integrations') return <Navigate to={`/connect/apps/${id}/edit`} replace />
  if (!config?.form || !config.editPermission) return <Alert type="error" title="Edit is not available." />
  if (!actorHas(actor, config.editPermission)) return <Alert type="warning" title="Access denied" description="You cannot edit this record." />
  if (!current) return <Card loading />
  if (!current.ok) return <Alert type={current.error.status === 403 ? 'warning' : 'error'} title={current.error.message} />
  const record = current.data
  const readOnly = moduleKey === 'sites' ? ['isActive', 'siteCode'] : moduleKey === 'users' ? ['email'] : []
  return (
    <Card>
      <Typography.Title level={3}>Edit {record.ref}</Typography.Title>
      <SchemaForm
        schema={config.form}
        initialValues={record}
        submitLabel="Save changes"
        readOnlyNames={readOnly}
        onCancel={() => navigate(`/m/${moduleKey}/${id}`)}
        onSubmit={async (values) => {
          const result = await updateRecord(actor, config.collection, id, config.editPermission!, values, record.version)
          if (!result.ok) {
            if (result.error.status === 409) message.warning(result.error.message)
            return result.error.fields ?? { form: result.error.message }
          }
          message.success('Changes saved')
          navigate(`/m/${moduleKey}/${id}`)
        }}
      />
    </Card>
  )
}

function TenantDetailSwitch({ id }: { id: string }) {
  const { actor, revision } = useActor()
  const [saas, setSaas] = useState<boolean | null>(null)
  useEffect(() => {
    getRecord(actor, 'tenants', id).then((result) => {
      setSaas(result.ok ? result.data.lifecycleModel === 'SAAS' : false)
    })
  }, [actor, id, revision])
  if (saas === null) return <Card loading />
  if (saas) return <SaasTenantDetail id={id} />
  return (
    <StandardDetailPage
      collection="tenants"
      id={id}
      editPath={`/m/tenants/${id}/edit`}
      editPermission="platform.tenant.manage"
    />
  )
}

function SiteLocations({ siteId }: { siteId: string }) {
  const { actor, revision } = useActor()
  const [open, setOpen] = useState(false)
  const [allowed, setAllowed] = useState<boolean | null>(null)
  const [locations, setLocations] = useState<DemoDb['collections']['locations']>([])
  useEffect(() => {
    let cancelled = false
    Promise.all([getRecord(actor, 'sites', siteId), listAll(actor, 'locations')]).then(([site, rows]) => {
      if (cancelled) return
      setAllowed(site.ok)
      setLocations(rows.ok ? rows.data.filter((item) => item.siteId === siteId) : [])
    })
    return () => { cancelled = true }
  }, [actor, revision, siteId])
  if (!actorHas(actor, 'core.tenant.configure') && actor.id !== 'site_manager') return null
  if (allowed !== true) return null
  return (
    <Card title="Location hierarchy" extra={actorHas(actor, 'core.tenant.configure') ? <Button onClick={() => setOpen((value) => !value)}>{open ? 'Close form' : 'Add location'}</Button> : null}>
      {locations.length === 0 ? <Typography.Text type="secondary">No locations yet. Add a building, floor, zone, room, or space.</Typography.Text> : (
        <ul className="location-tree">
          {locations.filter((item) => !item.parentId).map((root) => (
            <LocationNode key={root.id} node={root} all={locations} />
          ))}
        </ul>
      )}
      {open ? (
        <div style={{ marginTop: 16 }}>
          <LocationForm
            schema={FORMS.location}
            initialValues={{ siteId }}
            submitLabel="Add location"
            onCancel={() => setOpen(false)}
            onSubmit={async (values) => {
              const result = await createLocation(actor, 'locations', 'core.tenant.configure', { ...values, siteId })
              if (!result.ok) return result.error.fields ?? { form: result.error.message }
              message.success('Location added')
              setOpen(false)
              const rows = await listAll(actor, 'locations')
              if (rows.ok) setLocations(rows.data.filter((item) => item.siteId === siteId))
            }}
          />
        </div>
      ) : null}
    </Card>
  )
}

function LocationNode({ node, all }: { node: { id: string; title: string; locationType?: unknown; ref: string }; all: Array<{ id: string; title: string; parentId?: unknown; locationType?: unknown; ref: string }> }) {
  const children = all.filter((item) => item.parentId === node.id)
  return (
    <li>
      <strong>{node.title}</strong> <Typography.Text type="secondary">{String(node.locationType ?? '')} · {node.ref}</Typography.Text>
      {children.length ? <ul>{children.map((child) => <LocationNode key={child.id} node={child} all={all} />)}</ul> : null}
    </li>
  )
}
