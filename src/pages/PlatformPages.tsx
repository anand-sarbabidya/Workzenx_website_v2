import { Alert, Button, Card, Collapse, Descriptions, Empty, Input, Modal, Select, Space, Steps, Table, Tabs, Timeline, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { SchemaForm } from '../engines/SchemaForm'
import { SHARED_SERVICE_REFS } from '../data/catalogMap'
import { FORMS } from '../metadata/forms'
import {
  activateTenant,
  expireInvitationFixture,
  revokeInvitation,
  grantEntitlement,
  publishModule,
  readDb,
  registerCustomer,
  resendInvitation,
  restoreTenant,
  returnModuleToDraft,
  suspendTenant,
  withdrawEntitlement,
} from '../services/api'
import type { DemoDb, DemoRecord } from '../types/domain'
import { message } from '../ui/message'

function useDb() {
  const { revision } = useActor()
  const [db, setDb] = useState<DemoDb | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    readDb().then((result) => {
      if (!result.ok) setError(result.error.message)
      else {
        setError(null)
        setDb(result.data)
      }
    })
  }, [revision])
  return { db, error }
}

export function CatalogPage() {
  const { actor } = useActor()
  const { db, error } = useDb()
  const [status, setStatus] = useState<string | undefined>()
  const [preview, setPreview] = useState<DemoRecord | null>(null)
  if (!actorHas(actor, 'platform.catalog.manage')) return <Alert type="warning" title="Access denied" description="The module catalog is available to platform administrators." />
  if (error) return <Alert type="error" title={error} />
  if (!db) return <Card loading />
  const rows = db.collections.catalogModules.filter((row) => !status || row.status === status)
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <div className="page-heading">
        <div>
          <Typography.Title level={3} style={{ marginBottom: 4 }}>Module catalog</Typography.Title>
          <Typography.Paragraph type="secondary">Publish a draft module before it can be selected. Publication does not entitle or activate it.</Typography.Paragraph>
        </div>
        <Select allowClear placeholder="Publication state" aria-label="Publication state" style={{ minWidth: 180 }} value={status} onChange={setStatus} options={[{ value: 'DRAFT', label: 'Draft' }, { value: 'PUBLISHED', label: 'Published' }]} />
      </div>
      {rows.length === 0 ? <Empty description="No catalog modules match this state." /> : (
        <Table
          rowKey="id"
          dataSource={rows}
          pagination={false}
          columns={[
            { title: 'ID', dataIndex: 'ref' },
            { title: 'Name', dataIndex: 'title' },
            { title: 'Publication state', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: 'Dependencies', render: (_, row) => Array.isArray(row.dependencies) && row.dependencies.length ? row.dependencies.join(', ') : 'None recorded' },
            { title: 'Last change', render: (_, row) => String(row.lastChangedAt ?? row.updatedAt) },
            { title: '', render: (_, row) => <Button onClick={() => setPreview(row)}>Preview</Button> },
          ]}
        />
      )}
      <Modal
        open={Boolean(preview)}
        title={preview ? `Preview ${preview.ref}` : 'Preview'}
        onCancel={() => setPreview(null)}
        footer={preview ? [
          <Button key="close" onClick={() => setPreview(null)}>Close</Button>,
          preview.status === 'DRAFT' ? <Button key="publish" type="primary" onClick={() => {
            Modal.confirm({
              title: `Publish ${preview.ref}?`,
              content: 'Entitlement and activation are still required before use.',
              okText: 'Publish',
              onOk: async () => {
                const result = await publishModule(actor, preview.id, preview.version)
                if (!result.ok) message.error(result.error.message)
                else {
                  message.success(`${preview.ref} published`)
                  setPreview(null)
                }
              },
            })
          }}>Publish</Button> : null,
          preview.status === 'PUBLISHED' ? <Button key="draft" onClick={() => {
            let reason = ''
            Modal.confirm({
              title: `Return ${preview.ref} to draft?`,
              content: <Input aria-label="Return reason" placeholder="Reason" onChange={(event) => { reason = event.target.value }} />,
              okText: 'Return to draft',
              onOk: async () => {
                const result = await returnModuleToDraft(actor, preview.id, preview.version, reason)
                if (!result.ok) {
                  message.error(result.error.message)
                  return Promise.reject()
                }
                message.success(`${preview.ref} returned to draft`)
                setPreview(null)
              },
            })
          }}>Return to draft</Button> : null,
        ] : null}
      >
        {preview ? (
          <Descriptions column={1} size="small">
            <Descriptions.Item label="Module">{preview.ref}</Descriptions.Item>
            <Descriptions.Item label="Name">{preview.title}</Descriptions.Item>
            <Descriptions.Item label="Publication state">{preview.status}</Descriptions.Item>
            <Descriptions.Item label="Dependencies">{Array.isArray(preview.dependencies) ? preview.dependencies.join(', ') || 'None recorded' : 'None recorded'}</Descriptions.Item>
            <Descriptions.Item label="What publication does">The module becomes selectable. It is not entitled and not activated.</Descriptions.Item>
          </Descriptions>
        ) : null}
      </Modal>
    </Space>
  )
}

function awaitingAdmin(tenant: DemoRecord, db: DemoDb): boolean {
  if (tenant.status !== 'PROVISIONING') return false
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === tenant.id)
  return !admin || admin.status !== 'ACTIVE'
}

export function TenantPortfolioPage() {
  const { actor, scenario } = useActor()
  const { db, error } = useDb()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const filter = params.get('lifecycle') ?? ''
  if (!actorHas(actor, 'platform.tenant.manage')) return <Alert type="warning" title="Access denied" description="Tenant provisioning is available to platform administrators." />
  if (error) return <Alert type="error" title={error} action={<Button onClick={() => window.location.reload()}>Retry</Button>} />
  if (!db) return <Card loading />
  const tenants = db.collections.tenants
  const counts = {
    provisioning: tenants.filter((row) => row.status === 'PROVISIONING').length,
    awaiting: tenants.filter((row) => awaitingAdmin(row, db)).length,
    active: tenants.filter((row) => row.status === 'ACTIVE').length,
    suspended: tenants.filter((row) => row.status === 'SUSPENDED').length,
  }
  const rows = tenants.filter((row) => {
    if (filter === 'awaiting') return awaitingAdmin(row, db)
    if (filter) return row.status === filter
    return true
  })
  const attention = tenants.flatMap((tenant) => {
    const invitation = db.collections.invitations.find((row) => row.tenantId === tenant.id)
    if (invitation?.status === 'EXPIRED') return [{ id: tenant.id, text: `${tenant.title}: invitation expired` }]
    if (tenant.status === 'PROVISIONING' && invitation?.status === 'INVITED') return [{ id: tenant.id, text: `${tenant.title}: waiting for first administrator` }]
    return []
  })
  const setFilter = (value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set('lifecycle', value)
    else next.delete('lifecycle')
    setParams(next)
  }
  return (
    <div className="tenant-portfolio">
      <div className="page-heading">
        <div>
          <Typography.Title level={3} style={{ marginBottom: 4 }}>Tenant portfolio</Typography.Title>
          <Typography.Paragraph type="secondary">{scenario === 'clean' ? 'Clean onboarding scenario. Harborline demo data is not loaded.' : 'Harborline demo tenants remain available. Register customer starts a separate onboarding record.'}</Typography.Paragraph>
        </div>
        <Space wrap>
          {scenario === 'harborline' ? <Link to="/m/tenants/new">Provision tenant</Link> : null}
          <Button type="primary" onClick={() => navigate('/m/tenants/register')}>Register customer</Button>
        </Space>
      </div>
      <div className="count-row">
        {[
          ['PROVISIONING', 'Provisioning', counts.provisioning],
          ['awaiting', 'Awaiting first administrator', counts.awaiting],
          ['ACTIVE', 'Active', counts.active],
          ['SUSPENDED', 'Suspended', counts.suspended],
        ].map(([key, label, value]) => (
          <button key={key} type="button" className={filter === key ? 'count-chip active' : 'count-chip'} onClick={() => setFilter(filter === key ? '' : String(key))}>
            <span>{label}</span>
            <strong>{value}</strong>
          </button>
        ))}
      </div>
      <div className="portfolio-layout">
        <Card className="portfolio-table" title="Tenants">
          {rows.length === 0 ? <Empty description="No tenants in this view." /> : (
            <Table
              rowKey="id"
              dataSource={rows}
              pagination={false}
              scroll={{ x: 860 }}
              onRow={(row) => ({ onClick: () => navigate(`/m/tenants/${row.id}`) })}
              columns={[
                { title: 'Customer', dataIndex: 'title' },
                { title: 'Tenant ID', dataIndex: 'ref' },
                { title: 'Plan', render: (_, row) => db.collections.plans.find((plan) => plan.id === row.planId)?.title ?? 'None' },
                { title: 'Administrator', render: (_, row) => String(row.firstAdminEmail ?? row.contactEmail ?? '—') },
                { title: 'Invitation', render: (_, row) => String(row.invitationState ?? '—') },
                { title: 'Lifecycle', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
                { title: 'Last event', render: (_, row) => String(row.lastEvent ?? 'Seeded demo record') },
                { title: 'Next action', render: (_, row) => String(row.nextAction ?? 'Open tenant') },
              ]}
            />
          )}
        </Card>
        <Card className="attention-panel" title="Needs attention">
          {attention.length === 0 ? <Typography.Text type="secondary">No delayed invitations or setup failures.</Typography.Text> : attention.map((item) => (
            <div key={item.id}><Link to={`/m/tenants/${item.id}`}>{item.text}</Link></div>
          ))}
        </Card>
      </div>
    </div>
  )
}

type Draft = { customerName: string; primaryContact: string; adminEmail: string; planId?: string; moduleRefs: string[] }

export function RegisterCustomerPage() {
  const { actor } = useActor()
  const { db, error } = useDb()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [idempotencyKey] = useState(() => `reg-${Date.now()}`)
  const [draft, setDraft] = useState<Draft>({ customerName: '', primaryContact: '', adminEmail: '', moduleRefs: [] })
  const [formError, setFormError] = useState<string | null>(null)
  if (!actorHas(actor, 'platform.tenant.manage')) return <Alert type="warning" title="Access denied" description="Only a platform administrator can register a customer." />
  if (error) return <Alert type="error" title={error} />
  if (!db) return <Card loading />
  const published = db.collections.catalogModules.filter((row) => row.status === 'PUBLISHED')
  const unavailable = db.collections.catalogModules.filter((row) => row.status !== 'PUBLISHED')
  const missingShared = draft.moduleRefs.some((ref) => ref.startsWith('MOD-00')) ? SHARED_SERVICE_REFS.filter((ref) => !draft.moduleRefs.includes(ref)) : []
  const summary = (
    <Card title="Order summary" className="order-summary">
      <p><strong>Customer:</strong> {draft.customerName || 'Not entered'}</p>
      <p><strong>First administrator:</strong> {draft.adminEmail || 'Not entered'}</p>
      <p><strong>Plan:</strong> {db.collections.plans.find((plan) => plan.id === draft.planId)?.title ?? 'None selected'}</p>
      <p><strong>Modules:</strong> {draft.moduleRefs.length ? draft.moduleRefs.join(', ') : 'None selected'}</p>
      <p><strong>Shared services:</strong> {missingShared.length ? `Missing ${missingShared.join(', ')}` : draft.moduleRefs.length ? 'Included where required' : 'Not yet selected'}</p>
      <Typography.Text type="secondary">A plan never activates a module.</Typography.Text>
    </Card>
  )
  const cancel = () => {
    const dirty = Boolean(draft.customerName || draft.primaryContact || draft.adminEmail || draft.moduleRefs.length)
    if (!dirty) {
      navigate('/m/tenants')
      return
    }
    Modal.confirm({
      title: 'Discard this registration?',
      content: 'Cancel discards the values entered on this form.',
      okText: 'Discard',
      onOk: () => navigate('/m/tenants'),
    })
  }
  return (
    <div className="register-wizard">
      <Typography.Title level={3}>Register customer</Typography.Title>
      <Steps current={step} items={[{ title: 'Customer details' }, { title: 'Entitlements' }, { title: 'Review' }]} />
      <Collapse className="mobile-summary" items={[{ key: 'summary', label: 'Order summary', children: summary }]} />
      <div className="wizard-layout">
        <Card>
          {formError ? <Alert type="error" title={formError} style={{ marginBottom: 12 }} /> : null}
          {step === 0 ? (
            <SchemaForm
              schema={{
                ...FORMS.tenant,
                sections: [{
                  key: 'customer',
                  title: 'Customer details',
                  fields: [
                    { name: 'customerName', label: 'Customer name', type: 'text', rules: [{ required: true }] },
                    { name: 'primaryContact', label: 'Primary contact', type: 'text', rules: [{ required: true }] },
                    { name: 'adminEmail', label: 'First administrator email', type: 'email', rules: [{ required: true }] },
                    { name: 'planId', label: 'Plan reference', type: 'select', options: db.collections.plans.map((plan) => ({ label: `${plan.ref} · ${plan.title}`, value: plan.id })) },
                  ],
                }],
              }}
              initialValues={draft}
              submitLabel="Continue"
              onCancel={cancel}
              onSubmit={(values) => {
                setDraft((current) => ({
                  ...current,
                  customerName: String(values.customerName ?? '').trim(),
                  primaryContact: String(values.primaryContact ?? '').trim(),
                  adminEmail: String(values.adminEmail ?? '').trim().toLowerCase(),
                  planId: values.planId ? String(values.planId) : undefined,
                }))
                setStep(1)
              }}
            />
          ) : null}
          {step === 1 ? (
            <Space orientation="vertical" style={{ width: '100%' }}>
              <Select
                mode="multiple"
                showSearch
                aria-label="Published modules"
                placeholder="Search published modules"
                style={{ width: '100%' }}
                value={draft.moduleRefs}
                onChange={(value) => setDraft((current) => ({ ...current, moduleRefs: value }))}
                options={published.map((row) => ({ value: row.ref, label: `${row.ref} · ${row.title}` }))}
              />
              {unavailable.map((row) => <Typography.Text key={row.id} type="secondary">{row.ref} is unavailable because it is not published.</Typography.Text>)}
              {missingShared.length ? <Alert type="warning" title={`Missing prerequisites: ${missingShared.join(', ')}`} /> : null}
              <Space>
                <Button onClick={() => setStep(0)}>Back</Button>
                <Button type="primary" onClick={() => setStep(2)}>Continue</Button>
              </Space>
            </Space>
          ) : null}
          {step === 2 ? (
            <Space orientation="vertical" style={{ width: '100%' }}>
              <Descriptions column={1} size="small" bordered>
                <Descriptions.Item label="Customer">{draft.customerName} <Button type="link" onClick={() => setStep(0)}>Edit</Button></Descriptions.Item>
                <Descriptions.Item label="Primary contact">{draft.primaryContact}</Descriptions.Item>
                <Descriptions.Item label="First administrator">{draft.adminEmail}</Descriptions.Item>
                <Descriptions.Item label="Modules">{draft.moduleRefs.join(', ') || 'None'} <Button type="link" onClick={() => setStep(1)}>Edit</Button></Descriptions.Item>
                <Descriptions.Item label="Service dependencies">{draft.moduleRefs.filter((ref) => SHARED_SERVICE_REFS.includes(ref)).join(', ') || 'None selected'}</Descriptions.Item>
              </Descriptions>
              <Space>
                <Button onClick={() => setStep(1)}>Back</Button>
                <Button type="primary" loading={saving} disabled={saving} onClick={async () => {
                  setSaving(true)
                  setFormError(null)
                  const result = await registerCustomer(actor, { ...draft, idempotencyKey })
                  setSaving(false)
                  if (!result.ok) {
                    setFormError(result.error.message)
                    return
                  }
                  message.success(`${result.data.ref} registered`)
                  navigate(`/m/tenants/${result.data.id}`)
                }}>Register customer</Button>
              </Space>
            </Space>
          ) : null}
        </Card>
        <div className="desktop-summary">{summary}</div>
      </div>
      <div className="wizard-footer">
        <Button onClick={() => (step === 0 ? cancel() : setStep(step - 1))}>{step === 0 ? 'Cancel' : 'Back'}</Button>
        {step === 1 ? <Button type="primary" onClick={() => setStep(2)}>Continue</Button> : null}
      </div>
    </div>
  )
}

export function SaasTenantDetail({ id }: { id: string }) {
  const { db } = useDb()
  const tenant = db?.collections.tenants.find((row) => row.id === id)
  if (!db) return <Card loading />
  if (!tenant || tenant.lifecycleModel !== 'SAAS') return null
  return <TenantLifecycleDetail tenant={tenant} db={db} />
}

function TenantLifecycleDetail({ tenant, db }: { tenant: DemoRecord; db: DemoDb }) {
  const { actor } = useActor()
  const navigate = useNavigate()
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === tenant.id && row.status === 'RECORDED')
  const admin = db.collections.tenantAdmins.find((row) => row.tenantId === tenant.id)
  const invitation = db.collections.invitations.find((row) => row.tenantId === tenant.id)
  const history = db.collections.auditEvents.filter((row) => row.targetId === tenant.id)
  const modules = Array.isArray(entitlement?.moduleRefs) ? entitlement.moduleRefs.map(String) : []
  const activeModules = Array.isArray(entitlement?.businessModulesActive) ? entitlement.businessModulesActive.map(String) : []
  const milestones = [
    { label: 'Customer registered', state: 'complete', owner: 'Platform administrator', href: `/m/tenants/${tenant.id}` },
    { label: 'First administrator invited', state: invitation ? 'complete' : 'pending', owner: 'Platform administrator', href: '/platform/invitations' },
    { label: 'First administrator active', state: admin?.status === 'ACTIVE' ? 'complete' : invitation?.status === 'EXPIRED' ? 'blocked' : 'pending', owner: 'First administrator', href: invitation?.token ? `/invite/${invitation.token}` : '/sign-in' },
    { label: 'Tenant active', state: tenant.status === 'ACTIVE' ? 'complete' : admin?.status === 'ACTIVE' ? 'pending' : 'blocked', owner: 'Platform administrator', href: `/m/tenants/${tenant.id}` },
    { label: 'Company setup', state: tenant.status === 'ACTIVE' ? 'pending' : 'blocked', owner: 'First administrator', href: '/company' },
  ]
  const run = async (work: () => { ok: boolean; error?: { message: string } }, success: string) => {
    const result = await work()
    if (!result.ok) message.error(result.error?.message ?? 'The action failed.')
    else message.success(success)
  }
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      {tenant.status === 'PROVISIONING' ? <Alert type="info" showIcon title={String(tenant.nextAction)} description="The tenant stays in Provisioning until the first administrator is Active and a platform administrator activates it." /> : null}
      <div className="page-heading">
        <div>
          <Typography.Title level={3} style={{ marginBottom: 4 }}>{tenant.title}</Typography.Title>
          <Typography.Text>{tenant.ref} · </Typography.Text>
          <StatusTag value={tenant.status} />
        </div>
        <Space wrap>
          {tenant.status === 'PROVISIONING' && admin?.status === 'ACTIVE' ? (
            <Button type="primary" onClick={() => Modal.confirm({
              title: 'Activate tenant?',
              content: 'Proposed required setup: the first administrator account is Active. Company profile, business, and workspace activation are not required for this transition. This reading is Proposed.',
              okText: 'Activate tenant',
              onOk: () => run(() => activateTenant(actor, tenant.id, tenant.version), 'Tenant activated'),
            })}>Activate tenant</Button>
          ) : null}
          {invitation && invitation.status !== 'CONSUMED' ? <Button onClick={() => run(() => resendInvitation(actor, tenant.id), 'Invitation resent')}>Resend invitation</Button> : null}
          {invitation && invitation.status === 'INVITED' ? <Button onClick={() => run(() => expireInvitationFixture(actor, tenant.id), 'Expiry fixture applied')}>Apply expiry fixture</Button> : null}
          {invitation && (invitation.status === 'INVITED' || invitation.status === 'EXPIRED') && admin?.status !== 'ACTIVE' ? <Button danger onClick={() => run(() => revokeInvitation(actor, tenant.id), 'Invitation revoked')}>Revoke invitation</Button> : null}
          {tenant.status === 'ACTIVE' ? <Button danger onClick={() => {
            let reason = ''
            Modal.confirm({
              title: 'Suspend tenant?',
              content: <Input aria-label="Suspend reason" placeholder="Reason" onChange={(event) => { reason = event.target.value }} />,
              okText: 'Suspend',
              okButtonProps: { danger: true },
              onOk: () => run(() => suspendTenant(actor, tenant.id, tenant.version, reason), 'Tenant suspended'),
            })
          }}>Suspend</Button> : null}
          {tenant.status === 'SUSPENDED' ? <Button onClick={() => run(() => restoreTenant(actor, tenant.id, tenant.version), 'Tenant restored')}>Restore</Button> : null}
          <Button onClick={() => navigate('/m/tenants')}>Back to portfolio</Button>
        </Space>
      </div>
      <Alert type="warning" showIcon title="Terminal deactivation is unresolved" description="Retire is specified on the tenant lifecycle screen, but this batch does not treat terminal deactivation as an approved action." />
      <Tabs items={[
        {
          key: 'overview',
          label: 'Overview',
          children: (
            <Space orientation="vertical" style={{ width: '100%' }}>
              <Descriptions bordered size="small" column={1}>
                <Descriptions.Item label="Customer">{tenant.title}</Descriptions.Item>
                <Descriptions.Item label="Primary contact">{String(tenant.primaryContact ?? '—')}</Descriptions.Item>
                <Descriptions.Item label="First administrator">{String(tenant.firstAdminEmail ?? '—')}</Descriptions.Item>
                <Descriptions.Item label="Administrator state">{String(tenant.administratorState ?? '—')}</Descriptions.Item>
                <Descriptions.Item label="Next required action">{String(tenant.nextAction ?? '—')}</Descriptions.Item>
                <Descriptions.Item label="Business modules active">{activeModules.length}</Descriptions.Item>
              </Descriptions>
              <Card title="Milestones">
                {milestones.map((item) => (
                  <div key={item.label} className="milestone">
                    <StatusTag value={item.state === 'complete' ? 'ACTIVE' : item.state === 'blocked' ? 'BLOCKED' : 'PENDING'} />
                    <span>{item.label}</span>
                    <Typography.Text type="secondary">{item.owner}</Typography.Text>
                    <Link to={item.href}>Open</Link>
                  </div>
                ))}
              </Card>
            </Space>
          ),
        },
        {
          key: 'entitlements',
          label: 'Entitlements',
          children: (
            <Space orientation="vertical" style={{ width: '100%' }}>
              <Typography.Paragraph>Entitled modules: {modules.join(', ') || 'None'}. None of these modules is active.</Typography.Paragraph>
              <GrantForm tenantId={tenant.id} published={db.collections.catalogModules.filter((row) => row.status === 'PUBLISHED' && !modules.includes(String(row.ref)))} />
              <Button onClick={() => run(() => withdrawEntitlement(actor, tenant.id, modules[0] ?? '', 'Review withdrawal'), 'Withdrawal recorded')}>Withdraw selected module</Button>
            </Space>
          ),
        },
        {
          key: 'admins',
          label: 'Administrators',
          children: admin ? <Descriptions bordered size="small" column={1}>
            <Descriptions.Item label="Name">{String(admin.displayName)}</Descriptions.Item>
            <Descriptions.Item label="Email">{String(admin.email)}</Descriptions.Item>
            <Descriptions.Item label="State">{admin.status}</Descriptions.Item>
            <Descriptions.Item label="Setup permissions">{Array.isArray(admin.permissions) && admin.permissions.length ? admin.permissions.join(', ') : 'Granted after acceptance'}</Descriptions.Item>
          </Descriptions> : <Empty description="No administrator yet." />,
        },
        {
          key: 'history',
          label: 'History',
          children: history.length ? <Timeline items={history.map((event) => ({ content: `${String(event.occurredAt)} · ${String(event.actorName)} · ${String(event.action)} · ${String(event.detail ?? event.title)}` }))} /> : <Empty description="No audit events yet." />,
        },
      ]} />
    </Space>
  )
}

function GrantForm({ tenantId, published }: { tenantId: string; published: DemoRecord[] }) {
  const { actor } = useActor()
  const [moduleRef, setModuleRef] = useState<string>()
  const [reason, setReason] = useState('')
  return (
    <Space wrap>
      <Select aria-label="Module to entitle" placeholder="Published module" style={{ minWidth: 220 }} value={moduleRef} onChange={setModuleRef} options={published.map((row) => ({ value: String(row.ref), label: `${row.ref} · ${row.title}` }))} />
      <Input aria-label="Grant reason" placeholder="Reason" value={reason} onChange={(event) => setReason(event.target.value)} />
      <Button disabled={!moduleRef} onClick={async () => {
        const result = await grantEntitlement(actor, tenantId, moduleRef ?? '', new Date().toISOString(), reason)
        if (!result.ok) message.error(result.error.message)
        else message.success('Module entitled. It is not active.')
      }}>Grant module</Button>
    </Space>
  )
}

export function InvitationInboxPage() {
  const { actor } = useActor()
  const { db, error } = useDb()
  if (error) return <Alert type="error" title={error} />
  if (!db) return <Card loading />
  const rows = actor.id === 'system_super_admin' ? db.collections.invitations : db.collections.invitations.filter((row) => row.kind === 'OPERATIONAL' && row.companyId === actor.companyId)
  return (
    <Card title="Simulated invitation inbox">
      <Typography.Paragraph>These links stay in this browser. Nothing is emailed.</Typography.Paragraph>
      {rows.length === 0 ? <Empty description="No invitations in this scenario." /> : rows.map((row) => (
        <div key={row.id} className="milestone">
          <span>{row.title}</span>
          <StatusTag value={row.status} />
          {row.status === 'INVITED' && row.token ? <Link to={`/invite/${String(row.token)}`}>Open simulated invitation</Link> : <Typography.Text type="secondary">Link unavailable</Typography.Text>}
        </div>
      ))}
    </Card>
  )
}
