import { Alert, Button, Card, Col, Modal, Row, Skeleton, Statistic, Typography } from 'antd'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { useQueryFilter } from '../hooks/useQueryFilter'
import { useState } from 'react'
import type { DemoRecord } from '../types/domain'
import { SchemaForm } from '../engines/SchemaForm'
import { useApiResult } from '../hooks/useApi'
import { FORMS } from '../metadata/forms'
import { getRecord, listAll, readDb, readOfflineQueue, transitionRecord, updateRecord } from '../services/api'
import { StatusTag } from '../components/StatusTag'
import { message } from '../ui/message'
import { TenantCompanySetupPage } from './OrganizationPages'
import { Link } from 'react-router-dom'
import { activeComparison } from '../store/workspace'
import { resolveCatalogId } from '../data/solutionCatalog'

export function CompanySetupPage() {
  const { actor, revision } = useActor()
  const current = useApiResult(() => actor.companyId ? getRecord(actor, 'companies', actor.companyId) : Promise.resolve({ ok: false as const, error: { status: 403 as const, message: 'No company is linked to this actor.' } }), [actor.id, revision])
  if (actor.id === 'first_admin' && actorHas(actor, 'core.tenant.configure')) {
    return <TenantCompanySetupPage />
  }
  if (!actorHas(actor, 'core.tenant.configure') || !actor.companyId) {
    return <Alert type="warning" showIcon title="Access denied" description="Company setup is available to the Company Admin." />
  }
  if (current.loading) return <Skeleton active />
  if (!current.data) return <Alert type={current.status === 403 ? 'warning' : 'error'} title={current.error ?? 'Company record could not be loaded.'} />
  const company = current.data
  return (
    <Card>
      <Typography.Title level={3}>Company setup</Typography.Title>
      <Typography.Paragraph type="secondary">{String(company.tradeName ?? company.title)} operating defaults. Site timezones are maintained on each property.</Typography.Paragraph>
      <SchemaForm
        schema={FORMS.company}
        initialValues={company}
        submitLabel="Save company"
        onSubmit={async (values) => {
          const result = await updateRecord(actor, 'companies', company.id, 'core.tenant.configure', values, company.version)
          if (!result.ok) return result.error.fields ?? { form: result.error.message }
          message.success('Company setup saved')
        }}
      />
    </Card>
  )
}

export function ModuleConfigPage() {
  const { actor, revision } = useActor()
  const [pending, setPending] = useState<DemoRecord | null>(null)
  const statuses = useQueryFilter('status')
  const rows = useApiResult(() => listAll(actor, 'moduleConfigs'), [actor.id, revision])
  const snapshot = useApiResult(() => readDb(), [revision])
  if (!actorHas(actor, 'core.module.configure')) {
    return <Alert type="warning" showIcon title="Access denied" description="Module configuration is limited to the Company Admin." />
  }
  if (rows.loading || snapshot.loading) return <Skeleton active />
  if (rows.status === 403) return <Alert type="warning" showIcon title="Access denied" description={rows.error} />
  const modules = (rows.data ?? []).filter((row) => statuses.length === 0 || statuses.includes(row.status))
  const roles = snapshot.data?.collections.roles ?? []
  const unresolved = (snapshot.data?.collections.moduleConfigs ?? []).flatMap((row) => {
    const resolved = resolveCatalogId(String(row.moduleKey ?? ''))
    return resolved.unresolved ? [`${row.title} has no reviewed catalog identifier and stays unresolved as ${resolved.id}`] : []
  })
  return (
    <div>
      <Typography.Title level={3}>Module configuration</Typography.Title>
      <Typography.Paragraph>
        <Link to="/solution"><Button>Configure solution</Button></Link>
      </Typography.Paragraph>
      <Typography.Paragraph>
        Active comparison: {activeComparison(actor).join(', ') || 'No active modules'}. A saved draft does not change these live switches.
      </Typography.Paragraph>
      {unresolved.length ? <Alert type="warning" showIcon title="Unresolved catalog entries" description={unresolved.join('. ')} style={{ marginBottom: 16 }} /> : null}
      <Typography.Paragraph>
        Entitlement comes from the subscription plan. Activation is a company switch. Membership decides who can open the module. Permission decides which actions those members can take. These four controls stay separate.
      </Typography.Paragraph>
      {modules.length === 0 ? <Typography.Text type="secondary">No modules are configured for this company.</Typography.Text> : null}
      <Row gutter={[16, 16]}>
        {modules.map((row) => (
          <Col xs={24} md={12} key={row.id}>
            <Card title={row.title} extra={<StatusTag value={row.status} />}>
              <p><strong>Entitled:</strong> {row.entitled ? 'Yes, included on the Enterprise plan' : 'No'}</p>
              <p><strong>Activated:</strong> {row.activated ? 'Yes' : 'No'}</p>
              <p><strong>Membership:</strong> {Array.isArray(row.membershipRoleIds) ? row.membershipRoleIds.map((id) => {
                const role = roles.find((item) => item.id === id)
                return role ? `${role.ref} · ${role.title}` : 'Role removed'
              }).join(', ') : '—'}</p>
              <p><strong>Permission:</strong> Role permissions remain on the Roles page. This switch does not grant actions.</p>
              {row.status === 'ACTIVE' ? (
                <Button danger onClick={() => setPending(row)}>Deactivate module</Button>
              ) : (
                <Button
                  type="primary"
                  onClick={async () => {
                    const result = await transitionRecord(actor, 'moduleConfigs', row.id, 'activate', { expectedVersion: row.version })
                    if (!result.ok) message.error(result.error.message)
                    else message.success(`${row.title} is now ${result.data.status}`)
                  }}
                >
                  Activate module
                </Button>
              )}
            </Card>
          </Col>
        ))}
      </Row>
      <Modal
        open={Boolean(pending)}
        title="Deactivate this module?"
        okText="Confirm deactivation"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
        onCancel={() => setPending(null)}
        onOk={async () => {
          if (!pending) return
          const result = await transitionRecord(actor, 'moduleConfigs', pending.id, 'deactivate', { comment: 'Deactivated from module configuration.', expectedVersion: pending.version })
          setPending(null)
          if (!result.ok) message.error(result.error.message)
          else message.success(`${pending.title} is now ${result.data.status}`)
        }}
      >
        {pending?.moduleKey === 'attendance' ? (
          <div>
            <p>Business: Harborline</p>
            <p>Affected submodules: Clock events stops. Corrections stop with the module.</p>
            <p>Actions that stop: clock in, clock out, and new corrections.</p>
            <p>Outstanding sync items: {readOfflineQueue().filter((item) => item.kind === 'clock' && item.status === 'PENDING').length}</p>
            <p>Authorized attendance history stays readable.</p>
          </div>
        ) : <p>Users lose access to this module until it is activated again.</p>}
      </Modal>
    </div>
  )
}

export function ReportsPage() {
  const { actor, revision } = useActor()
  const employees = useApiResult(() => listAll(actor, 'employees'), [actor.id, revision])
  const users = useApiResult(() => listAll(actor, 'users'), [actor.id, revision])
  const approvals = useApiResult(() => listAll(actor, 'approvals'), [actor.id, revision])
  const workOrders = useApiResult(() => listAll(actor, 'workOrders'), [actor.id, revision])
  const sites = useApiResult(() => listAll(actor, 'sites'), [actor.id, revision])
  if (!actorHas(actor, 'report.company.view') && actor.id !== 'system_super_admin') {
    return <Alert type="warning" showIcon title="Access denied" description="Company reports are available to the Company Admin." />
  }
  if ([employees, users, approvals, workOrders, sites].some((item) => item.loading)) return <Skeleton active />
  const employeeRows = employees.data ?? []
  const userRows = users.data ?? []
  const approvalRows = approvals.data ?? []
  const workRows = workOrders.data ?? []
  const siteRows = sites.data ?? []
  return (
    <div>
      <Typography.Title level={3}>Company reports</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}><Card><Statistic title="Sites" value={siteRows.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Employees" value={employeeRows.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Active users" value={userRows.filter((item) => item.status === 'ACTIVE').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Pending approvals" value={approvalRows.filter((item) => item.status === 'PENDING').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Open work orders" value={workRows.filter((item) => !['CLOSED'].includes(item.status)).length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Employees on leave" value={employeeRows.filter((item) => item.status === 'ON_LEAVE').length} /></Card></Col>
      </Row>
    </div>
  )
}
