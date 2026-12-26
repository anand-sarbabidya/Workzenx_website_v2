import { Card, Col, Row, Space, Statistic, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useActor } from '../context/AppContext'
import { clockCached, listCached } from '../services/api'
import { queueCached, historyCached } from '../services/api'
import { todayWorkDate } from '../services/api'
import type { Actor } from '../types/domain'
import { RecordList } from '../components/RecordList'

export function DashboardPage() {
  const { actor, revision } = useActor()
  void revision
  const widgets = widgetsFor(actor)
  return (
    <div>
      <Typography.Title level={3} style={{ marginBottom: 4 }}>{actor.id === 'employee' ? 'My Day' : `${actor.title} dashboard`}</Typography.Title>
      <Typography.Paragraph type="secondary">{actor.purpose}. Scope: {actor.scope} — {actor.scopeMeaning}.</Typography.Paragraph>
      {actor.id === 'employee' ? <EmployeeDaySummary /> : null}
      {actor.id === 'integration_admin' ? <LastSyncNote /> : null}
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
            <RecordList
              dataSource={attention(actor)}
              emptyText={'No exceptions in your current scope.'}
              renderItem={(item) => (
                <RecordList.Item>
                  <Link to={item.path}>{item.label}</Link>
                </RecordList.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

function LastSyncNote() {
  const { actor, revision } = useActor()
  void revision
  const latest = safe(actor, 'integrations')
    .map((item) => String(item.lastSyncAt ?? ''))
    .filter(Boolean)
    .sort()
    .at(-1)
  return (
    <Typography.Paragraph>
      Last sync: <strong>{latest ? new Date(latest).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' }) : 'No sync recorded'} Asia/Dhaka</strong>
    </Typography.Paragraph>
  )
}

function EmployeeDaySummary() {
  const { actor, revision } = useActor()
  void revision
  const snapshot = clockCached(actor)
  const meetings = listCached(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').sort((a, b) => String(a.startsAt).localeCompare(String(b.startsAt)))
  return (
    <Card style={{ marginBottom: 16 }}>
      <Space wrap size="large">
        <span>Clock: <strong>{snapshot.state === 'OUT' ? 'Not clocked in' : snapshot.state === 'IN' ? 'Clocked in' : snapshot.state === 'BREAK' ? 'On break' : 'Clocked out'}</strong></span>
        <span>Shift: <strong>{snapshot.shift ? `${snapshot.shift.title} ${String(snapshot.shift.startTime)}–${String(snapshot.shift.endTime)}` : 'No shift rostered'}</strong></span>
        <span>Next meeting: <strong>{meetings[0] ? String(meetings[0].title) : 'None scheduled'}</strong></span>
        <Link to="/clock">Open clock</Link>
      </Space>
    </Card>
  )
}

function widgetsFor(actor: Actor): Array<{ label: string; value: number; path: string }> {
  if (actor.id === 'system_super_admin') {
    const tenants = listCached(actor, 'tenants')
    const subs = listCached(actor, 'subscriptions')
    const catalog = listCached(actor, 'catalogModules')
    const health = listCached(actor, 'healthServices')
    const events = listCached(actor, 'integrationEvents')
    const security = listCached(actor, 'securityEvents')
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
      { label: 'Sites / properties', value: listCached(actor, 'sites').length, path: '/m/sites' },
      { label: 'Active users', value: listCached(actor, 'users').filter((item) => item.status === 'ACTIVE').length, path: '/m/users' },
      { label: 'Employees', value: listCached(actor, 'employees').length, path: '/m/employees' },
      { label: 'Enabled modules', value: listCached(actor, 'moduleConfigs').filter((item) => item.status === 'ACTIVE').length, path: '/modules' },
      { label: 'Pending approvals', value: listCached(actor, 'approvals').filter((item) => item.status === 'PENDING').length, path: '/m/approvals' },
      { label: 'Integration exceptions', value: listCached(actor, 'integrations').filter((item) => item.status !== 'HEALTHY').length, path: '/m/integrations' },
      { label: 'Audit exceptions', value: listCached(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length, path: '/m/auditEvents' },
    ]
  }
  const tasks = safe(actor, 'tasks')
  const approvals = safe(actor, 'approvals')
  const work = safe(actor, 'workOrders')
  const hk = safe(actor, 'housekeepingAssignments')
  const requests = safe(actor, 'serviceRequests')
  if (actor.id === 'housekeeping_staff') {
    const today = todayWorkDate()
    const now = new Date().toISOString()
    return [
      { label: 'Pending rooms', value: hk.filter((item) => ['ASSIGNED', 'ACCEPTED', 'IN_PROGRESS'].includes(item.status)).length, path: '/hk/rooms' },
      { label: 'Overdue / exceptions', value: hk.filter((item) => item.status !== 'READY' && item.slaDueAt && String(item.slaDueAt) < now).length, path: '/hk/rooms' },
      { label: 'Items requiring decision', value: hk.filter((item) => item.status === 'REWORK').length, path: '/hk/rooms' },
      { label: 'Completed today', value: hk.filter((item) => item.status === 'READY' && String(item.completedAt ?? item.updatedAt).slice(0, 10) === today).length, path: '/hk/rooms' },
      { label: 'Assigned workload', value: hk.filter((item) => item.status !== 'READY').length, path: '/hk/rooms' },
    ]
  }
  if (actor.id === 'housekeeping_supervisor') {
    const rooms = safe(actor, 'rooms')
    const done = hk.filter((item) => item.status === 'READY' && item.startedAt && item.completedAt)
    const avg = done.length ? Math.round(done.reduce((sum, item) => sum + (Date.parse(String(item.completedAt)) - Date.parse(String(item.startedAt))) / 60000, 0) / done.length) : 0
    return [
      { label: 'Dirty', value: rooms.filter((item) => item.status === 'DIRTY').length, path: '/hk/board' },
      { label: 'Assigned', value: rooms.filter((item) => item.status === 'ASSIGNED').length, path: '/hk/board' },
      { label: 'Cleaning', value: rooms.filter((item) => item.status === 'CLEANING').length, path: '/hk/board' },
      { label: 'Pending inspection', value: hk.filter((item) => item.status === 'PENDING_INSPECTION').length, path: '/hk/inspect' },
      { label: 'Rework', value: hk.filter((item) => item.status === 'REWORK').length, path: '/hk/inspect' },
      { label: 'Ready', value: rooms.filter((item) => item.status === 'READY').length, path: '/hk/board' },
      { label: 'DND / OOO', value: rooms.filter((item) => item.status === 'DND' || item.status === 'OOO').length, path: '/hk/board' },
      { label: 'Staff workload', value: hk.filter((item) => !['READY', 'CANCELLED'].includes(item.status)).length, path: '/hk/workload' },
      { label: 'Average turnaround (min)', value: avg, path: '/hk/reports' },
    ]
  }
  if (actor.id === 'facility_technician') {
    const today = todayWorkDate()
    const soon = new Date(Date.now() + 4 * 3600000).toISOString()
    const now = new Date().toISOString()
    return [
      { label: 'Assigned today', value: work.filter((item) => item.status === 'ASSIGNED').length, path: '/fac/work' },
      { label: 'Current work', value: work.filter((item) => ['ACCEPTED', 'ARRIVED', 'IN_PROGRESS'].includes(item.status)).length, path: '/fac/work' },
      { label: 'SLA due soon', value: work.filter((item) => item.status !== 'CLOSED' && item.slaDueAt && String(item.slaDueAt) <= soon && String(item.slaDueAt) >= now).length, path: '/fac/work' },
      { label: 'Pending parts', value: work.filter((item) => item.status === 'ON_HOLD').length, path: '/fac/work' },
      { label: 'Completed today', value: work.filter((item) => item.status === 'CLOSED' && String(item.updatedAt).slice(0, 10) === today).length, path: '/fac/work' },
    ]
  }
  if (actor.id === 'facility_supervisor') {
    const now = new Date().toISOString()
    return [
      { label: 'New requests', value: requests.filter((item) => item.status === 'NEW').length, path: '/fac/triage' },
      { label: 'Open work orders', value: work.filter((item) => item.status !== 'CLOSED').length, path: '/fac/dispatch' },
      { label: 'Critical', value: work.filter((item) => item.priority === 'CRITICAL' && item.status !== 'CLOSED').length, path: '/fac/dispatch' },
      { label: 'SLA risk', value: [...requests, ...work].filter((item) => item.slaDueAt && String(item.slaDueAt) < now && !['CLOSED', 'RESOLVED', 'REJECTED', 'CONVERTED'].includes(item.status)).length, path: '/fac/sla' },
      { label: 'Pending verification', value: work.filter((item) => item.status === 'PENDING_VERIFICATION').length, path: '/fac/verify' },
      { label: 'Technician workload', value: work.filter((item) => item.status !== 'CLOSED').length, path: '/fac/workload' },
      { label: 'PM due', value: safe(actor, 'pmPlans').filter((item) => item.status === 'DUE' || item.status === 'OVERDUE').length, path: '/m/pmPlans' },
      { label: 'Assets out of service', value: safe(actor, 'assets').filter((item) => item.status === 'OUT_OF_SERVICE').length, path: '/m/assets' },
    ]
  }
  if (actor.id === 'integration_admin') {
    const integrations = safe(actor, 'integrations')
    const events = safe(actor, 'integrationEvents')
    const today = todayWorkDate()
    return [
      { label: 'Connected systems', value: integrations.length, path: '/connect/apps' },
      { label: 'Healthy', value: integrations.filter((item) => item.status === 'HEALTHY').length, path: '/connect/apps' },
      { label: 'Warning', value: integrations.filter((item) => item.status === 'WARNING').length, path: '/connect/apps' },
      { label: 'Error', value: integrations.filter((item) => item.status === 'ERROR').length, path: '/connect/apps' },
      { label: 'Events today', value: events.filter((item) => todayWorkDate(new Date(String(item.occurredAt ?? item.updatedAt))) === today).length, path: '/connect/events' },
      { label: 'Failures', value: events.filter((item) => item.status === 'FAILED' || item.status === 'DEAD_LETTER').length, path: '/connect/events' },
      { label: 'Retrying', value: events.filter((item) => item.status === 'RETRYING').length, path: '/connect/events' },
      { label: 'API calls today', value: safe(actor, 'apiClients').reduce((sum, item) => sum + Number(item.callsToday ?? 0), 0), path: '/connect/usage' },
    ]
  }
  if (actor.id === 'security_admin') {
    const privileged = safe(actor, 'auditEvents').filter((item) => /deny|revoke|wipe|export|suspend|integration|webhook|apiClients|security/i.test(String(item.action)))
    return [
      { label: 'Active sessions', value: safe(actor, 'sessions').filter((item) => item.status === 'ACTIVE').length, path: '/m/sessions' },
      { label: 'Registered devices', value: safe(actor, 'devices').filter((item) => item.status !== 'WIPED').length, path: '/m/devices' },
      { label: 'Denied actions', value: safe(actor, 'deniedActions').length, path: '/m/deniedActions' },
      { label: 'Recent privileged changes', value: privileged.length, path: '/security/audit' },
      { label: 'Sync conflicts', value: safe(actor, 'syncConflicts').filter((item) => item.status === 'OPEN').length, path: '/m/syncConflicts' },
      { label: 'Security events', value: safe(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length, path: '/m/securityEvents' },
    ]
  }
  if (actor.id === 'site_manager') {
    const today = todayWorkDate()
    const now = new Date().toISOString()
    const rooms = safe(actor, 'rooms')
    const orders = safe(actor, 'workOrders')
    const records = safe(actor, 'attendanceRecords')
    const corrections = safe(actor, 'attendanceCorrections')
    const pending = tasks.filter((item) => !['DONE', 'CANCELLED'].includes(item.status)).length
      + orders.filter((item) => item.status !== 'CLOSED').length
      + rooms.filter((item) => !['READY', 'DND', 'OOO'].includes(item.status)).length
    const overdue = tasks.filter((item) => item.status === 'OVERDUE' || (item.dueAt && String(item.dueAt) < now && !['DONE', 'CANCELLED'].includes(item.status))).length
      + records.filter((item) => item.status === 'MISSING_CHECKOUT' || item.status === 'LATE').length
      + [...safe(actor, 'serviceRequests'), ...orders].filter((item) => item.slaDueAt && String(item.slaDueAt) < now && !['CLOSED', 'RESOLVED', 'REJECTED', 'CONVERTED'].includes(item.status)).length
    const decisions = approvals.filter((item) => item.status === 'PENDING').length
      + tasks.filter((item) => item.status === 'PENDING_VERIFICATION').length
      + corrections.filter((item) => item.status === 'PENDING').length
      + safe(actor, 'housekeepingAssignments').filter((item) => item.status === 'PENDING_INSPECTION').length
    const completed = tasks.filter((item) => item.status === 'DONE' && todayWorkDate(new Date(String(item.updatedAt))) === today).length
      + orders.filter((item) => item.status === 'CLOSED' && todayWorkDate(new Date(String(item.updatedAt))) === today).length
      + rooms.filter((item) => item.status === 'READY' && todayWorkDate(new Date(String(item.updatedAt))) === today).length
    return [
      { label: 'Pending work', value: pending, path: '/site/tasks' },
      { label: 'Overdue / exceptions', value: overdue, path: '/site/attendance' },
      { label: 'Items requiring decision', value: decisions, path: '/m/approvals' },
      { label: 'Completed today', value: completed, path: '/site/reports' },
      { label: 'Site workload', value: safe(actor, 'employees').filter((item) => item.status === 'ACTIVE').length, path: '/site/workforce' },
    ]
  }
  if (actor.id === 'meeting_organizer') {
    const today = todayWorkDate()
    const meetings = safe(actor, 'meetings')
    const now = new Date().toISOString()
    const actions = meetings.flatMap((meeting) => Array.isArray(meeting.actionItems) ? meeting.actionItems as Array<Record<string, unknown>> : [])
    return [
      { label: 'Upcoming meetings', value: meetings.filter((item) => item.status === 'SCHEDULED' && String(item.startsAt) >= now).length, path: '/meetings' },
      { label: 'Pending action items', value: actions.filter((item) => !item.taskId).length, path: '/meetings/actions' },
      { label: 'Overdue / exceptions', value: actions.filter((item) => !item.taskId && item.dueAt && String(item.dueAt) < now).length + meetings.filter((item) => item.status === 'SCHEDULED' && String(item.endsAt) < now).length, path: '/meetings' },
      { label: 'Completed today', value: meetings.filter((item) => item.status === 'COMPLETED' && todayWorkDate(new Date(String(item.updatedAt))) === today).length, path: '/meetings' },
      { label: 'Team workload', value: meetings.filter((item) => item.status === 'SCHEDULED').length + tasks.filter((item) => item.status !== 'DONE').length, path: '/meetings/actions' },
    ]
  }
  if (actor.id === 'approver') {
    const queue = queueCached(actor)
    const today = todayWorkDate()
    const history = historyCached(actor)
    const now = new Date().toISOString()
    return [
      { label: 'Pending approvals', value: queue.length, path: '/approvals' },
      { label: 'Overdue / exceptions', value: queue.filter((item) => item.submittedAt < now.slice(0, 10) || item.submittedAt.slice(0, 10) < today).length, path: '/approvals' },
      { label: 'Items requiring decision', value: queue.length, path: '/approvals' },
      { label: 'Completed today', value: history.filter((item) => item.decidedAt && todayWorkDate(new Date(String(item.decidedAt))) === today).length, path: '/approvals/history' },
      { label: 'Relevant workload', value: queue.length + history.filter((item) => item.status === 'PENDING').length, path: '/approvals' },
    ]
  }
  if (actor.id === 'hr_admin') {
    const employees = safe(actor, 'employees')
    const today = todayWorkDate()
    const records = safe(actor, 'attendanceRecords')
    const todayRecords = records.filter((item) => item.workDate === today)
    const presentIds = new Set(todayRecords.filter((item) => item.clockInAt).map((item) => String(item.employeeId)))
    const activeRequired = employees.filter((item) => item.status === 'ACTIVE' && item.attendanceRequired !== false)
    return [
      { label: 'Active headcount', value: employees.filter((item) => item.status === 'ACTIVE').length, path: '/m/employees' },
      { label: 'Present', value: todayRecords.filter((item) => item.status === 'PRESENT' || item.status === 'LATE' || Boolean(item.clockInAt)).length, path: '/m/attendanceRecords' },
      { label: 'Absent', value: activeRequired.filter((item) => !presentIds.has(item.id)).length, path: '/m/attendanceRecords' },
      { label: 'Late', value: todayRecords.filter((item) => item.status === 'LATE').length, path: '/m/attendanceRecords' },
      { label: 'On leave', value: employees.filter((item) => item.status === 'ON_LEAVE').length, path: '/m/leaveRequests' },
      { label: 'Missing checkout', value: records.filter((item) => item.status === 'MISSING_CHECKOUT').length, path: '/m/attendanceRecords' },
      { label: 'Pending corrections', value: safe(actor, 'attendanceCorrections').filter((item) => item.status === 'PENDING').length, path: '/corrections' },
      { label: 'Upcoming shifts', value: safe(actor, 'rosters').filter((item) => String(item.workDate) >= today && item.status === 'SCHEDULED').length, path: '/shifts' },
    ]
  }
  if (actor.id === 'employee') {
    const snapshot = clockCached(actor)
    const meetings = safe(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').sort((a, b) => String(a.startsAt).localeCompare(String(b.startsAt)))
    return [
      { label: 'Clock status', value: snapshot.state === 'OUT' ? 0 : snapshot.state === 'DONE' ? 2 : 1, path: '/clock' },
      { label: 'Open tasks', value: tasks.filter((item) => item.status !== 'DONE').length, path: '/m/tasks' },
      { label: 'Next meeting', value: meetings.length, path: meetings[0] ? `/m/meetings/${meetings[0].id}` : '/m/meetings' },
      { label: 'Requests', value: safe(actor, 'serviceRequests').filter((item) => !['REJECTED', 'CONVERTED'].includes(item.status)).length, path: '/m/serviceRequests' },
      { label: 'Unread notifications', value: safe(actor, 'notifications').filter((item) => item.status === 'UNREAD').length, path: '/inbox' },
    ]
  }
  if (actor.id === 'team_leader') {
    const today = todayWorkDate()
    return [
      { label: 'Pending work', value: tasks.filter((item) => !['DONE', 'CANCELLED'].includes(item.status)).length, path: '/m/tasks' },
      { label: 'Overdue / exceptions', value: tasks.filter((item) => item.status === 'OVERDUE').length, path: '/m/tasks' },
      { label: 'Items requiring decision', value: tasks.filter((item) => item.status === 'PENDING_VERIFICATION').length + approvals.filter((item) => item.status === 'PENDING').length, path: '/verification' },
      { label: 'Completed today', value: tasks.filter((item) => item.status === 'DONE' && String(item.updatedAt).slice(0, 10) === today).length, path: '/m/tasks' },
      { label: 'Team workload', value: safe(actor, 'employees').length, path: '/workload' },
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
  if (actor.id === 'hr_admin') return 'Attendance today'
  if (actor.id === 'employee') return 'My work by status'
  if (actor.id === 'team_leader') return 'Team tasks by status'
  if (actor.id === 'housekeeping_staff' || actor.id === 'housekeeping_supervisor') return 'Rooms and assignments by status'
  if (actor.id === 'facility_technician' || actor.id === 'facility_supervisor') return 'Facility work by status'
  if (actor.id === 'site_manager') return 'Site operations by status'
  if (actor.id === 'meeting_organizer') return 'Meetings by status'
  if (actor.id === 'approver') return 'Approvals by status'
  if (actor.id === 'integration_admin') return 'API usage'
  if (actor.id === 'security_admin') return 'Security signals'
  return 'Work by status'
}

function chartData(actor: Actor): Array<{ name: string; value: number }> {
  if (actor.id === 'integration_admin') {
    return safe(actor, 'apiClients').map((client) => ({ name: client.title, value: Number(client.callsToday ?? 0) }))
  }
  if (actor.id === 'security_admin') {
    return [
      { name: 'Sessions', value: safe(actor, 'sessions').filter((item) => item.status === 'ACTIVE').length },
      { name: 'Devices', value: safe(actor, 'devices').filter((item) => item.status !== 'WIPED').length },
      { name: 'Denied', value: safe(actor, 'deniedActions').length },
      { name: 'Conflicts', value: safe(actor, 'syncConflicts').filter((item) => item.status === 'OPEN').length },
      { name: 'Events', value: safe(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length },
    ]
  }
  const rows = actor.id === 'system_super_admin'
    ? listCached(actor, 'tenants')
    : actor.id === 'company_admin'
      ? listCached(actor, 'users')
      : actor.id === 'hr_admin'
        ? safe(actor, 'attendanceRecords').filter((item) => item.workDate === todayWorkDate() || item.status === 'MISSING_CHECKOUT')
        : actor.id === 'employee' || actor.id === 'team_leader'
          ? safe(actor, 'tasks')
          : actor.id === 'housekeeping_staff' || actor.id === 'housekeeping_supervisor'
            ? [...safe(actor, 'rooms'), ...safe(actor, 'housekeepingAssignments')]
            : actor.id === 'facility_technician' || actor.id === 'facility_supervisor'
              ? [...safe(actor, 'serviceRequests'), ...safe(actor, 'workOrders')]
              : actor.id === 'site_manager'
                ? [...safe(actor, 'tasks'), ...safe(actor, 'rooms'), ...safe(actor, 'workOrders')]
                : actor.id === 'meeting_organizer'
                  ? safe(actor, 'meetings')
                  : actor.id === 'approver'
                    ? safe(actor, 'approvals')
                    : [...safe(actor, 'tasks'), ...safe(actor, 'workOrders'), ...safe(actor, 'housekeepingAssignments'), ...safe(actor, 'approvals')]
  const counts = new Map<string, number>()
  rows.forEach((row) => counts.set(row.status, (counts.get(row.status) ?? 0) + 1))
  return [...counts.entries()].map(([name, value]) => ({ name, value }))
}

function attention(actor: Actor): Array<{ label: string; path: string }> {
  if (actor.id === 'system_super_admin') {
    return listCached(actor, 'healthServices').filter((item) => item.status !== 'HEALTHY').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/healthServices/${item.id}` }))
  }
  if (actor.id === 'company_admin') {
    return [
      ...listCached(actor, 'users').filter((item) => item.status === 'INVITED' || item.status === 'CREATED').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/users/${item.id}` })),
      ...listCached(actor, 'integrations').filter((item) => item.status !== 'HEALTHY').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/integrations/${item.id}` })),
    ]
  }
  if (actor.id === 'hr_admin') {
    return [
      ...safe(actor, 'attendanceCorrections').filter((item) => item.status === 'PENDING').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/corrections/${item.id}` })),
      ...safe(actor, 'attendanceRecords').filter((item) => item.status === 'MISSING_CHECKOUT' || item.status === 'LATE').map((item) => ({ label: `${item.title} is ${item.status}`, path: '/m/attendanceRecords' })),
      ...safe(actor, 'leaveRequests').filter((item) => item.status === 'PENDING').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/leaveRequests/${item.id}` })),
    ].slice(0, 8)
  }
  if (actor.id === 'employee') {
    return [
      ...safe(actor, 'tasks').filter((item) => item.status !== 'DONE').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/tasks/${item.id}` })),
      ...safe(actor, 'notifications').filter((item) => item.status === 'UNREAD').map((item) => ({ label: item.title, path: String(item.path || '/inbox') })),
    ].slice(0, 8)
  }
  if (actor.id === 'team_leader') {
    return [
      ...safe(actor, 'tasks').filter((item) => item.status === 'PENDING_VERIFICATION' || item.status === 'OVERDUE' || item.status === 'OPEN').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/tasks/${item.id}` })),
      ...safe(actor, 'approvals').filter((item) => item.status === 'PENDING').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/approvals/${item.id}` })),
    ].slice(0, 8)
  }
  if (actor.id === 'housekeeping_staff') {
    return safe(actor, 'housekeepingAssignments')
      .filter((item) => item.status !== 'READY')
      .slice(0, 8)
      .map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/hk/rooms/${item.id}` }))
  }
  if (actor.id === 'housekeeping_supervisor') {
    return [
      ...safe(actor, 'housekeepingAssignments').filter((item) => item.status === 'PENDING_INSPECTION' || item.status === 'REWORK').map((item) => ({ label: `${item.ref} · ${item.title}`, path: item.status === 'PENDING_INSPECTION' ? `/hk/inspect/${item.id}` : '/hk/inspect' })),
      ...safe(actor, 'rooms').filter((item) => item.status === 'DIRTY' || item.status === 'OOO').map((item) => ({ label: `${item.title} is ${item.status}`, path: '/hk/board' })),
    ].slice(0, 8)
  }
  if (actor.id === 'facility_technician') {
    return safe(actor, 'workOrders').filter((item) => item.status !== 'CLOSED').slice(0, 8).map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/fac/work/${item.id}` }))
  }
  if (actor.id === 'facility_supervisor') {
    return [
      ...safe(actor, 'serviceRequests').filter((item) => item.status === 'NEW' || item.status === 'TRIAGED').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/fac/triage/${item.id}` })),
      ...safe(actor, 'workOrders').filter((item) => item.status === 'PENDING_VERIFICATION' || item.status === 'OPEN' || item.priority === 'CRITICAL').map((item) => ({ label: `${item.ref} · ${item.title}`, path: item.status === 'PENDING_VERIFICATION' ? `/fac/verify/${item.id}` : `/fac/dispatch/${item.id}` })),
    ].slice(0, 8)
  }
  if (actor.id === 'site_manager') {
    return [
      ...safe(actor, 'attendanceRecords').filter((item) => item.status === 'LATE' || item.status === 'MISSING_CHECKOUT').map((item) => ({ label: `${item.title} is ${item.status}`, path: '/site/attendance' })),
      ...safe(actor, 'rooms').filter((item) => item.status === 'DIRTY' || item.status === 'OOO').map((item) => ({ label: `${item.title} is ${item.status}`, path: '/site/housekeeping' })),
      ...safe(actor, 'workOrders').filter((item) => item.priority === 'CRITICAL' && item.status !== 'CLOSED').map((item) => ({ label: `${item.ref} · ${item.title}`, path: '/site/facility' })),
    ].slice(0, 8)
  }
  if (actor.id === 'meeting_organizer') {
    return safe(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/meetings/${item.id}` })).slice(0, 8)
  }
  if (actor.id === 'approver') {
    return queueCached(actor).slice(0, 8).map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/approvals/${encodeURIComponent(item.id)}` }))
  }
  if (actor.id === 'integration_admin') {
    return [
      ...safe(actor, 'integrations').filter((item) => item.status !== 'HEALTHY').map((item) => ({ label: `${item.title} is ${item.status}`, path: `/connect/apps/${item.id}` })),
      ...safe(actor, 'integrationEvents').filter((item) => item.status === 'FAILED' || item.status === 'DEAD_LETTER' || item.status === 'RETRYING').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/integrationEvents/${item.id}` })),
    ].slice(0, 8)
  }
  if (actor.id === 'security_admin') {
    return [
      ...safe(actor, 'sessions').filter((item) => item.status === 'ACTIVE').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/sessions/${item.id}` })),
      ...safe(actor, 'securityEvents').filter((item) => item.status === 'OPEN').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/securityEvents/${item.id}` })),
      ...safe(actor, 'syncConflicts').filter((item) => item.status === 'OPEN').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/m/syncConflicts/${item.id}` })),
    ].slice(0, 8)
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

function safe(actor: Actor, collection: Parameters<typeof listCached>[1]) {
  return listCached(actor, collection)
}
