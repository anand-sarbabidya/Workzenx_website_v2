import { Card, Col, List, Row, Statistic, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useActor } from '../context/AppContext'
import { listAll } from '../store/api'
import type { Actor } from '../types/domain'

export function DashboardPage() {
  const { actor, revision } = useActor()
  void revision
  const widgets = widgetsFor(actor)
  return (
    <div>
      <Typography.Title level={3} style={{ marginBottom: 4 }}>{actor.title} dashboard</Typography.Title>
      <Typography.Paragraph type="secondary">{actor.purpose}. Scope: {actor.scope} — {actor.scopeMeaning}.</Typography.Paragraph>
      <Row gutter={[16, 16]}>
        {widgets.map((widget) => (
          <Col xs={12} md={8} xl={6} key={widget.label}>
            <Link to={widget.path}>
              <Card hoverable>
                <Statistic title={widget.label} value={widget.value} />
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={14}>
          <Card title={chartTitle(actor)}>
            <div style={{ height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={chartData(actor)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0F6E6B" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="Needs attention">
            <List
              dataSource={attention(actor)}
              locale={{ emptyText: 'No exceptions in your current scope.' }}
              renderItem={(item) => (
                <List.Item>
                  <Link to={item.path}>{item.label}</Link>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

function widgetsFor(actor: Actor): Array<{ label: string; value: number; path: string }> {
  if (actor.id === 'system_super_admin') {
    const tenants = listAll(actor, 'tenants')
    const subs = listAll(actor, 'subscriptions')
    const catalog = listAll(actor, 'catalogModules')
    const health = listAll(actor, 'healthServices')
    const events = listAll(actor, 'integrationEvents')
    const security = listAll(actor, 'securityEvents')
    return [
      { label: 'Tenants by status', value: tenants.length, path: '/m/tenants' },
      { label: 'Active subscriptions', value: subs.filter((item) => item.status === 'ACTIVE').length, path: '/m/plans' },
      { label: 'Published modules', value: catalog.filter((item) => item.status === 'PUBLISHED').length, path: '/m/catalogModules' },
      { label: 'Unhealthy services', value: health.filter((item) => item.status !== 'HEALTHY').length, path: '/m/healthServices' },
      { label: 'Integration failures', value: events.filter((item) => item.status === 'FAILED' || item.status === 'RETRYING').length, path: '/m/integrationEvents' },
      { label: 'Open security alerts', value: security.filter((item) => item.status === 'OPEN').length, path: '/m/auditEvents' },
    ]
  }
  if (actor.id === 'company_admin') {
    return [
      { label: 'Sites / properties', value: listAll(actor, 'sites').length, path: '/m/sites' },
      { label: 'Active users', value: listAll(actor, 'users').filter((item) => item.status === 'ACTIVE').length, path: '/m/users' },
      { label: 'Employees', value: listAll(actor, 'employees').length, path: '/m/employees' },
      { label: 'Enabled modules', value: listAll(actor, 'moduleConfigs').filter((item) => item.status === 'ACTIVE').length, path: '/modules' },
      { label: 'Pending approvals', value: listAll(actor, 'approvals').filter((item) => item.status === 'PENDING').length, path: '/m/approvals' },
      { label: 'Integration exceptions', value: listAll(actor, 'integrations').filter((item) => item.status !== 'HEALTHY').length, path: '/m/integrations' },
      { label: 'Audit exceptions', value: listAll(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length, path: '/m/auditEvents' },
    ]
  }
  const tasks = safe(actor, 'tasks')
  const approvals = safe(actor, 'approvals')
  const work = safe(actor, 'workOrders')
  const hk = safe(actor, 'housekeepingAssignments')
  const requests = safe(actor, 'serviceRequests')
  if (actor.id === 'housekeeping_supervisor' || actor.id === 'housekeeping_staff') {
    const rooms = safe(actor, 'rooms')
    return [
      { label: 'Dirty', value: rooms.filter((item) => item.status === 'DIRTY').length, path: '/m/rooms' },
      { label: 'Assigned', value: hk.filter((item) => item.status === 'ASSIGNED').length, path: '/m/housekeepingAssignments' },
      { label: 'Cleaning', value: hk.filter((item) => item.status === 'IN_PROGRESS').length, path: '/m/housekeepingAssignments' },
      { label: 'Pending inspection', value: hk.filter((item) => item.status === 'PENDING_INSPECTION').length, path: '/m/housekeepingAssignments' },
      { label: 'Ready', value: rooms.filter((item) => item.status === 'READY').length, path: '/m/rooms' },
    ]
  }
  if (actor.id === 'facility_technician' || actor.id === 'facility_supervisor') {
    return [
      { label: 'New requests', value: requests.filter((item) => item.status === 'NEW').length, path: '/m/serviceRequests' },
      { label: 'Open work orders', value: work.filter((item) => item.status !== 'CLOSED').length, path: '/m/workOrders' },
      { label: 'Critical', value: work.filter((item) => item.priority === 'CRITICAL' && item.status !== 'CLOSED').length, path: '/m/workOrders' },
      { label: 'Pending verification', value: work.filter((item) => item.status === 'PENDING_VERIFICATION').length, path: '/m/workOrders' },
      { label: 'On hold', value: work.filter((item) => item.status === 'ON_HOLD').length, path: '/m/workOrders' },
    ]
  }
  if (actor.id === 'integration_admin') {
    const integrations = safe(actor, 'integrations')
    return [
      { label: 'Connected systems', value: integrations.length, path: '/m/integrations' },
      { label: 'Healthy', value: integrations.filter((item) => item.status === 'HEALTHY').length, path: '/m/integrations' },
      { label: 'Warning or error', value: integrations.filter((item) => item.status !== 'HEALTHY').length, path: '/m/integrations' },
      { label: 'Failed events', value: safe(actor, 'integrationEvents').filter((item) => item.status === 'FAILED').length, path: '/m/integrationEvents' },
    ]
  }
  if (actor.id === 'security_admin') {
    return [
      { label: 'Active sessions', value: safe(actor, 'sessions').filter((item) => item.status === 'ACTIVE').length, path: '/m/sessions' },
      { label: 'Registered devices', value: safe(actor, 'devices').length, path: '/m/devices' },
      { label: 'Denied actions', value: safe(actor, 'deniedActions').length, path: '/m/deniedActions' },
      { label: 'Security events', value: safe(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length, path: '/m/securityEvents' },
      { label: 'Sync conflicts', value: safe(actor, 'syncConflicts').filter((item) => item.status === 'OPEN').length, path: '/m/syncConflicts' },
    ]
  }
  if (actor.id === 'approver') {
    return [
      { label: 'Pending decisions', value: approvals.filter((item) => item.status === 'PENDING').length, path: '/m/approvals' },
      { label: 'Approved', value: approvals.filter((item) => item.status === 'APPROVED').length, path: '/m/approvals' },
      { label: 'Rejected', value: approvals.filter((item) => item.status === 'REJECTED').length, path: '/m/approvals' },
    ]
  }
  if (actor.id === 'hr_admin') {
    const employees = safe(actor, 'employees')
    return [
      { label: 'Active headcount', value: employees.filter((item) => item.status === 'ACTIVE').length, path: '/m/employees' },
      { label: 'On leave', value: employees.filter((item) => item.status === 'ON_LEAVE').length, path: '/m/employees' },
      { label: 'Pending', value: employees.filter((item) => item.status === 'PENDING').length, path: '/m/employees' },
    ]
  }
  return [
    { label: 'Open tasks', value: tasks.filter((item) => item.status !== 'DONE').length, path: '/m/tasks' },
    { label: 'Overdue', value: tasks.filter((item) => item.status === 'OVERDUE').length, path: '/m/tasks' },
    { label: 'Pending approvals', value: approvals.filter((item) => item.status === 'PENDING').length, path: '/m/approvals' },
    { label: 'Meetings', value: safe(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').length, path: '/m/meetings' },
  ]
}

function chartTitle(actor: Actor): string {
  if (actor.id === 'system_super_admin') return 'Tenants by status'
  if (actor.id === 'company_admin') return 'Users by status'
  return 'Work by status'
}

function chartData(actor: Actor): Array<{ name: string; value: number }> {
  const rows = actor.id === 'system_super_admin'
    ? listAll(actor, 'tenants')
    : actor.id === 'company_admin'
      ? listAll(actor, 'users')
      : [...safe(actor, 'tasks'), ...safe(actor, 'workOrders'), ...safe(actor, 'housekeepingAssignments'), ...safe(actor, 'approvals')]
  const counts = new Map<string, number>()
  rows.forEach((row) => counts.set(row.status, (counts.get(row.status) ?? 0) + 1))
  return [...counts.entries()].map(([name, value]) => ({ name, value }))
}

function attention(actor: Actor): Array<{ label: string; path: string }> {
  if (actor.id === 'system_super_admin') {
    return listAll(actor, 'healthServices').filter((item) => item.status !== 'HEALTHY').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/healthServices/${item.id}` }))
  }
  if (actor.id === 'company_admin') {
    return [
      ...listAll(actor, 'users').filter((item) => item.status === 'INVITED' || item.status === 'CREATED').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/users/${item.id}` })),
      ...listAll(actor, 'integrations').filter((item) => item.status !== 'HEALTHY').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/integrations/${item.id}` })),
    ]
  }
  return [...safe(actor, 'workOrders'), ...safe(actor, 'tasks'), ...safe(actor, 'approvals')]
    .filter((item) => ['OVERDUE', 'CRITICAL', 'PENDING', 'NEW', 'ON_HOLD'].includes(item.status) || item.priority === 'CRITICAL')
    .slice(0, 6)
    .map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/${collectionOf(item)}/${item.id}` }))
}

function collectionOf(item: { ref: string }): string {
  if (item.ref.startsWith('WO')) return 'workOrders'
  if (item.ref.startsWith('APR')) return 'approvals'
  if (item.ref.startsWith('TSK')) return 'tasks'
  return 'tasks'
}

function safe(actor: Actor, collection: Parameters<typeof listAll>[1]) {
  return listAll(actor, collection)
}
