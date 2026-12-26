import { Alert, Button, Card, Col, Row, Statistic, Typography, message } from 'antd'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/AppContext'
import { SchemaForm } from '../engines/SchemaForm'
import { FORMS } from '../metadata/forms'
import { getRecord, listAll, transitionRecord, updateRecord } from '../store/api'
import { StatusTag } from '../components/StatusTag'

export function CompanySetupPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'core.tenant.configure') || !actor.companyId) {
    return <Alert type="warning" showIcon message="Access denied" description="Company setup is available to the Company Admin." />
  }
  const current = getRecord(actor, 'companies', actor.companyId)
  if (!current.ok) return <Alert type="error" message={current.error.message} />
  return (
    <Card>
      <Typography.Title level={3}>Company setup</Typography.Title>
      <Typography.Paragraph type="secondary">Harborline Hospitality Group operating defaults. Site timezones are maintained on each property.</Typography.Paragraph>
      <SchemaForm
        schema={FORMS.company}
        initialValues={current.data}
        submitLabel="Save company"
        onSubmit={(values) => {
          const result = updateRecord(actor, 'companies', current.data.id, 'core.tenant.configure', values, current.data.version)
          if (!result.ok) return result.error.fields ?? { form: result.error.message }
          message.success('Company setup saved')
        }}
      />
    </Card>
  )
}

export function ModuleConfigPage() {
  const { actor, revision } = useActor()
  void revision
  if (!actorHas(actor, 'core.module.configure')) {
    return <Alert type="warning" showIcon message="Access denied" description="Module configuration is limited to the Company Admin." />
  }
  const rows = listAll(actor, 'moduleConfigs')
  return (
    <div>
      <Typography.Title level={3}>Module configuration</Typography.Title>
      <Typography.Paragraph>
        Entitlement comes from the subscription plan. Activation is a company switch. Membership decides who can open the module. Permission decides which actions those members can take. These four controls stay separate.
      </Typography.Paragraph>
      <Row gutter={[16, 16]}>
        {rows.map((row) => (
          <Col xs={24} md={12} key={row.id}>
            <Card title={row.title} extra={<StatusTag value={row.status} />}>
              <p><strong>Entitled:</strong> {row.entitled ? 'Yes, included on the Enterprise plan' : 'No'}</p>
              <p><strong>Activated:</strong> {row.activated ? 'Yes' : 'No'}</p>
              <p><strong>Membership:</strong> {Array.isArray(row.membershipRoleIds) ? row.membershipRoleIds.join(', ') : '—'}</p>
              <p><strong>Permission:</strong> Role permissions remain on the Roles page. This switch does not grant actions.</p>
              <Button
                type={row.status === 'ACTIVE' ? 'default' : 'primary'}
                danger={row.status === 'ACTIVE'}
                onClick={() => {
                  const action = row.status === 'ACTIVE' ? 'deactivate' : 'activate'
                  const comment = action === 'deactivate' ? 'Deactivated from module configuration.' : undefined
                  const result = transitionRecord(actor, 'moduleConfigs', row.id, action, { comment, expectedVersion: row.version })
                  if (!result.ok) message.error(result.error.message)
                  else message.success(`${row.title} is now ${result.data.status}`)
                }}
              >
                {row.status === 'ACTIVE' ? 'Deactivate module' : 'Activate module'}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export function ReportsPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'report.company.view') && actor.id !== 'system_super_admin') {
    return <Alert type="warning" showIcon message="Access denied" description="Company reports are available to the Company Admin." />
  }
  const employees = listAll(actor, 'employees')
  const users = listAll(actor, 'users')
  const approvals = listAll(actor, 'approvals')
  const workOrders = listAll(actor, 'workOrders')
  const sites = listAll(actor, 'sites')
  return (
    <div>
      <Typography.Title level={3}>Company reports</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}><Card><Statistic title="Sites" value={sites.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Employees" value={employees.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Active users" value={users.filter((item) => item.status === 'ACTIVE').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Pending approvals" value={approvals.filter((item) => item.status === 'PENDING').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Open work orders" value={workOrders.filter((item) => !['CLOSED'].includes(item.status)).length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Employees on leave" value={employees.filter((item) => item.status === 'ON_LEAVE').length} /></Card></Col>
      </Row>
    </div>
  )
}
