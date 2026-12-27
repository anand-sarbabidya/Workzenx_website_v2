import { Alert, Button, Card, Col, DatePicker, Descriptions, Empty, Form, Input, Popconfirm, Row, Select, Space, Statistic, Table, Typography } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { PendingSyncTag } from '../components/PendingSyncTag'
import { PriorityTag, StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useNowIso } from '../hooks/useNow'
import { useQueryFilter } from '../hooks/useQueryFilter'
import { SchemaForm } from '../engines/SchemaForm'
import { SchemaList } from '../engines/SchemaList'
import { StandardDetailPage } from '../engines/StandardDetailPage'
import { FORMS } from '../metadata/forms'
import { LISTS } from '../metadata/lists'
import { clearRetryKey, clockCached, executeClock, getCachedRecord, isOfflineMode, listCached, markNotificationRead, pendingClock, retryKey, submitCorrection, subscribeOffline, transitionRecord } from '../services/api'
import { readCachedDb } from '../services/api'
import { displayRecordValue, labelsFor } from '../services/api'
import { todayWorkDate } from '../services/api'
import { clockDecision, evaluateAccess } from '../store/eligibility'
import type { DemoRecord } from '../types/domain'
import { message } from '../ui/message'

const SITE_COORDS: Record<string, { latitude: number; longitude: number }> = {
  'site-mgd': { latitude: 23.7925, longitude: 90.4078 },
  'site-hrc': { latitude: 21.4272, longitude: 92.0058 },
}

export function ShiftsRostersPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'workforce.shift.manage') && !actorHas(actor, 'workforce.roster.manage')) {
    return <Alert type="warning" showIcon title="Access denied" description="Shifts and rosters are managed by HR." />
  }
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <SchemaList schema={LISTS.shifts} collection="shifts" createPath="/m/shifts/new" createPermission="workforce.shift.manage" />
      <SchemaList schema={LISTS.rosters} collection="rosters" createPath="/m/rosters/new" createPermission="workforce.roster.manage" />
    </Space>
  )
}

export function ClockPage() {
  const { actor, revision } = useActor()
  const [siteId, setSiteId] = useState(actor.siteIds[0] ?? '')
  const [latitude, setLatitude] = useState<string>('')
  const [longitude, setLongitude] = useState<string>('')
  const [, setOfflineTick] = useState(0)
  useEffect(() => subscribeOffline(() => setOfflineTick((value) => value + 1)), [])
  void revision
  if (!actorHas(actor, 'attendance.clock.execute')) {
    return <Alert type="warning" showIcon title="Access denied" description="Clock actions are available to employees who record attendance." />
  }
  const snapshot = clockCached(actor)
  const access = clockDecision(actor)
  const policy = readCachedDb().collections.attendancePolicies.find((row) => row.status === 'ACTIVE' && row.siteId === siteId)
  const locationRequired = policy?.requireLocation === true
  const coords = locationRequired
    ? (latitude.trim() && longitude.trim() ? { latitude: Number(latitude), longitude: Number(longitude) } : undefined)
    : policy?.requireLocation !== false ? SITE_COORDS[siteId] : undefined
  return (
    <div>
      <Typography.Title level={3}>Clock in / out</Typography.Title>
      <Typography.Paragraph type="secondary">
        The next action is chosen from your current attendance state. Times are recorded from this browser with source WEB.
      </Typography.Paragraph>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10}>
          <Card title="Current state">
            <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
              <div>Status: <StatusTag value={snapshot.state === 'OUT' ? 'NOT_STARTED' : snapshot.state === 'IN' ? 'CLOCKED_IN' : snapshot.state === 'BREAK' ? 'ON_BREAK' : 'CLOCKED_OUT'} /> {pendingClock(actor) ? <PendingSyncTag targetId={pendingClock(actor)!.targetId} /> : null}</div>
              <div>Shift: {snapshot.shift ? `${snapshot.shift.title} · ${String(snapshot.shift.startTime)}–${String(snapshot.shift.endTime)}` : 'No rostered shift today'}</div>
              <div>
                Work site
                <Select
                  style={{ width: '100%', marginTop: 8 }}
                  value={siteId}
                  onChange={setSiteId}
                  options={actor.siteIds.map((id) => ({ value: id, label: labelsFor(readCachedDb(), 'sites', id) }))}
                />
              </div>
              {locationRequired ? (
                <Space orientation="vertical" style={{ width: '100%' }}>
                  <Input aria-label="Latitude" placeholder="Latitude" value={latitude} onChange={(event) => setLatitude(event.target.value)} />
                  <Input aria-label="Longitude" placeholder="Longitude" value={longitude} onChange={(event) => setLongitude(event.target.value)} />
                </Space>
              ) : policy?.geofenceRequired ? (
                <Typography.Text type="secondary">
                  Mock location {SITE_COORDS[siteId] ? `${SITE_COORDS[siteId].latitude}, ${SITE_COORDS[siteId].longitude}` : 'unavailable'}
                </Typography.Text>
              ) : <Typography.Text type="secondary">Location is not required. Coordinates stay hidden.</Typography.Text>}
              {!access.allowed ? <Alert type="warning" showIcon title={access.message} description={`Reason ${access.reasonCode}. History remains on My attendance.`} action={<Link to={access.recovery}>View attendance history</Link>} /> : null}
              <Space wrap>
                {snapshot.actions.length === 0 ? <Typography.Text>Today’s attendance is closed.</Typography.Text> : null}
                {access.allowed ? snapshot.actions.map((action) => (
                  <Button
                    key={action}
                    type="primary"
                    onClick={async () => {
                      const actionKey = `clock-${action}`
                      const result = await executeClock(actor, action, { siteId, latitude: coords?.latitude, longitude: coords?.longitude, idempotencyKey: retryKey(actionKey) })
                      if (!result.ok) message.error(result.error.message)
                      else {
                        clearRetryKey(actionKey)
                        message.success(isOfflineMode() ? `${action.replaceAll('_', ' ')} queued. Pending Sync.` : `${action.replaceAll('_', ' ')} recorded`)
                      }
                    }}
                  >
                    {action.replaceAll('_', ' ')}
                  </Button>
                )) : null}
              </Space>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={14}>
          <Card title="Today’s events">
            {snapshot.events.length === 0 ? <Empty description={access.allowed ? 'No clock events yet today. Clock in to start the day.' : 'No new clock event can be recorded while this action is stopped.'} /> : (
              <Table
                rowKey="id"
                pagination={false}
                dataSource={snapshot.events}
                columns={[
                  { title: 'Event', dataIndex: 'eventType' },
                  { title: 'Time', dataIndex: 'occurredAt', render: (value: string) => dayjs(value).format('DD MMM YYYY HH:mm') },
                  { title: 'Source', dataIndex: 'source' },
                  { title: 'Site', dataIndex: 'siteId', render: (value: string) => labelsFor(readCachedDb(), 'sites', value) },
                ]}
              />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export function MyAttendancePage() {
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  void revision
  if (!actorHas(actor, 'attendance.record.view')) {
    return <Alert type="warning" showIcon title="Access denied" description="Attendance history is limited to your own records." />
  }
  const rows = listCached(actor, 'attendanceRecords')
  return (
    <div>
      <div className="page-head">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>My attendance</Typography.Title>
          <Typography.Text type="secondary">Personal history. Corrections go to the HR review queue.</Typography.Text>
        </div>
        {evaluateAccess(actor, { kind: 'command', permission: 'attendance.correction.create' }).allowed ? <Button type="primary" onClick={() => navigate('/attendance/correct')}>Request correction</Button> : <Typography.Text type="secondary">New corrections are stopped. History stays readable.</Typography.Text>}
      </div>
      <Table
        rowKey="id"
        dataSource={rows}
        locale={{ emptyText: <Empty description="No attendance records yet. Clock in to create today’s record." /> }}
        columns={[
          { title: 'Date', dataIndex: 'workDate' },
          { title: 'Clock in', dataIndex: 'clockInAt', render: (value: string) => value ? dayjs(value).format('DD MMM HH:mm') : '—' },
          { title: 'Clock out', dataIndex: 'clockOutAt', render: (value: string) => value ? dayjs(value).format('DD MMM HH:mm') : '—' },
          { title: 'Late min', dataIndex: 'lateMinutes' },
          { title: 'Status', dataIndex: 'status', render: (value: string, record: DemoRecord) => <Space wrap><StatusTag value={value} /><PendingSyncTag targetId={record.id} /></Space> },
          { title: 'Action', render: (_: unknown, record: DemoRecord) => evaluateAccess(actor, { kind: 'command', permission: 'attendance.correction.create' }).allowed ? <Link to={`/attendance/correct?record=${record.id}`}>Correct</Link> : '—' },
        ]}
      />
      <Card title="My correction requests" style={{ marginTop: 16 }}>
        <CorrectionMine />
      </Card>
    </div>
  )
}

function CorrectionMine() {
  const { actor } = useActor()
  const rows = listCached(actor, 'attendanceCorrections')
  if (!rows.length) return <Empty description="You have not submitted a correction." />
  return (
    <Table
      rowKey="id"
      pagination={false}
      dataSource={rows}
      columns={[
        { title: 'Ref', dataIndex: 'ref' },
        { title: 'Date', dataIndex: 'workDate' },
        { title: 'Requested', dataIndex: 'requestedOccurredAt', render: (value: string) => value ? dayjs(value).format('DD MMM HH:mm') : '—' },
        { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
      ]}
    />
  )
}

export function CorrectionRequestPage() {
  const { actor } = useActor()
  const navigate = useNavigate()
  const recordId = new URLSearchParams(window.location.search).get('record')
  const records = listCached(actor, 'attendanceRecords').slice().sort((a, b) => String(b.workDate).localeCompare(String(a.workDate)))
  const record = recordId ? getCachedRecord(actor, 'attendanceRecords', recordId) : null
  const fallback = records.find((row) => row.status === 'LATE' || row.status === 'MISSING_CHECKOUT') ?? records[0]
  if (!actorHas(actor, 'attendance.correction.create')) {
    return <Alert type="warning" showIcon title="Access denied" description="Only the employee can submit a correction for their own attendance." />
  }
  const correctionAccess = evaluateAccess(actor, { kind: 'command', permission: 'attendance.correction.create' })
  if (!correctionAccess.allowed) {
    return <Alert type="warning" showIcon title={correctionAccess.message} description="New corrections stay closed. Existing attendance history remains readable." action={<Link to="/attendance">View attendance history</Link>} />
  }
  const source = record?.ok ? record.data : fallback
  const initial = source ? {
    workDate: source.workDate,
    requestedEventType: source.clockOutAt ? 'CLOCK_IN' : source.clockInAt ? 'CLOCK_OUT' : 'CLOCK_IN',
    originalOccurredAt: source.clockOutAt ? source.clockOutAt : source.clockInAt,
    attendanceRecordId: source.id,
  } : { workDate: todayWorkDate(), requestedEventType: 'CLOCK_IN' }
  return (
    <Card>
      <Typography.Title level={3}>Attendance correction request</Typography.Title>
      <Typography.Paragraph type="secondary">HR compares the original punch with the time you request. Approval updates the attendance record.</Typography.Paragraph>
      <SchemaForm
        schema={FORMS.attendanceCorrection}
        initialValues={initial}
        submitLabel="Submit correction"
        onCancel={() => navigate('/attendance')}
        onSubmit={async (values) => {
          const result = await submitCorrection(actor, { ...values, attendanceRecordId: source?.id })
          if (!result.ok) return result.error.fields ?? { form: result.error.message }
          message.success(`${result.data.ref} sent to HR`)
          navigate('/attendance')
        }}
      />
    </Card>
  )
}

export function CorrectionQueuePage() {
  const { actor, revision } = useActor()
  const statuses = useQueryFilter('status')
  void revision
  if (!actorHas(actor, 'attendance.correction.approve')) {
    return <Alert type="warning" showIcon title="Access denied" description="Attendance correction review is limited to HR." />
  }
  const rows = listCached(actor, 'attendanceCorrections').filter((item) => statuses.length === 0 || statuses.includes(item.status))
  return (
    <div>
      <Typography.Title level={3}>Attendance corrections</Typography.Title>
      <Typography.Paragraph type="secondary">Open a request to compare the original event with the requested time, then approve or reject.</Typography.Paragraph>
      <Table
        rowKey="id"
        dataSource={rows}
        locale={{ emptyText: <Empty description="No correction requests in your queue." /> }}
        columns={[
          { title: 'Ref', dataIndex: 'ref' },
          { title: 'Employee', dataIndex: 'title' },
          { title: 'Date', dataIndex: 'workDate' },
          { title: 'Event', dataIndex: 'requestedEventType' },
          { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: 'Review', render: (_: unknown, record: DemoRecord) => <Link to={`/corrections/${record.id}`}>Open</Link> },
        ]}
      />
    </div>
  )
}

export function CorrectionReviewPage() {
  const { id = '' } = useParams()
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const [comment, setComment] = useState('')
  const [approvedValue, setApprovedValue] = useState<string>('')
  void revision
  if (!actorHas(actor, 'attendance.correction.approve') && !actorHas(actor, 'attendance.correction.create')) {
    if (actorHas(actor, 'attendance.record.view')) return <StandardDetailPage collection="attendanceCorrections" id={id} />
    return <Alert type="warning" showIcon title="Access denied" description="You cannot review this correction." />
  }
  const result = getCachedRecord(actor, 'attendanceCorrections', id)
  if (!result.ok) return <Alert type={result.error.status === 403 ? 'warning' : 'error'} title={result.error.message} />
  const record = result.data
  const db = readCachedDb()
  const canDecide = actorHas(actor, 'attendance.correction.approve') && record.status === 'PENDING'
  return (
    <div>
      <div className="detail-hero">
        <div>
          <Typography.Text type="secondary">{record.ref}</Typography.Text>
          <Typography.Title level={3} style={{ margin: '4px 0' }}>{record.title}</Typography.Title>
          <StatusTag value={record.status} />
        </div>
        <Button onClick={() => navigate(actor.id === 'hr_admin' ? '/corrections' : '/attendance')}>Back</Button>
      </div>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Original">
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Employee">{labelsFor(db, 'employees', record.employeeId)}</Descriptions.Item>
              <Descriptions.Item label="Work date">{String(record.workDate)}</Descriptions.Item>
              <Descriptions.Item label="Event">{String(record.originalEventType ?? '—')}</Descriptions.Item>
              <Descriptions.Item label="Recorded time">{record.originalOccurredAt ? dayjs(String(record.originalOccurredAt)).format('DD MMM YYYY HH:mm') : 'No original event'}</Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Requested">
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Event">{String(record.requestedEventType)}</Descriptions.Item>
              <Descriptions.Item label="Requested time">{record.requestedOccurredAt ? dayjs(String(record.requestedOccurredAt)).format('DD MMM YYYY HH:mm') : '—'}</Descriptions.Item>
              <Descriptions.Item label="Reason">{String(record.reason ?? '—')}</Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>
      {canDecide ? (
        <Card title="Decision" style={{ marginTop: 16 }}>
          <Form layout="vertical">
            <Form.Item label="Approved value" required extra="Final corrected timestamp. Defaults can be copied from the requested time.">
              <DatePicker
                showTime
                style={{ width: '100%' }}
                value={approvedValue ? dayjs(approvedValue) : record.requestedOccurredAt ? dayjs(String(record.requestedOccurredAt)) : null}
                onChange={(value) => setApprovedValue(value ? value.toISOString() : '')}
              />
            </Form.Item>
            <Form.Item label="Comment" extra="Required when rejecting.">
              <Input.TextArea rows={3} value={comment} onChange={(event) => setComment(event.target.value)} />
            </Form.Item>
            <Space>
              <Button
                type="primary"
                onClick={async () => {
                  const value = approvedValue || String(record.requestedOccurredAt ?? '')
                  const outcome = await transitionRecord(actor, 'attendanceCorrections', record.id, 'approve', {
                    comment,
                    approvedValue: value,
                    expectedVersion: record.version,
                  })
                  if (!outcome.ok) message.error(outcome.error.message)
                  else {
                    message.success('Correction approved and attendance recalculated')
                    navigate('/corrections')
                  }
                }}
              >
                Approve
              </Button>
              <Popconfirm
                title="Reject this request?"
                description="The employee will see the correction as rejected. A comment is required."
                okText="Reject request"
                okButtonProps={{ danger: true }}
                onConfirm={async () => {
                  const outcome = await transitionRecord(actor, 'attendanceCorrections', record.id, 'reject', {
                    comment,
                    expectedVersion: record.version,
                  })
                  if (!outcome.ok) message.error(outcome.error.message)
                  else {
                    message.success('Correction rejected')
                    navigate('/corrections')
                  }
                }}
              >
                <Button danger>Reject</Button>
              </Popconfirm>
            </Space>
          </Form>
        </Card>
      ) : (
        <Card style={{ marginTop: 16 }}>
          <Typography.Text>Decision: {record.status}. {record.approvedValue ? `Approved value ${dayjs(String(record.approvedValue)).format('DD MMM YYYY HH:mm')}.` : ''} {String(record.lastComment ?? '')}</Typography.Text>
        </Card>
      )}
    </div>
  )
}

export function SchedulePage() {
  const { actor, revision } = useActor()
  void revision
  const rosters = listCached(actor, 'rosters')
  const leave = listCached(actor, 'leaveRequests')
  return (
    <div>
      <Typography.Title level={3}>My schedule</Typography.Title>
      <Card title="Upcoming roster" style={{ marginBottom: 16 }}>
        {rosters.length === 0 ? <Empty description="No rostered shifts in your schedule." /> : (
          <Table
            rowKey="id"
            pagination={false}
            dataSource={rosters}
            columns={[
              { title: 'Date', dataIndex: 'workDate' },
              { title: 'Shift', dataIndex: 'shiftId', render: (value: string) => labelsFor(readCachedDb(), 'shifts', value) },
              { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            ]}
          />
        )}
      </Card>
      <Card title="Leave" extra={actorHas(actor, 'leave.request') ? <Link to="/m/leaveRequests/new">Request leave</Link> : null}>
        {leave.length === 0 ? <Empty description="No leave requests yet." /> : (
          <Table
            rowKey="id"
            pagination={false}
            dataSource={leave}
            columns={[
              { title: 'Ref', dataIndex: 'ref', render: (value: string, record: DemoRecord) => <Link to={`/m/leaveRequests/${record.id}`}>{value}</Link> },
              { title: 'Type', dataIndex: 'leaveType' },
              { title: 'Dates', render: (_: unknown, record: DemoRecord) => `${String(record.startDate)} → ${String(record.endDate)}` },
              { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            ]}
          />
        )}
      </Card>
    </div>
  )
}

export function InboxPage() {
  const { actor, revision } = useActor()
  void revision
  if (!actorHas(actor, 'inbox.view')) return <Alert type="warning" title="Access denied" description="Inbox is not available for this actor." />
  const rows = listCached(actor, 'notifications')
  return (
    <div>
      <Typography.Title level={3}>Inbox</Typography.Title>
      {rows.length === 0 ? <Empty description="No notifications." /> : (
        <Space orientation="vertical" style={{ width: '100%' }}>
          {rows.map((row) => (
            <Card key={row.id} size="small" title={<Space>{row.title} <StatusTag value={row.status} /></Space>}>
              <Typography.Paragraph>{String(row.body ?? '')}</Typography.Paragraph>
              <Space>
                <Link to={String(row.path || '/')}>Open</Link>
                {row.status === 'UNREAD' ? (
                  <Button size="small" onClick={async () => {
                    const result = await markNotificationRead(actor, row.id)
                    if (!result.ok) message.error(result.error.message)
                  }}>Mark read</Button>
                ) : null}
              </Space>
            </Card>
          ))}
        </Space>
      )}
    </div>
  )
}

export function ProfilePage() {
  const { actor } = useActor()
  if (!actor.employeeId) return <Alert type="warning" title="No employee profile" description="This actor is not linked to an employee record." />
  const result = getCachedRecord(actor, 'employees', actor.employeeId)
  if (!result.ok) return <Alert type="error" title={result.error.message} />
  const db = readCachedDb()
  const record = result.data
  return (
    <Card>
      <Typography.Title level={3}>Profile</Typography.Title>
      <Descriptions bordered column={{ xs: 1, md: 2 }}>
        {['employeeNo', 'firstName', 'lastName', 'workEmail', 'workPhone', 'jobTitle', 'employmentType', 'employmentStatus', 'primarySiteId', 'departmentId', 'teamId', 'managerEmployeeId', 'hireDate', 'attendanceRequired'].map((field) => (
          <Descriptions.Item key={field} label={field}>{field === 'employmentStatus' ? <StatusTag value={String(record[field] ?? record.status)} /> : displayRecordValue(db, record, field, record[field])}</Descriptions.Item>
        ))}
      </Descriptions>
    </Card>
  )
}

export function TeamAttendancePage() {
  const { actor, revision } = useActor()
  void revision
  if (actor.id !== 'team_leader' || !actorHas(actor, 'attendance.record.view')) {
    return <Alert type="warning" showIcon title="Access denied" description="Team attendance is read-only and limited to your team." />
  }
  const rows = listCached(actor, 'attendanceRecords')
  return (
    <div>
      <Typography.Title level={3}>Team attendance</Typography.Title>
      <Typography.Paragraph type="secondary">Read-only view of {actor.scopeMeaning}. Corrections stay with HR.</Typography.Paragraph>
      <Table
        rowKey="id"
        dataSource={rows}
        locale={{ emptyText: <Empty description="No attendance records for this team yet." /> }}
        columns={[
          { title: 'Date', dataIndex: 'workDate' },
          { title: 'Employee', dataIndex: 'title' },
          { title: 'Clock in', dataIndex: 'clockInAt', render: (value: string) => value ? dayjs(value).format('HH:mm') : '—' },
          { title: 'Clock out', dataIndex: 'clockOutAt', render: (value: string) => value ? dayjs(value).format('HH:mm') : '—' },
          { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
        ]}
      />
    </div>
  )
}

export function VerificationQueuePage() {
  const { actor, revision } = useActor()
  void revision
  if (!actorHas(actor, 'tasks.task.verify')) {
    return <Alert type="warning" showIcon title="Access denied" description="Task verification is limited to the team leader." />
  }
  const rows = listCached(actor, 'tasks').filter((row) => row.status === 'PENDING_VERIFICATION')
  return (
    <div>
      <Typography.Title level={3}>Task verification</Typography.Title>
      <Typography.Paragraph type="secondary">Open a submitted task and use Verify / Pass or Rework. Rework requires a comment.</Typography.Paragraph>
      {rows.length === 0 ? <Empty description="No tasks are waiting for verification."><Link to="/m/tasks">Open task assignment</Link></Empty> : (
        <Table
          rowKey="id"
          dataSource={rows}
          columns={[
            { title: 'Ref', dataIndex: 'ref' },
            { title: 'Task', dataIndex: 'title' },
            { title: 'Priority', dataIndex: 'priority', render: (value: string) => <PriorityTag value={value} /> },
            { title: 'Open', render: (_: unknown, record: DemoRecord) => <Link to={`/m/tasks/${record.id}`}>Review</Link> },
          ]}
        />
      )}
    </div>
  )
}

export function WorkloadPage() {
  const { actor, revision } = useActor()
  const now = useNowIso()
  void revision
  if (actor.id !== 'team_leader') return <Alert type="warning" title="Access denied" description="Workload is available to the team leader." />
  const employees = listCached(actor, 'employees')
  const tasks = listCached(actor, 'tasks')
  const rows = employees.map((employee) => {
    const assigned = tasks.filter((task) => Array.isArray(task.assigneeEmployeeIds) && task.assigneeEmployeeIds.includes(employee.id))
    return {
      id: employee.id,
      name: employee.title,
      open: assigned.filter((task) => !['DONE', 'CANCELLED'].includes(task.status)).length,
      overdue: assigned.filter((task) => task.status === 'OVERDUE' || (task.dueAt && String(task.dueAt) < now && task.status !== 'DONE')).length,
      verification: assigned.filter((task) => task.status === 'PENDING_VERIFICATION').length,
    }
  })
  return (
    <div>
      <Typography.Title level={3}>Team workload</Typography.Title>
      <Table
        rowKey="id"
        dataSource={rows}
        columns={[
          { title: 'Employee', dataIndex: 'name' },
          { title: 'Open tasks', dataIndex: 'open' },
          { title: 'Overdue', dataIndex: 'overdue' },
          { title: 'Awaiting verification', dataIndex: 'verification' },
        ]}
      />
    </div>
  )
}

export function WorkforceReportsPage() {
  const { actor, revision } = useActor()
  void revision
  if (!actorHas(actor, 'report.workforce.view')) {
    return <Alert type="warning" showIcon title="Access denied" description="Workforce reports are available to HR." />
  }
  const employees = listCached(actor, 'employees')
  const records = listCached(actor, 'attendanceRecords').filter((row) => row.workDate === todayWorkDate())
  const corrections = listCached(actor, 'attendanceCorrections')
  const leave = listCached(actor, 'leaveRequests')
  return (
    <ReportCards
      title="Workforce reports"
      items={[
        ['Active headcount', employees.filter((row) => row.status === 'ACTIVE').length],
        ['Present today', records.filter((row) => row.status === 'PRESENT' || row.status === 'LATE').length],
        ['Late today', records.filter((row) => row.status === 'LATE').length],
        ['On leave', employees.filter((row) => row.status === 'ON_LEAVE').length],
        ['Missing checkout', listCached(actor, 'attendanceRecords').filter((row) => row.status === 'MISSING_CHECKOUT').length],
        ['Pending corrections', corrections.filter((row) => row.status === 'PENDING').length],
        ['Pending leave', leave.filter((row) => row.status === 'PENDING').length],
        ['Rostered today', listCached(actor, 'rosters').filter((row) => row.workDate === todayWorkDate()).length],
      ]}
    />
  )
}

export function TeamReportsPage() {
  const { actor, revision } = useActor()
  void revision
  if (!actorHas(actor, 'report.team.view')) {
    return <Alert type="warning" showIcon title="Access denied" description="Team reports are available to the team leader." />
  }
  const tasks = listCached(actor, 'tasks')
  const today = todayWorkDate()
  return (
    <ReportCards
      title="Team reports"
      items={[
        ['Pending work', tasks.filter((row) => !['DONE', 'CANCELLED'].includes(row.status)).length],
        ['Overdue', tasks.filter((row) => row.status === 'OVERDUE').length],
        ['Needs decision', tasks.filter((row) => row.status === 'PENDING_VERIFICATION').length + listCached(actor, 'approvals').filter((row) => row.status === 'PENDING').length],
        ['Completed today', tasks.filter((row) => row.status === 'DONE' && String(row.updatedAt).slice(0, 10) === today).length],
        ['Team members', listCached(actor, 'employees').length],
        ['Late or missing', listCached(actor, 'attendanceRecords').filter((row) => row.status === 'LATE' || row.status === 'MISSING_CHECKOUT').length],
      ]}
    />
  )
}

function ReportCards({ title, items }: { title: string; items: Array<[string, number]> }) {
  const data = useMemo(() => items, [items])
  return (
    <div>
      <Typography.Title level={3}>{title}</Typography.Title>
      <Row gutter={[16, 16]}>
        {data.map(([label, value]) => (
          <Col xs={12} md={8} key={label}>
            <Card><Statistic title={label} value={value} /></Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
