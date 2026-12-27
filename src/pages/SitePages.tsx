import { Alert, Button, Card, Col, Row, Select, Space, Statistic, Table, Typography } from 'antd'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useNowIso } from '../hooks/useNow'
import { useQueryFilter } from '../hooks/useQueryFilter'
import { listCached } from '../services/api'
import { todayWorkDate } from '../services/api'
import { readCachedDb } from '../services/api'
import { reassignTask } from '../services/api'
import { labelsFor } from '../services/api'
import type { DemoRecord } from '../types/domain'
import { RecordList } from '../components/RecordList'
import { message } from '../ui/message'
import { RoomInventoryBoard } from './RoomInventory'

const ROOM_STATES = ['DIRTY', 'ASSIGNED', 'CLEANING', 'PENDING_INSPECTION', 'REWORK', 'READY', 'DND', 'OOO'] as const

function useSite() {
  const { actor, revision } = useActor()
  void revision
  return actor
}

function denied() {
  return <Alert type="warning" showIcon title="Access denied" description="This site workspace is available to the Property / Site Manager." />
}

export function SiteWorkforcePage() {
  const actor = useSite()
  if (actor.id !== 'site_manager' || !actorHas(actor, 'workforce.employee.view')) return denied()
  const today = todayWorkDate()
  const employees = listCached(actor, 'employees')
  const records = listCached(actor, 'attendanceRecords').filter((item) => item.workDate === today)
  const byEmployee = new Map(records.map((item) => [String(item.employeeId), item]))
  return (
    <Card title="Workforce overview">
      <Typography.Paragraph type="secondary">Headcount and today’s attendance for your assigned site. Open an employee or attendance record to inspect the detail.</Typography.Paragraph>
      <Table
        rowKey="id"
        dataSource={employees}
        pagination={false}
        columns={[
          { title: 'Employee', render: (_, row) => <Link to={`/m/employees/${row.id}`}>{row.ref} · {row.title}</Link> },
          { title: 'Department', render: (_, row) => labelsFor(readCachedDb(), 'departments', row.departmentId) },
          { title: 'Employment', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          {
            title: 'Today',
            render: (_, row) => {
              const record = byEmployee.get(row.id)
              return record ? <Link to={`/m/attendanceRecords/${record.id}`}><StatusTag value={record.status} /></Link> : <Typography.Text type="secondary">No record</Typography.Text>
            },
          },
        ]}
      />
    </Card>
  )
}

export function SiteAttendancePage() {
  const actor = useSite()
  if (actor.id !== 'site_manager' || !actorHas(actor, 'attendance.record.view')) return denied()
  const today = todayWorkDate()
  const employees = listCached(actor, 'employees').filter((item) => item.status === 'ACTIVE' && item.attendanceRequired !== false)
  const records = listCached(actor, 'attendanceRecords')
  const todayRecords = records.filter((item) => item.workDate === today)
  const presentIds = new Set(todayRecords.filter((item) => item.clockInAt).map((item) => String(item.employeeId)))
  const corrections = listCached(actor, 'attendanceCorrections').filter((item) => item.status === 'PENDING')
  const exceptions = [
    ...records.filter((item) => item.status === 'LATE' || item.status === 'MISSING_CHECKOUT' || item.status === 'ABSENT'),
    ...employees.filter((item) => !presentIds.has(item.id)).map((item) => ({
      id: `absent-${item.id}`,
      ref: item.ref,
      title: `${item.title} · ${today}`,
      status: 'ABSENT',
      employeeId: item.id,
    })),
  ]
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}><Card><Statistic title="Headcount" value={listCached(actor, 'employees').filter((item) => item.status === 'ACTIVE').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Present" value={todayRecords.filter((item) => item.status === 'PRESENT' || item.status === 'LATE').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Late" value={todayRecords.filter((item) => item.status === 'LATE').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Absent" value={employees.filter((item) => !presentIds.has(item.id)).length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Missing checkout" value={records.filter((item) => item.status === 'MISSING_CHECKOUT').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Pending corrections" value={corrections.length} /></Card></Col>
      </Row>
      <Card title="Attendance exceptions">
        <RecordList
          dataSource={exceptions}
          emptyText={'No attendance exceptions on this site.'}
          renderItem={(item) => (
            <RecordList.Item actions={[
              item.employeeId ? <Link key="emp" to={`/m/employees/${String(item.employeeId)}`}>Employee</Link> : null,
              String(item.id).startsWith('absent-') ? null : <Link key="att" to={`/m/attendanceRecords/${item.id}`}>Attendance</Link>,
            ].filter(Boolean)}>
              <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={<StatusTag value={item.status} />} />
            </RecordList.Item>
          )}
        />
      </Card>
      <Card title="Pending attendance corrections">
        <RecordList
          dataSource={corrections}
          emptyText={'No pending corrections for this site.'}
          renderItem={(item) => (
            <RecordList.Item actions={[<Link key="open" to={`/corrections/${item.id}`}>Review</Link>]}>
              <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={labelsFor(readCachedDb(), 'employees', item.employeeId)} />
            </RecordList.Item>
          )}
        />
      </Card>
    </Space>
  )
}

export function SiteTasksPage() {
  const actor = useSite()
  const openOnly = useQueryFilter('open')
  const [status, setStatus] = useState<string>(openOnly.includes('1') ? 'OPEN' : 'ALL')
  const [taskId, setTaskId] = useState<string | null>(null)
  const [assignee, setAssignee] = useState<string>()
  const now = useNowIso()
  if (actor.id !== 'site_manager' || !actorHas(actor, 'tasks.task.view')) return denied()
  const tasks = listCached(actor, 'tasks')
  const filtered = tasks.filter((item) => {
    if (status === 'ALL') return true
    if (status === 'OPEN') return !['DONE', 'CANCELLED'].includes(item.status)
    if (status === 'OVERDUE') return item.status === 'OVERDUE' || (item.dueAt && String(item.dueAt) < now && !['DONE', 'CANCELLED'].includes(item.status))
    if (status === 'IN_PROGRESS') return item.status === 'IN_PROGRESS'
    if (status === 'PENDING_VERIFICATION') return item.status === 'PENDING_VERIFICATION'
    if (status === 'DONE') return item.status === 'DONE'
    return item.status === status
  })
  const selected = tasks.find((item) => item.id === taskId)
  const employees = listCached(actor, 'employees').filter((item) => item.status === 'ACTIVE')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Card title="Task oversight" extra={<Select value={status} onChange={setStatus} style={{ width: 220 }} options={[
        { label: 'All tasks', value: 'ALL' },
        { label: 'Open tasks', value: 'OPEN' },
        { label: 'Overdue', value: 'OVERDUE' },
        { label: 'In progress', value: 'IN_PROGRESS' },
        { label: 'Pending verification', value: 'PENDING_VERIFICATION' },
        { label: 'Completed', value: 'DONE' },
      ]} />}>
        <Table
          rowKey="id"
          dataSource={filtered}
          pagination={false}
          columns={[
            { title: 'Task', render: (_, row) => <Link to={`/m/tasks/${row.id}`}>{row.ref} · {row.title}</Link> },
            { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: 'Assignees', render: (_, row) => Array.isArray(row.assigneeEmployeeIds) ? row.assigneeEmployeeIds.map((id) => labelsFor(readCachedDb(), 'employees', id)).join(', ') : '—' },
            { title: 'Due', dataIndex: 'dueAt', render: (value: unknown) => value ? String(value).replace('T', ' ').slice(0, 16) : '—' },
            { title: '', render: (_, row) => <Button onClick={() => { setTaskId(row.id); setAssignee(Array.isArray(row.assigneeEmployeeIds) ? String(row.assigneeEmployeeIds[0] ?? '') : undefined) }}>Inspect</Button> },
          ]}
        />
      </Card>
      {selected ? (
        <Card title={`Reassign ${selected.ref}`}>
          <Typography.Paragraph>{selected.title}</Typography.Paragraph>
          <Space wrap>
            <Select
              style={{ width: 280 }}
              placeholder="Select employee"
              value={assignee}
              onChange={setAssignee}
              options={employees.map((item) => ({ label: `${item.ref} · ${item.title}`, value: item.id }))}
            />
            <Button
              type="primary"
              disabled={!actorHas(actor, 'tasks.task.create') || ['DONE', 'CANCELLED'].includes(selected.status)}
              onClick={async () => {
                if (!assignee) {
                  message.warning('Select an employee.')
                  return
                }
                const result = await reassignTask(actor, selected.id, assignee, selected.version)
                if (!result.ok) {
                  message.error(result.error.message)
                  return
                }
                message.success(`${result.data.ref} reassigned`)
                setTaskId(null)
              }}
            >
              Reassign
            </Button>
            <Link to={`/m/tasks/${selected.id}`}>Open task</Link>
          </Space>
          {!actorHas(actor, 'tasks.task.create') ? <Alert style={{ marginTop: 12 }} type="info" title="You can inspect this task. Reassignment is not permitted." /> : null}
        </Card>
      ) : null}
    </Space>
  )
}

export function SiteHousekeepingPage() {
  const actor = useSite()
  const [status, setStatus] = useState<string>('ALL')
  if (actor.id !== 'site_manager') return denied()
  const rooms = listCached(actor, 'rooms')
  const visible = status === 'ALL' ? rooms : rooms.filter((item) => item.status === status)
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Row gutter={[16, 16]}>
        {ROOM_STATES.map((item) => (
          <Col xs={12} md={6} key={item}>
            <Card hoverable onClick={() => setStatus(item)}>
              <Statistic title={item === 'DND' ? 'DND' : item === 'OOO' ? 'OOO' : item.replaceAll('_', ' ')} value={rooms.filter((room) => room.status === item).length} />
            </Card>
          </Col>
        ))}
      </Row>
      <RoomInventoryBoard rooms={rooms} />
      <Card title="Room readiness" extra={<Button onClick={() => setStatus('ALL')}>Show all</Button>}>
        <Table
          rowKey="id"
          dataSource={visible}
          pagination={false}
          locale={{ emptyText: 'No rooms in this readiness state.' }}
          columns={[
            { title: 'Room', render: (_, row) => <Link to={`/m/rooms/${row.id}`}>{row.title}</Link> },
            { title: 'Type', dataIndex: 'roomType' },
            { title: 'Occupancy', dataIndex: 'occupancy' },
            { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          ]}
        />
      </Card>
    </Space>
  )
}

export function SiteFacilityPage() {
  const actor = useSite()
  const now = useNowIso()
  if (actor.id !== 'site_manager') return denied()
  const requests = listCached(actor, 'serviceRequests').filter((item) => !['REJECTED', 'RESOLVED', 'CONVERTED'].includes(item.status))
  const orders = listCached(actor, 'workOrders')
  const critical = orders.filter((item) => item.priority === 'CRITICAL' && item.status !== 'CLOSED')
  const risk = [...requests, ...orders].filter((item) => item.slaDueAt && String(item.slaDueAt) < now && !['CLOSED', 'RESOLVED', 'REJECTED', 'CONVERTED'].includes(item.status))
  const assets = listCached(actor, 'assets').filter((item) => item.status === 'OUT_OF_SERVICE')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}><Card><Statistic title="Open service requests" value={requests.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Critical work orders" value={critical.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="SLA at risk" value={risk.length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Assets out of service" value={assets.length} /></Card></Col>
      </Row>
      <FacilityList title="Open service requests" rows={requests} path={(row) => `/m/serviceRequests/${row.id}`} />
      <FacilityList title="Critical work orders" rows={critical} path={(row) => `/m/workOrders/${row.id}`} />
      <FacilityList title="SLA at-risk items" rows={risk} path={(row) => row.ref.startsWith('SR') || row.ref.startsWith('REQ') ? `/m/serviceRequests/${row.id}` : `/m/workOrders/${row.id}`} />
      <FacilityList title="Assets out of service" rows={assets} path={(row) => `/m/assets/${row.id}`} />
    </Space>
  )
}

function FacilityList({ title, rows, path }: { title: string; rows: DemoRecord[]; path: (row: DemoRecord) => string }) {
  return (
    <Card title={title}>
      <RecordList
        dataSource={rows}
        emptyText={'None on this site.'}
        renderItem={(item) => (
          <RecordList.Item actions={[<Link key="open" to={path(item)}>Open</Link>]}>
            <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={<StatusTag value={item.status} />} />
          </RecordList.Item>
        )}
      />
    </Card>
  )
}

export function SiteReportsPage() {
  const actor = useSite()
  if (actor.id !== 'site_manager') return denied()
  const today = todayWorkDate()
  const rooms = listCached(actor, 'rooms')
  const tasks = listCached(actor, 'tasks')
  const records = listCached(actor, 'attendanceRecords')
  const orders = listCached(actor, 'workOrders')
  const meetings = listCached(actor, 'meetings')
  const approvals = listCached(actor, 'approvals')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Typography.Title level={3}>Site reports</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={12} md={8}><Card><Statistic title="Ready rooms" value={rooms.filter((item) => item.status === 'READY').length} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="Open tasks" value={tasks.filter((item) => !['DONE', 'CANCELLED'].includes(item.status)).length} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="Attendance exceptions" value={records.filter((item) => item.status === 'LATE' || item.status === 'MISSING_CHECKOUT').length} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="Open work orders" value={orders.filter((item) => item.status !== 'CLOSED').length} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="Scheduled meetings" value={meetings.filter((item) => item.status === 'SCHEDULED').length} /></Card></Col>
        <Col xs={12} md={8}><Card><Statistic title="Pending approvals" value={approvals.filter((item) => item.status === 'PENDING').length} /></Card></Col>
      </Row>
      <Card title="Completed today">
        <RecordList
          dataSource={[
            ...tasks.filter((item) => item.status === 'DONE' && todayWorkDate(new Date(String(item.updatedAt))) === today).map((item) => ({ id: item.id, label: `${item.ref} · ${item.title}`, path: `/m/tasks/${item.id}` })),
            ...orders.filter((item) => item.status === 'CLOSED' && todayWorkDate(new Date(String(item.updatedAt))) === today).map((item) => ({ id: item.id, label: `${item.ref} · ${item.title}`, path: `/m/workOrders/${item.id}` })),
            ...meetings.filter((item) => item.status === 'COMPLETED' && todayWorkDate(new Date(String(item.updatedAt))) === today).map((item) => ({ id: item.id, label: `${item.ref} · ${item.title}`, path: `/m/meetings/${item.id}` })),
          ]}
          emptyText={'Nothing has been completed on this site today.'}
          renderItem={(item) => <RecordList.Item><Link to={item.path}>{item.label}</Link></RecordList.Item>}
        />
      </Card>
      <Typography.Paragraph type="secondary">These figures are read from the live site store, including housekeeping, facility, attendance, meetings, and approvals.</Typography.Paragraph>
    </Space>
  )
}
