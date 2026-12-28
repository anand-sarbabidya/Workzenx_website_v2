import { Alert, Button, Card, Col, DatePicker, Input, Row, Segmented, Select, Space, Table, Typography } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useNowIso } from '../hooks/useNow'
import { useQueryFilter } from '../hooks/useQueryFilter'
import { SchemaForm } from '../engines/SchemaForm'
import { SchemaList } from '../engines/SchemaList'
import { StandardDetailPage } from '../engines/StandardDetailPage'
import { FORMS } from '../metadata/forms'
import { LISTS } from '../metadata/lists'
import { createRecord, getCachedRecord, listCached, optionsCached } from '../services/api'
import { readCachedDb } from '../services/api'
import { addActionItem, convertActionItem, roomConflictSync, saveMeetingNotes } from '../services/api'
import { labelsFor } from '../services/api'
import { RecordList } from '../components/RecordList'
import { message } from '../ui/message'

type CalendarMode = 'day' | 'week' | 'month'

function startOfDay(value: Dayjs): Dayjs {
  return value.startOf('day')
}

function dhakaNow(): Dayjs {
  return dayjs().add(6 * 60 + new Date().getTimezoneOffset(), 'minute')
}

function dhakaStamp(iso: string): Dayjs {
  return dayjs(iso).add(6 * 60 + new Date().getTimezoneOffset(), 'minute')
}

export function MeetingCalendarPage() {
  const { actor } = useActor()
  const [mode, setMode] = useState<CalendarMode>('week')
  const [cursor, setCursor] = useState(dhakaNow())
  const statuses = useQueryFilter('status')
  const overdue = useQueryFilter('overdue')
  const now = useNowIso()
  const meetings = listCached(actor, 'meetings').filter((item) => {
    if (statuses.length && !statuses.includes(item.status)) return false
    if (overdue.includes('1') && !(item.status === 'SCHEDULED' && String(item.endsAt) < now)) return false
    return true
  })
  const range = useMemo(() => {
    if (mode === 'day') return { start: startOfDay(cursor), end: startOfDay(cursor).add(1, 'day') }
    if (mode === 'week') return { start: cursor.startOf('week'), end: cursor.startOf('week').add(7, 'day') }
    return { start: cursor.startOf('month'), end: cursor.startOf('month').add(1, 'month') }
  }, [cursor, mode])
  const visible = meetings.filter((item) => {
    const start = dhakaStamp(String(item.startsAt))
    return start.isAfter(range.start.subtract(1, 'millisecond')) && start.isBefore(range.end)
  })
  const days = mode === 'day' ? [range.start] : mode === 'week'
    ? Array.from({ length: 7 }, (_, index) => range.start.add(index, 'day'))
    : Array.from({ length: range.end.diff(range.start, 'day') }, (_, index) => range.start.add(index, 'day'))

  if (!actorHas(actor, 'meetings.meeting.view')) {
    return <Alert type="warning" showIcon title="Access denied" description="You cannot view meetings." />
  }

  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Card
        title="Calendar"
        extra={
          <Space wrap>
            <Segmented value={mode} onChange={(value) => setMode(value as CalendarMode)} options={[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }, { label: 'Month', value: 'month' }]} />
            <Button onClick={() => setCursor(cursor.subtract(1, mode))}>Previous</Button>
            <Button onClick={() => setCursor(dhakaNow())}>Today</Button>
            <Button onClick={() => setCursor(cursor.add(1, mode))}>Next</Button>
            {actorHas(actor, 'meetings.meeting.create') ? <Link to="/meetings/new"><Button type="primary">Create meeting</Button></Link> : null}
          </Space>
        }
      >
        <Typography.Paragraph type="secondary">{range.start.format('DD MMM YYYY')} – {range.end.subtract(1, 'day').format('DD MMM YYYY')}</Typography.Paragraph>
        {visible.length === 0 ? <Alert type="info" title="No meetings in this range." /> : null}
        <Row gutter={[12, 12]}>
          {days.map((day) => {
            const dayMeetings = visible.filter((item) => dhakaStamp(String(item.startsAt)).isSame(day, 'day'))
            return (
              <Col xs={24} md={mode === 'month' ? 8 : mode === 'week' ? 12 : 24} xl={mode === 'month' ? 6 : mode === 'week' ? 8 : 24} key={day.toISOString()}>
                <Card size="small" title={day.format('ddd DD MMM')}>
                  {dayMeetings.length === 0 ? <Typography.Text type="secondary">No meetings</Typography.Text> : (
                    <RecordList
                      dataSource={dayMeetings}
                      renderItem={(item) => (
                        <RecordList.Item>
                          <Link to={`/meetings/${item.id}`}>{dhakaStamp(String(item.startsAt)).format('HH:mm')} · {item.title}</Link>
                        </RecordList.Item>
                      )}
                    />
                  )}
                </Card>
              </Col>
            )
          })}
        </Row>
      </Card>
      <SchemaList schema={LISTS.meetings} collection="meetings" createPath={actorHas(actor, 'meetings.meeting.create') ? '/meetings/new' : undefined} createPermission="meetings.meeting.create" />
    </Space>
  )
}

export function MeetingCreatePage() {
  const { actor } = useActor()
  const navigate = useNavigate()
  const [conflict, setConflict] = useState<string | null>(null)
  if (!actorHas(actor, 'meetings.meeting.create')) {
    return <Alert type="warning" showIcon title="Access denied" description="You cannot create meetings." />
  }
  return (
    <Card>
      <Typography.Title level={3}>Create meeting</Typography.Title>
      {conflict ? <Alert style={{ marginBottom: 16 }} type="error" showIcon title="Room conflict" description={conflict} /> : <Alert style={{ marginBottom: 16 }} type="info" showIcon title="Room availability is checked as you choose the room and times." />}
      <SchemaForm
        schema={FORMS.meeting}
        initialValues={{ timezone: 'Asia/Dhaka', participantEmployeeIds: actor.employeeId ? [actor.employeeId] : [] }}
        submitLabel="Create meeting"
        onCancel={() => navigate('/meetings')}
        onValuesChange={(values) => {
          const clash = roomConflictSync(values.locationId ? String(values.locationId) : undefined, values.startsAt ? String(values.startsAt) : undefined, values.endsAt ? String(values.endsAt) : undefined)
          setConflict(clash ? `${clash.ref} · ${clash.title} already uses this room from ${String(clash.startsAt)} to ${String(clash.endsAt)}.` : null)
        }}
        onSubmit={async (values) => {
          const clash = roomConflictSync(values.locationId ? String(values.locationId) : undefined, String(values.startsAt ?? ''), String(values.endsAt ?? ''))
          if (clash) return { locationId: `${clash.ref} already books this room during that time.` }
          const result = await createRecord(actor, 'meetings', 'meetings.meeting.create', values)
          if (!result.ok) return result.error.fields ?? { form: result.error.message }
          message.success(`${result.data.ref} scheduled`)
          navigate(`/meetings/${result.data.id}`)
        }}
      />
    </Card>
  )
}

export function MeetingDetailPage() {
  const { id = '' } = useParams()
  const { actor, revision } = useActor()
  const [minutes, setMinutes] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState<string>()
  const [dueAt, setDueAt] = useState<Dayjs | null>(null)
  void revision
  const result = getCachedRecord(actor, 'meetings', id)
  if (!result.ok) return <Alert type={result.error.status === 403 ? 'warning' : 'error'} title={result.error.message} />
  const meeting = result.data
  const actionItems = Array.isArray(meeting.actionItems) ? meeting.actionItems as Array<Record<string, unknown>> : []
  const agenda = Array.isArray(meeting.agendaItems) ? meeting.agendaItems as Array<Record<string, unknown>> : []
  const employeeOptions = optionsCached(actor, 'employees')
  const employees = employeeOptions.ok ? employeeOptions.data : []
  const canManage = actorHas(actor, 'meetings.meeting.create') && meeting.organizerEmployeeId === actor.employeeId
  const minuteValue = minutes ?? String(meeting.minutes ?? '')

  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <StandardDetailPage collection="meetings" id={id} editPath={canManage ? `/m/meetings/${id}/edit` : undefined} editPermission={canManage ? 'meetings.meeting.create' : undefined} />
      <Card title="Agenda">
        {agenda.length === 0 ? <Typography.Text type="secondary">No agenda items were added.</Typography.Text> : (
          <ol>{agenda.map((item, index) => <li key={index}>{String(item.title ?? item)}</li>)}</ol>
        )}
      </Card>
      <Card title="Minutes">
        {canManage ? (
          <Space orientation="vertical" style={{ width: '100%' }}>
            <Input.TextArea rows={5} value={minuteValue} onChange={(event) => setMinutes(event.target.value)} placeholder="Record decisions, discussion, and follow-up." />
            <Button type="primary" onClick={async () => {
              const saved = await saveMeetingNotes(actor, meeting.id, minuteValue, meeting.version)
              if (!saved.ok) {
                message.error(saved.error.message)
                return
              }
              message.success('Minutes saved')
              setMinutes(null)
            }}>Save minutes</Button>
          </Space>
        ) : <Typography.Paragraph>{String(meeting.minutes || 'Minutes have not been recorded.')}</Typography.Paragraph>}
      </Card>
      <Card title="Action items">
        {canManage ? (
          <Space wrap style={{ marginBottom: 16 }}>
            <Input placeholder="Action item title" value={title} onChange={(event) => setTitle(event.target.value)} style={{ width: 240 }} />
            <Select
              placeholder="Assignee"
              style={{ width: 240 }}
              value={assignee}
              onChange={setAssignee}
              options={employees.map((item) => ({ label: item.label, value: item.value }))}
            />
            <DatePicker showTime value={dueAt} onChange={setDueAt} />
            <Button onClick={async () => {
              const saved = await addActionItem(actor, meeting.id, { title, assigneeEmployeeId: assignee ?? '', dueAt: dueAt?.toISOString() ?? '' }, meeting.version)
              if (!saved.ok) {
                message.error(saved.error.fields ? Object.values(saved.error.fields)[0] : saved.error.message)
                return
              }
              message.success('Action item added')
              setTitle('')
              setAssignee(undefined)
              setDueAt(null)
            }}>Add action item</Button>
          </Space>
        ) : null}
        <Table
          rowKey={(row) => String(row.id)}
          dataSource={actionItems}
          pagination={false}
          locale={{ emptyText: 'No action items yet.' }}
          columns={[
            { title: 'Item', dataIndex: 'title' },
            { title: 'Assignee', render: (_, row) => labelsFor(readCachedDb(), 'employees', row.assigneeEmployeeId) },
            { title: 'Due', dataIndex: 'dueAt', render: (value: unknown) => value ? String(value).replace('T', ' ').slice(0, 16) : '—' },
            { title: 'Status', dataIndex: 'status', render: (value: unknown) => <StatusTag value={String(value ?? 'OPEN')} /> },
            {
              title: '',
              render: (_, row) => row.taskId
                ? <Link to={`/m/tasks/${String(row.taskId)}`}>Open task</Link>
                : canManage && actorHas(actor, 'tasks.task.create')
                  ? <Button onClick={async () => {
                    const saved = await convertActionItem(actor, meeting.id, String(row.id), meeting.version)
                    if (!saved.ok) {
                      message.error(saved.error.message)
                      return
                    }
                    message.success(`${saved.data.ref} created`)
                  }}>Convert to Task</Button>
                  : null,
            },
          ]}
        />
      </Card>
    </Space>
  )
}

export function MeetingActionsPage() {
  const { actor } = useActor()
  const meetings = listCached(actor, 'meetings')
  const pending = useQueryFilter('pending')
  const rows = meetings.flatMap((meeting) => {
    const items = Array.isArray(meeting.actionItems) ? meeting.actionItems as Array<Record<string, unknown>> : []
    return items.map((item) => ({ ...item, meetingId: meeting.id, meetingRef: meeting.ref, meetingTitle: meeting.title, meetingVersion: meeting.version })) as Array<Record<string, unknown>>
  }).filter((item) => !pending.includes('1') || !item.taskId)
  if (!actorHas(actor, 'meetings.meeting.view')) return <Alert type="warning" title="Access denied" />
  return (
    <Card title="Action items">
      <Table
        rowKey={(row) => String(row.id)}
        dataSource={rows}
        pagination={false}
        locale={{ emptyText: 'No action items on meetings in your scope.' }}
        columns={[
          { title: 'Item', dataIndex: 'title' },
          { title: 'Meeting', render: (_, row) => <Link to={`/meetings/${String(row.meetingId)}`}>{String(row.meetingRef)} · {String(row.meetingTitle)}</Link> },
          { title: 'Assignee', render: (_, row) => labelsFor(readCachedDb(), 'employees', row.assigneeEmployeeId) },
          { title: 'Status', dataIndex: 'status', render: (value: unknown) => <StatusTag value={String(value ?? 'OPEN')} /> },
          { title: 'Task', render: (_, row) => row.taskId ? <Link to={`/m/tasks/${String(row.taskId)}`}>Open task</Link> : 'Not converted' },
        ]}
      />
    </Card>
  )
}
