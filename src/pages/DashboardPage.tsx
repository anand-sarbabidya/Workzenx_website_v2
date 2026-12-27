import { Card, Col, Row, Space, Statistic, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useActor } from '../context/actorContext'
import { useNowIso } from '../hooks/useNow'
import { clockCached, listCached } from '../services/api'
import { clockDecision } from '../store/eligibility'
import { resolveWorkContext } from '../store/context'
import { Alert } from 'antd'
import { queueCached, historyCached } from '../services/api'
import { todayWorkDate } from '../services/api'
import type { Actor } from '../types/domain'
import { RecordList } from '../components/RecordList'
import { loadDb, loadSession } from '../store/db'
import { evaluateReadiness } from '../store/readiness'

const NUMBER = new Intl.NumberFormat('en-GB')

export function DashboardPage() {
  const { actor, revision } = useActor()
  void revision
  const now = useNowIso()
  const widgets = widgetsFor(actor, now)
  const context = resolveWorkContext(actor)
  const sites = listCached(actor, 'sites')
  const emptyBusiness = Boolean(context.businessId) && sites.length === 0 && actor.companyId !== 'co-harborline'
  return (
    <div>
      <Typography.Title level={3} style={{ marginBottom: 4 }}>{actor.id === 'employee' ? 'My Day' : `${actor.title} dashboard`}</Typography.Title>
      <Typography.Paragraph type="secondary">{actor.purpose}. Scope: {actor.scope} — {actor.scopeMeaning}.</Typography.Paragraph>
      {emptyBusiness && loadSession()?.kind !== 'operational' ? <Alert type="info" showIcon title="This business has no records yet" description="Configure the workspace or add a site to begin. Demo records from another business are not shown." style={{ marginBottom: 16 }} /> : null}
      <ActorHome actorId={actor.id} userId={actor.userId} />
      {actor.id === 'employee' && loadSession()?.kind !== 'operational' ? <EmployeeDaySummary /> : null}
      {actor.id === 'integration_admin' ? <LastSyncNote /> : null}
      {actor.id === 'company_admin' ? <AttentionList actor={actor} /> : null}
      <Row gutter={[16, 16]} style={{ marginTop: actor.id === 'company_admin' ? 16 : 0 }}>
        {widgets.map((widget) => (
            <Col xs={12} md={8} xl={6} key={widget.label}>
              <Link to={widget.path} className="kpi-link">
                <Card hoverable className="kpi-card">
                  <Statistic
                    title={widget.label}
                    value={widget.value}
                    suffix={widget.suffix}
                    formatter={(value) => typeof value === 'number' ? NUMBER.format(value) : String(value)}
                  />
                  <div className="kpi-drill">Open filtered list</div>
                </Card>
              </Link>
            </Col>
        ))}
      </Row>
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={actor.id === 'company_admin' ? 24 : 14}>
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
        {actor.id === 'company_admin' ? null : (
        <Col xs={24} lg={10}>
          <AttentionList actor={actor} />
        </Col>
        )}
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
  const access = clockDecision(actor)
  const meetings = listCached(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').sort((a, b) => String(a.startsAt).localeCompare(String(b.startsAt)))
  return (
    <Card style={{ marginBottom: 16 }}>
      <Space wrap size="large">
        <span>Clock: <strong>{snapshot.state === 'OUT' ? 'Not clocked in' : snapshot.state === 'IN' ? 'Clocked in' : snapshot.state === 'BREAK' ? 'On break' : 'Clocked out'}</strong></span>
        <span>Shift: <strong>{snapshot.shift ? `${snapshot.shift.title} ${String(snapshot.shift.startTime)}–${String(snapshot.shift.endTime)}` : 'No shift rostered'}</strong></span>
        <span>Next meeting: <strong>{meetings[0] ? String(meetings[0].title) : 'None scheduled'}</strong></span>
        {access.allowed ? <Link to="/clock">Open clock</Link> : <span>{access.message} <Link to={access.recovery}>View attendance history</Link></span>}
      </Space>
    </Card>
  )
}

type Widget = { label: string; value: number | string; path: string; suffix?: string }

function widgetsFor(actor: Actor, now: string): Widget[] {
  if (actor.id === 'system_super_admin') {
    const tenants = listCached(actor, 'tenants')
    const subs = listCached(actor, 'subscriptions')
    const catalog = listCached(actor, 'catalogModules')
    const health = listCached(actor, 'healthServices')
    const events = listCached(actor, 'integrationEvents')
    const security = listCached(actor, 'securityEvents')
    return [
      { label: 'Tenants by status', value: tenants.length, path: '/m/tenants' },
      { label: 'Active subscriptions', value: subs.filter((item) => item.status === 'ACTIVE').length, path: '/m/subscriptions?status=ACTIVE' },
      { label: 'Published modules', value: catalog.filter((item) => item.status === 'PUBLISHED').length, path: '/m/catalogModules?status=PUBLISHED' },
      { label: 'Unhealthy services', value: health.filter((item) => item.status !== 'HEALTHY').length, path: '/m/healthServices?status=DEGRADED,ERROR,WARNING' },
      { label: 'Integration failures', value: events.filter((item) => item.status === 'FAILED' || item.status === 'RETRYING').length, path: '/m/integrationEvents?status=FAILED,RETRYING' },
      { label: 'Open security alerts', value: security.filter((item) => item.status === 'OPEN').length, path: '/m/securityEvents?status=OPEN' },
    ]
  }
  if (actor.id === 'company_admin') {
    return [
      { label: 'Pending approvals', value: listCached(actor, 'approvals').filter((item) => item.status === 'PENDING').length, path: '/m/approvals?status=PENDING' },
      { label: 'Integration exceptions', value: listCached(actor, 'integrations').filter((item) => item.status !== 'HEALTHY').length, path: '/m/integrations?status=WARNING,ERROR' },
      { label: 'Audit exceptions', value: listCached(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length, path: '/m/securityEvents?status=OPEN' },
      { label: 'Sites / properties', value: listCached(actor, 'sites').length, path: '/m/sites' },
      { label: 'Active users', value: listCached(actor, 'users').filter((item) => item.status === 'ACTIVE').length, path: '/m/users?status=ACTIVE' },
      { label: 'Employees', value: listCached(actor, 'employees').length, path: '/m/employees' },
      { label: 'Enabled modules', value: listCached(actor, 'moduleConfigs').filter((item) => item.status === 'ACTIVE').length, path: '/modules?status=ACTIVE' },
    ]
  }
  const tasks = safe(actor, 'tasks')
  const approvals = safe(actor, 'approvals')
  const work = safe(actor, 'workOrders')
  const hk = safe(actor, 'housekeepingAssignments')
  const requests = safe(actor, 'serviceRequests')
  if (actor.id === 'housekeeping_staff') {
    const today = todayWorkDate()
    return [
      { label: 'Pending rooms', value: hk.filter((item) => ['ASSIGNED', 'ACCEPTED', 'IN_PROGRESS'].includes(item.status)).length, path: '/hk/rooms?status=ASSIGNED,ACCEPTED,IN_PROGRESS' },
      { label: 'Overdue / exceptions', value: hk.filter((item) => item.status !== 'READY' && item.slaDueAt && String(item.slaDueAt) < now).length, path: '/hk/rooms?overdue=1' },
      { label: 'Items requiring decision', value: hk.filter((item) => item.status === 'REWORK').length, path: '/hk/rooms?status=REWORK' },
      { label: 'Completed today', value: hk.filter((item) => item.status === 'READY' && String(item.completedAt ?? item.updatedAt).slice(0, 10) === today).length, path: '/hk/rooms?status=READY' },
      { label: 'Assigned workload', value: hk.filter((item) => item.status !== 'READY').length, path: '/hk/rooms?open=1' },
    ]
  }
  if (actor.id === 'housekeeping_supervisor') {
    const rooms = safe(actor, 'rooms')
    const done = hk.filter((item) => item.status === 'READY' && item.startedAt && item.completedAt)
    const avg = done.length ? Math.round(done.reduce((sum, item) => sum + (Date.parse(String(item.completedAt)) - Date.parse(String(item.startedAt))) / 60000, 0) / done.length) : 0
    return [
      { label: 'Dirty', value: rooms.filter((item) => item.status === 'DIRTY').length, path: '/hk/board?status=DIRTY' },
      { label: 'Assigned', value: rooms.filter((item) => item.status === 'ASSIGNED').length, path: '/hk/board?status=ASSIGNED' },
      { label: 'Cleaning', value: rooms.filter((item) => item.status === 'CLEANING').length, path: '/hk/board?status=CLEANING' },
      { label: 'Pending inspection', value: hk.filter((item) => item.status === 'PENDING_INSPECTION').length, path: '/hk/inspect?status=PENDING_INSPECTION' },
      { label: 'Rework', value: hk.filter((item) => item.status === 'REWORK').length, path: '/hk/inspect?status=REWORK' },
      { label: 'Ready', value: rooms.filter((item) => item.status === 'READY').length, path: '/hk/board?status=READY' },
      { label: 'DND / OOO', value: rooms.filter((item) => item.status === 'DND' || item.status === 'OOO').length, path: '/hk/board?status=DND,OOO' },
      { label: 'Staff workload', value: hk.filter((item) => !['READY', 'CANCELLED'].includes(item.status)).length, path: '/hk/workload' },
      { label: 'Average turnaround', value: avg, path: '/reports', suffix: 'min' },
    ]
  }
  if (actor.id === 'facility_technician') {
    const today = todayWorkDate()
    const soon = new Date(Date.parse(now) + 4 * 3600000).toISOString()
    return [
      { label: 'Assigned today', value: work.filter((item) => item.status === 'ASSIGNED').length, path: '/fac/work?status=ASSIGNED' },
      { label: 'Current work', value: work.filter((item) => ['ACCEPTED', 'ARRIVED', 'IN_PROGRESS'].includes(item.status)).length, path: '/fac/work?status=ACCEPTED,ARRIVED,IN_PROGRESS' },
      { label: 'SLA due soon', value: work.filter((item) => item.status !== 'CLOSED' && item.slaDueAt && String(item.slaDueAt) <= soon && String(item.slaDueAt) >= now).length, path: '/fac/work?due=soon' },
      { label: 'Pending parts', value: work.filter((item) => item.status === 'ON_HOLD').length, path: '/fac/work?status=ON_HOLD' },
      { label: 'Completed today', value: work.filter((item) => item.status === 'CLOSED' && String(item.updatedAt).slice(0, 10) === today).length, path: '/fac/work?status=CLOSED' },
    ]
  }
  if (actor.id === 'facility_supervisor') {
    return [
      { label: 'New requests', value: requests.filter((item) => item.status === 'NEW').length, path: '/fac/triage?status=NEW' },
      { label: 'Open work orders', value: work.filter((item) => item.status !== 'CLOSED').length, path: '/fac/dispatch?open=1' },
      { label: 'Critical', value: work.filter((item) => item.priority === 'CRITICAL' && item.status !== 'CLOSED').length, path: '/fac/dispatch?priority=CRITICAL' },
      { label: 'SLA risk', value: [...requests, ...work].filter((item) => item.slaDueAt && String(item.slaDueAt) < now && !['CLOSED', 'RESOLVED', 'REJECTED', 'CONVERTED'].includes(item.status)).length, path: '/fac/sla' },
      { label: 'Pending verification', value: work.filter((item) => item.status === 'PENDING_VERIFICATION').length, path: '/fac/verify' },
      { label: 'Technician workload', value: work.filter((item) => item.status !== 'CLOSED').length, path: '/fac/workload' },
      { label: 'PM due', value: safe(actor, 'pmPlans').filter((item) => item.status === 'DUE' || item.status === 'OVERDUE').length, path: '/m/pmPlans?status=DUE,OVERDUE' },
      { label: 'Assets out of service', value: safe(actor, 'assets').filter((item) => item.status === 'OUT_OF_SERVICE').length, path: '/m/assets?status=OUT_OF_SERVICE' },
    ]
  }
  if (actor.id === 'integration_admin') {
    const integrations = safe(actor, 'integrations')
    const events = safe(actor, 'integrationEvents')
    const today = todayWorkDate()
    return [
      { label: 'Connected systems', value: integrations.length, path: '/connect/apps' },
      { label: 'Healthy', value: integrations.filter((item) => item.status === 'HEALTHY').length, path: '/connect/apps?status=HEALTHY' },
      { label: 'Warning', value: integrations.filter((item) => item.status === 'WARNING').length, path: '/connect/apps?status=WARNING' },
      { label: 'Error', value: integrations.filter((item) => item.status === 'ERROR').length, path: '/connect/apps?status=ERROR' },
      { label: 'Events today', value: events.filter((item) => todayWorkDate(new Date(String(item.occurredAt ?? item.updatedAt))) === today).length, path: '/connect/events' },
      { label: 'Failures', value: events.filter((item) => item.status === 'FAILED' || item.status === 'DEAD_LETTER').length, path: '/connect/events?status=FAILED,DEAD_LETTER' },
      { label: 'Retrying', value: events.filter((item) => item.status === 'RETRYING').length, path: '/connect/events?status=RETRYING' },
      { label: 'API calls today', value: safe(actor, 'apiClients').reduce((sum, item) => sum + Number(item.callsToday ?? 0), 0), path: '/connect/usage' },
    ]
  }
  if (actor.id === 'security_admin') {
    const privileged = safe(actor, 'auditEvents').filter((item) => /deny|revoke|wipe|export|suspend|integration|webhook|apiClients|security/i.test(String(item.action)))
    return [
      { label: 'Active sessions', value: safe(actor, 'sessions').filter((item) => item.status === 'ACTIVE').length, path: '/m/sessions?status=ACTIVE' },
      { label: 'Registered devices', value: safe(actor, 'devices').filter((item) => item.status !== 'WIPED').length, path: '/m/devices' },
      { label: 'Denied actions', value: safe(actor, 'deniedActions').length, path: '/m/deniedActions' },
      { label: 'Recent privileged changes', value: privileged.length, path: '/security/audit' },
      { label: 'Sync conflicts', value: safe(actor, 'syncConflicts').filter((item) => item.status === 'OPEN').length, path: '/m/syncConflicts?status=OPEN' },
      { label: 'Security events', value: safe(actor, 'securityEvents').filter((item) => item.status === 'OPEN').length, path: '/m/securityEvents?status=OPEN' },
    ]
  }
  if (actor.id === 'site_manager') {
    const today = todayWorkDate()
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
      { label: 'Pending work', value: pending, path: '/site/tasks?open=1' },
      { label: 'Overdue / exceptions', value: overdue, path: '/site/attendance' },
      { label: 'Items requiring decision', value: decisions, path: '/m/approvals?status=PENDING' },
      { label: 'Completed today', value: completed, path: '/reports' },
      { label: 'Site workload', value: safe(actor, 'employees').filter((item) => item.status === 'ACTIVE').length, path: '/site/workforce' },
    ]
  }
  if (actor.id === 'meeting_organizer') {
    const today = todayWorkDate()
    const meetings = safe(actor, 'meetings')
    const actions = meetings.flatMap((meeting) => Array.isArray(meeting.actionItems) ? meeting.actionItems as Array<Record<string, unknown>> : [])
    return [
      { label: 'Upcoming meetings', value: meetings.filter((item) => item.status === 'SCHEDULED' && String(item.startsAt) >= now).length, path: '/meetings?status=SCHEDULED' },
      { label: 'Pending action items', value: actions.filter((item) => !item.taskId).length, path: '/meetings/actions?pending=1' },
      { label: 'Overdue / exceptions', value: actions.filter((item) => !item.taskId && item.dueAt && String(item.dueAt) < now).length + meetings.filter((item) => item.status === 'SCHEDULED' && String(item.endsAt) < now).length, path: '/meetings?overdue=1' },
      { label: 'Completed today', value: meetings.filter((item) => item.status === 'COMPLETED' && todayWorkDate(new Date(String(item.updatedAt))) === today).length, path: '/meetings?status=COMPLETED' },
      { label: 'Team workload', value: meetings.filter((item) => item.status === 'SCHEDULED').length + tasks.filter((item) => item.status !== 'DONE').length, path: '/meetings/actions' },
    ]
  }
  if (actor.id === 'approver') {
    const queue = queueCached(actor)
    const today = todayWorkDate()
    const history = historyCached(actor)
    return [
      { label: 'Pending approvals', value: queue.length, path: '/approvals' },
      { label: 'Overdue / exceptions', value: queue.filter((item) => item.submittedAt < now.slice(0, 10) || item.submittedAt.slice(0, 10) < today).length, path: '/approvals?overdue=1' },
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
      { label: 'Active headcount', value: employees.filter((item) => item.status === 'ACTIVE').length, path: '/m/employees?status=ACTIVE' },
      { label: 'Present', value: todayRecords.filter((item) => item.status === 'PRESENT' || item.status === 'LATE' || Boolean(item.clockInAt)).length, path: '/m/attendanceRecords?status=PRESENT,LATE' },
      { label: 'Absent', value: activeRequired.filter((item) => !presentIds.has(item.id)).length, path: '/m/attendanceRecords?status=ABSENT' },
      { label: 'Late', value: todayRecords.filter((item) => item.status === 'LATE').length, path: '/m/attendanceRecords?status=LATE' },
      { label: 'On leave', value: employees.filter((item) => item.status === 'ON_LEAVE').length, path: '/m/employees?status=ON_LEAVE' },
      { label: 'Missing checkout', value: records.filter((item) => item.status === 'MISSING_CHECKOUT').length, path: '/m/attendanceRecords?status=MISSING_CHECKOUT' },
      { label: 'Pending corrections', value: safe(actor, 'attendanceCorrections').filter((item) => item.status === 'PENDING').length, path: '/corrections?status=PENDING' },
      { label: 'Upcoming shifts', value: safe(actor, 'rosters').filter((item) => String(item.workDate) >= today && item.status === 'SCHEDULED').length, path: '/m/rosters?status=SCHEDULED' },
    ]
  }
  if (actor.id === 'employee') {
    const snapshot = clockCached(actor)
    const meetings = safe(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').sort((a, b) => String(a.startsAt).localeCompare(String(b.startsAt)))
    return [
      { label: 'Clock status', value: snapshot.state === 'OUT' ? 'Not clocked in' : snapshot.state === 'IN' ? 'Clocked in' : snapshot.state === 'BREAK' ? 'On break' : 'Clocked out', path: '/clock' },
      { label: 'Open tasks', value: tasks.filter((item) => item.status !== 'DONE').length, path: '/m/tasks?open=1' },
      { label: 'Next meeting', value: meetings.length, path: meetings[0] ? `/m/meetings/${meetings[0].id}` : '/m/meetings?status=SCHEDULED' },
      { label: 'Requests', value: safe(actor, 'serviceRequests').filter((item) => !['REJECTED', 'CONVERTED'].includes(item.status)).length, path: '/m/serviceRequests?open=1' },
      { label: 'Unread notifications', value: safe(actor, 'notifications').filter((item) => item.status === 'UNREAD').length, path: '/inbox?status=UNREAD' },
    ]
  }
  if (actor.id === 'team_leader') {
    const today = todayWorkDate()
    return [
      { label: 'Pending work', value: tasks.filter((item) => !['DONE', 'CANCELLED'].includes(item.status)).length, path: '/m/tasks?open=1' },
      { label: 'Overdue / exceptions', value: tasks.filter((item) => item.status === 'OVERDUE').length, path: '/m/tasks?status=OVERDUE' },
      { label: 'Items requiring decision', value: tasks.filter((item) => item.status === 'PENDING_VERIFICATION').length + approvals.filter((item) => item.status === 'PENDING').length, path: '/verification' },
      { label: 'Completed today', value: tasks.filter((item) => item.status === 'DONE' && String(item.updatedAt).slice(0, 10) === today).length, path: '/m/tasks?status=DONE' },
      { label: 'Team workload', value: safe(actor, 'employees').length, path: '/workload' },
    ]
  }
  return [
    { label: 'Open tasks', value: tasks.filter((item) => item.status !== 'DONE').length, path: '/m/tasks?open=1' },
    { label: 'Overdue', value: tasks.filter((item) => item.status === 'OVERDUE').length, path: '/m/tasks?status=OVERDUE' },
    { label: 'Pending approvals', value: approvals.filter((item) => item.status === 'PENDING').length, path: '/m/approvals?status=PENDING' },
    { label: 'Meetings', value: safe(actor, 'meetings').filter((item) => item.status === 'SCHEDULED').length, path: '/m/meetings?status=SCHEDULED' },
  ]
}

function AttentionList({ actor }: { actor: Actor }) {
  return (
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
  )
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
    const approvals = listCached(actor, 'approvals').filter((item) => item.status === 'PENDING')
    const invitations = listCached(actor, 'users').filter((item) => item.status === 'INVITED' || item.status === 'CREATED')
    const failed = listCached(actor, 'integrations').filter((item) => item.status !== 'HEALTHY')
    return [
      ...(approvals.length ? [{ label: `${approvals.length} pending approval${approvals.length === 1 ? '' : 's'}`, path: '/m/approvals?status=PENDING' }] : []),
      ...failed.map((item) => ({ label: `${item.title} is ${item.status}`, path: `/m/integrations?status=WARNING,ERROR` })),
      ...(invitations.length ? [{ label: `${invitations.length} outstanding invitation${invitations.length === 1 ? '' : 's'}`, path: '/m/users?status=INVITED,CREATED' }] : []),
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
      ...safe(actor, 'housekeepingAssignments').filter((item) => item.status === 'PENDING_INSPECTION' || item.status === 'REWORK').map((item) => ({ label: `${item.ref} · ${item.title}`, path: `/hk/inspect/${item.id}` })),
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

function ActorHome({ actorId, userId }: { actorId: string; userId: string }) {
  const db = loadDb()
  const session = loadSession()
  if (actorId === 'system_super_admin') {
    const pending = db.collections.tenants.filter((row) => row.status !== 'ACTIVE')
    return (
      <Alert style={{ marginBottom: 16 }} type={pending.length ? 'warning' : 'info'} showIcon title="Onboarding issues" description={pending.length ? `${pending.length} tenant${pending.length === 1 ? '' : 's'} still need activation or administrator acceptance.` : 'No tenant is waiting. Clean onboarding can start from Demo tools.'} action={<Link to="/m/tenants">Open tenants</Link>} />
    )
  }
  if (actorId === 'first_admin') {
    const evaluation = evaluateReadiness({ id: 'first_admin', name: '', title: '', purpose: '', scope: 'COMPANY', scopeMeaning: '', userId, employeeId: null, companyId: db.collections.companies[0]?.id ? String(db.collections.companies[0].id) : null, siteIds: [], departmentId: null, teamId: null, permissions: ['core.tenant.configure', 'core.module.configure', 'core.user.create'] })
    const invited = db.collections.users.filter((row) => row.status === 'INVITED' || (row.status === 'ACTIVE' && row.grantEffective !== true))
    return (
      <Alert style={{ marginBottom: 16 }} type="info" showIcon title="Setup progress" description={`${evaluation.businessTitle} is ${evaluation.workspaceState}. ${evaluation.failed} readiness blocker${evaluation.failed === 1 ? '' : 's'}. ${invited.length} access task${invited.length === 1 ? '' : 's'} outstanding.`} action={<Link to="/hotel/readiness">Open readiness</Link>} />
    )
  }
  if (session?.kind === 'operational') {
    const user = db.collections.users.find((row) => row.id === userId)
    if (user?.grantEffective !== true) {
      return <Alert style={{ marginBottom: 16 }} type="warning" showIcon title="Role assignment is still pending" description="Your account is Active. Harbor reservations stay closed until an administrator assigns the role. Administration is not available from this account." />
    }
    return <Alert style={{ marginBottom: 16 }} type="success" showIcon title="Harbor reservation context" description="Your reservation role is effective. Open the reservation workspace for Harbor Court. Creating a reservation stays outside this simulation." action={<Link to="/reservations">Open reservation workspace</Link>} />
  }
  return null
}
