import { Alert, App, Button, Card, Col, Drawer, Empty, Input, Row, Select, Space, Statistic, Table, Typography } from 'antd'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { routeAccess } from '../auth/access'
import { actorHas } from '../auth/actors'
import { HandoffNote } from '../components/HandoffNote'
import { PendingSyncTag } from '../components/PendingSyncTag'
import { PriorityTag, StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useNowIso } from '../hooks/useNow'
import { matchesQuery, useQueryFilter } from '../hooks/useQueryFilter'
import { SchemaForm } from '../engines/SchemaForm'
import { SchemaList } from '../engines/SchemaList'
import { StandardDetailPage } from '../engines/StandardDetailPage'
import { FORMS } from '../metadata/forms'
import { LISTS } from '../metadata/lists'
import { createRecord, getCachedRecord, listCached, transitionRecord } from '../services/api'
import { todayWorkDate } from '../services/api'
import { readCachedDb } from '../services/api'
import { labelsFor } from '../services/api'
import {
  checklistFor,
  assignRooms,
  assignWorkOrder,
  defaultCleanChecklist,
  inspectRoom,
  lookupAsset,
  clearRetryKey,
  isOfflineMode,
  retryKey,
  reportAssetIssue,
  runWorkAction,
  saveCleaningDraft,
  saveWorkDraft,
  submitCleaning,
  triageRequest,
  verifyWorkOrder,
} from '../services/api'
import type { DemoRecord } from '../types/domain'
import type { FormSchema } from '../types/schema'
import { RecordList } from '../components/RecordList'
import { MobileActionSheet } from '../components/MobileActionSheet'
import { message } from '../ui/message'
import { RoomInventoryBoard } from './RoomInventory'
import { resolveWorkContext } from '../store/context'
import { activeRestriction, eligibilityReason, fixtureActive, roomBlocks, workspaceBlocksOperations } from '../store/housekeepingConfig'

const PRIORITY_OPTIONS = [
  { label: 'Low', value: 'LOW' },
  { label: 'Medium', value: 'MEDIUM' },
  { label: 'High', value: 'HIGH' },
  { label: 'Critical', value: 'CRITICAL' },
]

const ISSUE_OPTIONS = [
  { label: 'Electrical', value: 'Electrical' },
  { label: 'Plumbing', value: 'Plumbing' },
  { label: 'HVAC', value: 'HVAC' },
  { label: 'Cleaning', value: 'Cleaning' },
  { label: 'General', value: 'General' },
]

function useDb() {
  const { revision } = useActor()
  void revision
  return readCachedDb()
}

function roomName(roomId: unknown): string {
  const db = readCachedDb()
  return labelsFor(db, 'rooms', roomId)
}

export function TodayRoomsPage() {
  const { actor } = useActor()
  const db = useDb()
  const now = useNowIso()
  const statuses = useQueryFilter('status')
  const overdue = useQueryFilter('overdue')
  const openOnly = useQueryFilter('open')
  const rooms = listCached(actor, 'housekeepingAssignments').filter((item) => {
    if (!matchesQuery(item.status, statuses)) return false
    if (overdue.includes('1') && !(item.status !== 'READY' && item.slaDueAt && String(item.slaDueAt) < now)) return false
    if (openOnly.includes('1') && item.status === 'READY') return false
    return true
  })
  const groups = [
    { title: 'To accept', statuses: ['ASSIGNED'] },
    { title: 'In progress', statuses: ['ACCEPTED', 'IN_PROGRESS'] },
    { title: 'Rework', statuses: ['REWORK'] },
    { title: 'Waiting inspection', statuses: ['PENDING_INSPECTION'] },
    { title: 'Completed today', statuses: ['READY'] },
  ]
  if (!actorHas(actor, 'housekeeping.assignment.view')) return <Alert type="warning" title="Access denied" description="You cannot view today’s rooms." />
  return (
    <div>
      <Typography.Title level={3}>Today’s rooms</Typography.Title>
      <Typography.Paragraph type="secondary">Open a room to accept, start, and submit the clean. Status changes only through those actions.</Typography.Paragraph>
      {rooms.length === 0 ? <Empty description="No rooms are assigned to you." /> : (
        <Row gutter={[16, 16]}>
          {groups.map((group) => (
            <Col xs={24} lg={12} key={group.title}>
              <Card title={group.title}>
                <RecordList
                  dataSource={rooms.filter((item) => group.statuses.includes(item.status))}
                  emptyText={'None'}
                  renderItem={(item) => (
                    <RecordList.Item actions={[<Link key="open" to={`/hk/rooms/${item.id}`}>Open</Link>]}>
                      <RecordList.Item.Meta
                        title={`${item.ref} · ${roomName(item.roomId)}`}
                        description={`${String(item.serviceType ?? '').replaceAll('_', ' ')} · ${String(item.priority ?? '')}`}
                      />
                      <Space wrap><StatusTag value={item.status} /><PendingSyncTag targetId={item.id} /></Space>
                    </RecordList.Item>
                  )}
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}
      <Typography.Paragraph type="secondary" style={{ marginTop: 16 }}>{db.collections.rooms.filter((room) => room.siteId === actor.siteIds[0] && room.status === 'DND').length} rooms are on do-not-disturb at this site.</Typography.Paragraph>
    </div>
  )
}

export function ExecuteCleaningPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const navigate = useNavigate()
  const db = useDb()
  const [draft, setDraft] = useState<Record<string, unknown>>({})
  const [conflict, setConflict] = useState<string | null>(null)
  const result = getCachedRecord(actor, 'housekeepingAssignments', id)
  if (!actorHas(actor, 'housekeeping.cleaning.execute')) return <Alert type="warning" title="Access denied" description="You cannot execute room cleaning." />
  if (!result.ok) return <Alert type={result.error.status === 403 ? 'warning' : 'error'} title={result.error.message} />
  const assignment = result.data
  const room = db.collections.rooms.find((item) => item.id === assignment.roomId)
  const checklist = Array.isArray(assignment.checklist) && assignment.checklist.length
    ? assignment.checklist as Array<{ id: string; label: string; required: boolean; photoRequired?: boolean }>
    : defaultCleanChecklist().map((item) => ({ ...item, photoRequired: false }))
  const schema = cleaningSchema(checklist)
  const canEdit = ['ACCEPTED', 'IN_PROGRESS', 'REWORK'].includes(assignment.status)

  const run = async (action: 'accept' | 'start') => {
    const next = await transitionRecord(actor, 'housekeepingAssignments', assignment.id, action, { expectedVersion: assignment.version })
    if (!next.ok) {
      if (next.error.status === 409) setConflict(next.error.message)
      message.error(next.error.message)
      return
    }
    message.success(`${assignment.ref} is now ${next.data.status.replaceAll('_', ' ')}`)
  }

  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <div className="detail-hero sticky-actions">
        <div>
          <Typography.Text type="secondary">{assignment.ref}</Typography.Text>
          <Typography.Title level={3} style={{ margin: '4px 0' }}>{room?.title ?? assignment.title}</Typography.Title>
          <Space wrap>
            <StatusTag value={assignment.status} />
            <PendingSyncTag targetId={assignment.id} />
            <Typography.Text>{String(assignment.serviceType ?? '').replaceAll('_', ' ')}</Typography.Text>
            <Typography.Text>Checklist version {String(assignment.checklistVersion ?? 'legacy')}</Typography.Text>
          </Space>
        </div>
        <MobileActionSheet
          actions={[
            ...(assignment.status === 'ASSIGNED' ? [{ key: 'accept', label: 'Accept', primary: true, onClick: () => { void run('accept') } }] : []),
            ...(assignment.status === 'ACCEPTED' || assignment.status === 'REWORK' ? [{ key: 'start', label: 'Start cleaning', primary: true, onClick: () => { void run('start') } }] : []),
            ...(assignment.status === 'IN_PROGRESS' ? [{
              key: 'submit',
              label: 'Submit inspection',
              primary: true,
              onClick: () => {
                void (async () => {
                  const payload = { ...cleaningInitial(assignment), ...draft }
                  const actionKey = `clean-${assignment.id}`
                  const submitted = await submitCleaning(actor, assignment.id, payload, assignment.version, retryKey(actionKey))
                  if (!submitted.ok) {
                    if (submitted.error.status === 409) setConflict(submitted.error.message)
                    message.error(submitted.error.message)
                    return
                  }
                  clearRetryKey(actionKey)
                  message.success(isOfflineMode() ? `${assignment.ref} queued. Pending Sync.` : submitted.data.serviceRequestId ? `${assignment.ref} submitted and a service request was opened` : `${assignment.ref} submitted for inspection`)
                  if (!isOfflineMode()) navigate('/hk/rooms')
                })()
              },
            }] : []),
          ]}
          fallback={(
            <Space wrap>
              {assignment.status === 'ASSIGNED' ? <Button type="primary" onClick={() => run('accept')}>Accept</Button> : null}
              {assignment.status === 'ACCEPTED' || assignment.status === 'REWORK' ? <Button type="primary" onClick={() => run('start')}>Start cleaning</Button> : null}
              {assignment.status === 'IN_PROGRESS' ? (
                <Button
                  type="primary"
                  onClick={async () => {
                    const payload = { ...cleaningInitial(assignment), ...draft }
                    const actionKey = `clean-${assignment.id}`
                    const submitted = await submitCleaning(actor, assignment.id, payload, assignment.version, retryKey(actionKey))
                    if (!submitted.ok) {
                      if (submitted.error.status === 409) setConflict(submitted.error.message)
                      message.error(submitted.error.message)
                      return
                    }
                    clearRetryKey(actionKey)
                    message.success(isOfflineMode() ? `${assignment.ref} queued. Pending Sync.` : submitted.data.serviceRequestId ? `${assignment.ref} submitted and a service request was opened` : `${assignment.ref} submitted for inspection`)
                    if (!isOfflineMode()) navigate('/hk/rooms')
                  }}
                >
                  Submit inspection
                </Button>
              ) : null}
            </Space>
          )}
        />
      </div>
      {conflict ? <Alert type="warning" showIcon title="This assignment changed" description={conflict} action={<Button size="small" onClick={() => window.location.reload()}>Reload</Button>} /> : null}
      {assignment.status === 'REWORK' ? <Alert type="warning" showIcon title="Rework requested" description={String(assignment.inspectionNotes || assignment.lastComment || 'The supervisor returned this room.')} /> : null}
      <HandoffNote assignment={assignment} />
      {assignment.status === 'ASSIGNED' ? <Alert type="info" showIcon title="Accept the room before starting the clean." /> : null}
      {checklist.some((item) => item.photoRequired) ? <Alert type="info" showIcon title="Photo required" description="The frozen checklist requires a photo before submission." /> : null}
      {assignment.releaseNote ? <Alert type="warning" showIcon title="Release is separate" description={String(assignment.releaseNote)} /> : null}
      {canEdit ? (
        <Card title="Cleaning record">
          <SchemaForm
            schema={schema}
            initialValues={cleaningInitial(assignment)}
            submitLabel="Save progress"
            onValuesChange={setDraft}
            onCancel={() => navigate('/hk/rooms')}
            onSubmit={async (values) => {
              setDraft(values)
              const saved = await saveCleaningDraft(actor, assignment.id, values, assignment.version)
              if (!saved.ok) {
                if (saved.error.status === 409) setConflict(saved.error.message)
                return saved.error.fields ?? { form: saved.error.message }
              }
              message.success('Cleaning progress saved')
            }}
          />
        </Card>
      ) : assignment.status === 'ASSIGNED' ? null : (
        <StandardDetailPage collection="housekeepingAssignments" id={assignment.id} />
      )}
    </Space>
  )
}

function cleaningInitial(assignment: DemoRecord): Record<string, unknown> {
  return {
    checklistResponses: assignment.checklistResponses ?? {},
    linenUsage: assignment.linenUsage ?? [],
    amenityUsage: assignment.amenityUsage ?? [],
    minibarNotes: assignment.minibarNotes ?? '',
    issueFound: assignment.issueFound === true,
    issueCategory: assignment.issueCategory ?? undefined,
    issueDescription: assignment.issueDescription ?? '',
    evidence: assignment.attachments ?? [],
    notes: assignment.notes ?? '',
  }
}

function cleaningSchema(checklist: Array<{ id: string; label: string; required: boolean }>): FormSchema {
  return {
    key: 'cleaning',
    title: 'Room cleaning',
    endpoint: '/housekeeping/cleaning',
    permission: 'housekeeping.cleaning.execute',
    sections: [{
      key: 'clean',
      title: 'Execute room cleaning',
      fields: [
        { name: 'checklistResponses', label: 'Checklist', type: 'checklist', description: 'Required items must be checked before submission.', checklistItems: checklist },
        { name: 'linenUsage', label: 'Linen usage', type: 'repeatable', description: 'Quantity must be 0 or more.', repeatableFields: [
          { name: 'item', label: 'Linen item', type: 'text' },
          { name: 'qty', label: 'Quantity', type: 'number' },
        ] },
        { name: 'amenityUsage', label: 'Amenity usage', type: 'repeatable', description: 'Quantity must be 0 or more.', repeatableFields: [
          { name: 'item', label: 'Amenity', type: 'text' },
          { name: 'qty', label: 'Quantity', type: 'number' },
        ] },
        { name: 'minibarNotes', label: 'Minibar notes', type: 'textarea', description: 'Observed or refilled minibar items.' },
        { name: 'issueFound', label: 'Issue found', type: 'switch', description: 'Creates a facility service request when you submit inspection.' },
        { name: 'issueCategory', label: 'Issue category', type: 'select', options: ISSUE_OPTIONS, visibleWhen: { field: 'issueFound', equals: true }, requiredWhen: { field: 'issueFound', equals: true } },
        { name: 'issueDescription', label: 'Issue details', type: 'textarea', visibleWhen: { field: 'issueFound', equals: true }, requiredWhen: { field: 'issueFound', equals: true } },
        { name: 'evidence', label: 'Evidence', type: 'upload', description: 'Before and after photos. Files stay in this browser demo.' },
        { name: 'notes', label: 'Cleaning notes', type: 'textarea', description: 'Notes for the supervisor.' },
      ],
    }],
  }
}

export function HandoverPage() {
  const { actor } = useActor()
  const db = useDb()
  const rows = listCached(actor, 'handovers')
  if (!actorHas(actor, 'housekeeping.handover.manage')) return <Alert type="warning" title="Access denied" description="You cannot manage shift handovers." />
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} lg={10}>
        <Card title="Log handover">
          <SchemaForm
            schema={FORMS.handover}
            initialValues={{ shiftDate: todayWorkDate() }}
            submitLabel="Save handover"
            onSubmit={async (values) => {
              const result = await createRecord(actor, 'handovers', 'housekeeping.handover.manage', values)
              if (!result.ok) return result.error.fields ?? { form: result.error.message }
              message.success(`${result.data.ref} saved`)
            }}
          />
        </Card>
      </Col>
      <Col xs={24} lg={14}>
        <Card title="Recent handovers">
          {rows.length === 0 ? <Empty description="No handover notes yet." /> : (
            <RecordList
              dataSource={rows}
              renderItem={(item) => (
                <RecordList.Item>
                  <RecordList.Item.Meta title={`${item.ref} · ${String(item.shiftDate)}`} description={String(item.notes)} />
                </RecordList.Item>
              )}
            />
          )}
          <Typography.Text type="secondary">{db.collections.handovers.length} handover records in the demo store.</Typography.Text>
        </Card>
      </Col>
    </Row>
  )
}

export function RoomBoardPage() {
  const { actor } = useActor()
  const db = useDb()
  const [open, setOpen] = useState(false)
  const [floor, setFloor] = useState<string>()
  const [view, setView] = useState<'board' | 'list'>('board')
  const [selectedRoom, setSelectedRoom] = useState<string>()
  const [staffQuery, setStaffQuery] = useState('')
  const [params] = useSearchParams()
  const statusFilter = useQueryFilter('status')
  const roomParam = params.get('room')
  const chosenId = selectedRoom ?? roomParam ?? undefined
  const businessId = resolveWorkContext(actor).businessId
  const scopedRooms = listCached(actor, 'rooms')
  const rooms = (actor.siteIds.length && actor.id !== 'first_admin' ? scopedRooms.filter((room) => actor.siteIds.includes(String(room.siteId))) : scopedRooms.filter((room) => !businessId || room.businessId === businessId)).filter((room) => !floor || String(room.floorId) === floor)
  const assignments = listCached(actor, 'housekeepingAssignments')
  const today = todayWorkDate()
  const blocked = workspaceBlocksOperations(db, businessId)
  const eligible = rooms.filter((room) => room.status === 'DIRTY' && roomBlocks(db, room).length === 0 && !assignments.some((item) => item.roomId === room.id && item.serviceDate === today && !['READY', 'CANCELLED'].includes(item.status)))
  const columns = ['DIRTY', 'ASSIGNED', 'CLEANING', 'PENDING_INSPECTION', 'REWORK', 'READY', 'INSPECTED', 'HELD', 'DND', 'OOO'].filter((status) => statusFilter.length === 0 || statusFilter.includes(status))
  const floors = [...new Set(rooms.map((room) => String(room.floorId ?? '')).filter(Boolean))]
  const staff = listCached(actor, 'employees').filter((row) => row.status === 'ACTIVE' && `${row.ref} ${row.title}`.toLowerCase().includes(staffQuery.toLowerCase()))
  const chosen = rooms.find((room) => room.id === chosenId)
  const chosenAssignment = chosen ? assignments.find((item) => item.roomId === chosen.id && !['CANCELLED'].includes(item.status)) : undefined
  const canAssignBoard = actorHas(actor, 'housekeeping.assignment.view')
  if (!canAssignBoard && !actorHas(actor, 'rooms.configure') && !actorHas(actor, 'property.configure')) return <Alert type="warning" title="Access denied" />
  const assignSchema: FormSchema = {
    key: 'assignRooms',
    title: 'Assign rooms',
    endpoint: '/housekeeping/assign',
    permission: 'housekeeping.assignment.assign',
    sections: [{
      key: 'assign',
      title: 'Assignment',
      fields: [
        { name: 'serviceDate', label: 'Service date', type: 'date', rules: [{ required: true }] },
        { name: 'roomIds', label: 'Rooms', type: 'multiSelect', description: 'Only dirty rooms without an open assignment today.', rules: [{ required: true }], options: eligible.map((room) => ({ label: `${room.ref} · ${room.title}`, value: room.id })) },
        { name: 'serviceType', label: 'Service type', type: 'select', rules: [{ required: true }], options: [
          { label: 'Checkout clean', value: 'CHECKOUT_CLEAN' },
          { label: 'Stayover', value: 'STAYOVER' },
          { label: 'Deep clean', value: 'DEEP_CLEAN' },
          { label: 'Turndown', value: 'TURNDOWN' },
        ] },
        { name: 'employeeId', label: 'Housekeeper', type: 'remoteSelect', apiOptions: { source: 'employees' }, description: 'Active housekeeper. Employee or team is required.' },
        { name: 'teamId', label: 'Team', type: 'remoteSelect', apiOptions: { source: 'teams' } },
        { name: 'priority', label: 'Priority', type: 'select', rules: [{ required: true }], options: PRIORITY_OPTIONS, defaultValue: 'MEDIUM' },
        { name: 'expectedStartAt', label: 'Expected start', type: 'datetime' },
        { name: 'notes', label: 'Instructions', type: 'textarea' },
      ],
    }],
  }
  return (
    <div>
      <div className="page-head">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>Today’s work</Typography.Title>
          <Typography.Text type="secondary">Assign eligible rooms. The housekeeper sees the room immediately. Occupancy and holds stay separate from cleaning state.</Typography.Text>
        </div>
        {actorHas(actor, 'housekeeping.assignment.assign') && !blocked ? <Button type="primary" onClick={() => setOpen(true)}>Assign rooms</Button> : null}
      </div>
      {blocked ? <Alert type="warning" showIcon title="Operations are blocked" description={blocked} style={{ marginBottom: 12 }} /> : null}
      {fixtureActive(db) ? <Alert type="info" showIcon title="Authorized Harbor operations fixture" description="This labeled fixture does not mark hotel readiness and does not complete Batch 18 activation." style={{ marginBottom: 12 }} /> : null}
      <Space wrap style={{ marginBottom: 12 }}>
        <Select aria-label="Floor filter" allowClear placeholder="Floor" style={{ width: 180 }} value={floor} onChange={setFloor} options={floors.map((value) => ({ value, label: value }))} />
        <Button onClick={() => setView(view === 'board' ? 'list' : 'board')}>{view === 'board' ? 'List view' : 'Board view'}</Button>
      </Space>
      <RoomInventoryBoard rooms={scopedRooms} />
      {view === 'list' ? (
        <Table rowKey="id" pagination={false} dataSource={rooms} onRow={(room) => ({ onClick: () => setSelectedRoom(room.id) })} columns={[
          { title: 'Room', dataIndex: 'title' },
          { title: 'Cleaning', dataIndex: 'status' },
          { title: 'Occupancy', render: (_, room) => String(room.occupancy ?? 'Unknown') },
          { title: 'Hold', render: (_, room) => activeRestriction(db, room.id) ? String(activeRestriction(db, room.id)?.reason) : 'None' },
        ]} />
      ) : null}
      {canAssignBoard && view === 'board' ? <Row gutter={[12, 12]}>
        {columns.map((status) => (
          <Col xs={24} md={12} xl={6} key={status}>
            <Card title={<Space>{status.replaceAll('_', ' ')} <StatusTag value={status} /></Space>} size="small">
              <RecordList
                dataSource={rooms.filter((room) => room.status === status)}
                emptyText={'None'}
                renderItem={(room) => {
                  const assignment = assignments.find((item) => item.roomId === room.id && !['READY', 'CANCELLED'].includes(item.status))
                  return (
                    <RecordList.Item>
                      <RecordList.Item.Meta
                        title={assignment?.status === 'PENDING_INSPECTION' && actorHas(actor, 'housekeeping.inspection.verify') ? <Link to={`/hk/inspect/${assignment.id}`}>{room.title}</Link> : <Button type="link" onClick={() => setSelectedRoom(room.id)}>{room.title}</Button>}
                        description={<span>{assignment ? `${assignment.ref} · ${labelsFor(db, 'employees', assignment.assigneeEmployeeId)}` : 'Unassigned'} · Occupancy {String(room.occupancy ?? 'Unknown')}{activeRestriction(db, room.id) ? ` · Hold: ${String(activeRestriction(db, room.id)?.reason)}` : ''}</span>}
                      />
                    </RecordList.Item>
                  )
                }}
              />
            </Card>
          </Col>
        ))}
      </Row> : null}
      {chosen ? (
        <Card title={`Room ${chosen.ref}`} style={{ marginTop: 16 }}>
          <p>Job {chosenAssignment?.ref ?? 'None'} · Checklist version {String(chosenAssignment?.checklistVersion ?? 'None')} · Owner {chosenAssignment ? labelsFor(db, 'employees', chosenAssignment.assigneeEmployeeId) : 'Unassigned'}</p>
          <p>Linked issue {String(chosenAssignment?.serviceRequestId ?? 'None')} · Maintenance {activeRestriction(db, chosen.id) ? String(activeRestriction(db, chosen.id)?.reason) : 'No hold'}</p>
          <p>Next handoff: {chosenAssignment?.status === 'PENDING_INSPECTION' ? 'Housekeeping supervisor' : chosenAssignment?.serviceRequestId ? 'Facility' : chosenAssignment ? 'Housekeeping staff' : 'Housekeeping supervisor'}</p>
          {roomBlocks(db, chosen).map((reason) => <Alert key={reason} type="warning" title={reason} />)}
        </Card>
      ) : null}
      <Drawer title="Assign rooms" open={open} onClose={() => setOpen(false)} size={420} destroyOnHidden keyboard focusable={{ trap: true }}>
        {eligible.length === 0 ? <Empty description="No eligible dirty rooms remain for today." /> : (
          <>
          <Input.Search aria-label="Search eligible staff" placeholder="Search staff" value={staffQuery} onChange={(event) => setStaffQuery(event.target.value)} style={{ marginBottom: 8 }} />
          {staff.map((person) => {
            const reason = eligibilityReason(db, businessId, person.id)
            return <Typography.Paragraph key={person.id}>{person.title}: {reason ?? 'Eligible. Clock-in status unknown.'}</Typography.Paragraph>
          })}
          <SchemaForm
            schema={assignSchema}
            initialValues={{ serviceDate: today, serviceType: 'CHECKOUT_CLEAN', priority: 'HIGH', employeeId: 'emp-06' }}
            submitLabel="Assign"
            onCancel={() => setOpen(false)}
            onSubmit={async (values) => {
              const result = await assignRooms(actor, {
                serviceDate: String(values.serviceDate ?? ''),
                roomIds: Array.isArray(values.roomIds) ? values.roomIds.map(String) : [],
                serviceType: String(values.serviceType ?? ''),
                employeeId: values.employeeId ? String(values.employeeId) : undefined,
                teamId: values.teamId ? String(values.teamId) : undefined,
                priority: String(values.priority ?? 'MEDIUM'),
                expectedStartAt: values.expectedStartAt ? String(values.expectedStartAt) : undefined,
                notes: values.notes ? String(values.notes) : undefined,
              })
              if (!result.ok) return result.error.fields ?? { form: result.error.message }
              message.success(`${result.data.length} room assignment${result.data.length === 1 ? '' : 's'} created`)
              setOpen(false)
            }}
          />
          </>
        )}
      </Drawer>
    </div>
  )
}

export function InspectionQueuePage() {
  const { actor } = useActor()
  const statuses = useQueryFilter('status')
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const [draft, setDraft] = useState(search)
  if (draft !== search && typeof document !== 'undefined' && document.activeElement?.id !== 'inspect-search') setDraft(search)
  const scoped = listCached(actor, 'housekeepingAssignments').filter((item) => item.status === 'PENDING_INSPECTION' || item.status === 'REWORK')
  const rows = scoped.filter((item) => matchesQuery(item.status, statuses) && `${item.ref} ${item.title} ${roomName(item.roomId)}`.toLowerCase().includes(draft.trim().toLowerCase()))
  const statusHref = (status: string) => {
    const next = new URLSearchParams()
    next.set('status', status)
    if (search) next.set('q', search)
    return `/hk/inspect?${next.toString()}`
  }
  if (!actorHas(actor, 'housekeeping.inspection.verify')) return <Alert type="warning" title="Access denied" description="You cannot inspect rooms." />
  return (
    <Card title="Inspection queue">
      <Typography.Paragraph type="secondary">{scoped.filter((item) => item.status === 'PENDING_INSPECTION').length} pending inspection · {scoped.filter((item) => item.status === 'REWORK').length} returned for rework</Typography.Paragraph>
      <div className="list-toolbar">
        <label htmlFor="inspect-search">Search</label>
        <Space wrap>
          <Input
            id="inspect-search"
            allowClear
            value={draft}
            placeholder="Assignment or room"
            onChange={(event) => {
              const value = event.target.value
              setDraft(value)
              const next = new URLSearchParams(params)
              if (value) next.set('q', value)
              else next.delete('q')
              setParams(next, { replace: true })
            }}
            style={{ width: 240, maxWidth: '100%' }}
          />
          <Link to={statusHref('PENDING_INSPECTION')}>Pending inspection</Link>
          <Link to={statusHref('REWORK')}>Rework</Link>
          {statuses.length || search ? <Button onClick={() => setParams(new URLSearchParams(), { replace: true })}>Clear filters</Button> : null}
        </Space>
      </div>
      <Typography.Text type="secondary">{rows.length} {rows.length === 1 ? 'result' : 'results'}</Typography.Text>
      <RecordList
        dataSource={rows}
        emptyText={search || statuses.length ? 'No rooms match these filters.' : 'No rooms are waiting for inspection.'}
        renderItem={(item) => (
          <RecordList.Item actions={[<Link key="inspect" to={`/hk/inspect/${item.id}`}>{item.status === 'PENDING_INSPECTION' ? 'Inspect' : 'Open assignment'}</Link>]}>
            <RecordList.Item.Meta title={`${item.ref} · ${roomName(item.roomId)}`} description={String(item.inspectionNotes || item.notes || 'Submitted clean')} />
            <Space wrap>
              <StatusTag value={item.status} />
              {item.status === 'REWORK' ? <Typography.Text type="secondary">Next: housekeeping staff</Typography.Text> : null}
            </Space>
          </RecordList.Item>
        )}
      />
    </Card>
  )
}

export function InspectRoomPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const navigate = useNavigate()
  const [conflict, setConflict] = useState<string | null>(null)
  const result = getCachedRecord(actor, 'housekeepingAssignments', id)
  if (!result.ok) return <Alert type="error" title={result.error.message} />
  const assignment = result.data
  const storedInspection = Array.isArray(assignment.inspectionChecklist) ? assignment.inspectionChecklist as Array<{ id: string; label: string; required: boolean }> : []
  const checklist = storedInspection.length ? storedInspection : checklistFor('HOUSEKEEPING_INSPECTION')
  const schema: FormSchema = {
    key: 'inspect',
    title: 'Inspect room',
    endpoint: '/housekeeping/inspect',
    permission: 'housekeeping.inspection.verify',
    sections: [{
      key: 'inspect',
      title: 'Inspection',
      fields: [
        { name: 'result', label: 'Result', type: 'select', rules: [{ required: true }], options: [
          { label: 'Pass', value: 'PASS' },
          { label: 'Fail', value: 'FAIL' },
          { label: 'Rework', value: 'REWORK' },
        ] },
        { name: 'score', label: 'Score', type: 'number', min: 0, max: 100, description: 'Optional quality score from 0 to 100.' },
        { name: 'checklistResults', label: 'Inspection checklist', type: 'checklist', checklistItems: checklist },
        { name: 'notes', label: 'Inspection notes', type: 'textarea', description: 'Required for fail or rework.', requiredWhen: { field: 'result', in: ['FAIL', 'REWORK'] } },
        { name: 'evidence', label: 'Evidence', type: 'upload' },
      ],
    }],
  }
  const history = Array.isArray(assignment.workflowHistory) ? assignment.workflowHistory as Array<{ id: string; at: string; actorName: string; action: string; from?: string; to?: string; comment?: string }> : []
  return (
    <Card title={`Inspect ${assignment.ref} · ${roomName(assignment.roomId)}`}>
      <Typography.Paragraph type="secondary"><Link to="/hk/inspect">Inspection queue</Link> · {assignment.ref}</Typography.Paragraph>
      <Space style={{ marginBottom: 12 }}><StatusTag value={assignment.status} /><Typography.Text>{String(assignment.notes ?? '')}</Typography.Text></Space>
      {conflict ? <Alert type="warning" showIcon title="This assignment changed" description={conflict} action={<Button size="small" onClick={() => window.location.reload()}>Reload</Button>} /> : null}
      {assignment.status === 'REWORK' ? <Alert type="warning" showIcon title="Returned to housekeeping staff" description={String(assignment.inspectionNotes || 'The housekeeper must start the room again and resubmit inspection.')} /> : null}
      {assignment.releaseNote ? <Alert type="warning" showIcon title="Inspection is separate from release" description={String(assignment.releaseNote)} /> : null}
      {assignment.status === 'READY' ? <Alert type="info" showIcon title="Inspection passed" description="PASS, FAIL, and REWORK remain the inspection actions. A hold, if present, is cleared separately." /> : null}
      {assignment.status !== 'PENDING_INSPECTION' && assignment.status !== 'REWORK' ? <Alert type="info" title="This room is not waiting for inspection." /> : null}
      <HandoffNote assignment={assignment} />
      {assignment.status !== 'PENDING_INSPECTION' ? null : (
        <SchemaForm
          schema={schema}
          initialValues={{ result: 'PASS', checklistResults: {} }}
          submitLabel="Save inspection"
          onCancel={() => navigate('/hk/inspect')}
          onSubmit={async (values) => {
            const saved = await inspectRoom(actor, assignment.id, {
              result: values.result as 'PASS' | 'FAIL' | 'REWORK',
              score: values.score == null || values.score === '' ? undefined : Number(values.score),
              checklist: (values.checklistResults as Record<string, boolean>) ?? {},
              notes: values.notes ? String(values.notes) : undefined,
              evidence: values.evidence,
              expectedVersion: assignment.version,
            })
            if (!saved.ok) {
              if (saved.error.status === 409) setConflict(saved.error.message)
              return saved.error.fields ?? { form: saved.error.message }
            }
            message.success(saved.data.inspectionResult === 'PASS' ? (readCachedDb().collections.rooms.find((room) => room.id === saved.data.roomId)?.status === 'READY' ? `${saved.data.ref} is ready` : `${saved.data.ref} inspection passed. Release stays separate.`) : `${saved.data.ref} returned to the housekeeper`)
            navigate(`/hk/inspect/${saved.data.id}`)
          }}
        />
      )}
      {history.length ? (
        <div style={{ marginTop: 16 }}>
          <Typography.Title level={5}>Timeline</Typography.Title>
          {history.map((entry) => (
            <Typography.Paragraph key={entry.id} type="secondary">
              {entry.actorName} · {entry.action}{entry.from && entry.to ? ` · ${entry.from.replaceAll('_', ' ')} to ${entry.to.replaceAll('_', ' ')}` : ''} · {new Date(entry.at).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })} Asia/Dhaka{entry.comment ? ` · ${entry.comment}` : ''}
            </Typography.Paragraph>
          ))}
        </div>
      ) : null}
    </Card>
  )
}

export function HkWorkloadPage() {
  const { actor } = useActor()
  const db = useDb()
  const businessId = resolveWorkContext(actor, db).businessId
  const eligibleIds = new Set(db.collections.housekeepingEligibility.filter((row) => row.businessId === businessId && row.eligible === true).map((row) => String(row.employeeId)))
  const staff = listCached(actor, 'employees').filter((item) => item.departmentId === actor.departmentId || eligibleIds.has(item.id) || item.businessId === businessId)
  const assignments = listCached(actor, 'housekeepingAssignments')
  const rooms = listCached(actor, 'rooms')
  return (
    <Space orientation="vertical" style={{ width: '100%' }}>
      <Card title="Today’s work">
        <Typography.Paragraph>Property scope follows the current business. Shift and clock-in status are unknown for a standalone hotel, so only applicable rules are enforced. Configuration stays on Housekeeping configuration.</Typography.Paragraph>
        <Typography.Paragraph>Unassigned dirty rooms: {rooms.filter((room) => room.status === 'DIRTY').length}. Open assignments: {assignments.filter((item) => !['READY', 'CANCELLED'].includes(item.status)).length}.</Typography.Paragraph>
        <Link to="/hk/board">Open the room board</Link>
      </Card>
      <Card title="Staff workload">
        <Table
          rowKey="id"
          pagination={false}
          dataSource={staff}
          columns={[
            { title: 'Housekeeper', dataIndex: 'title' },
            { title: 'Eligible', render: (_, row) => eligibleIds.size === 0 || eligibleIds.has(row.id) ? 'Yes' : 'No' },
            { title: 'Open rooms', render: (_, row) => assignments.filter((item) => item.assigneeEmployeeId === row.id && !['READY', 'CANCELLED'].includes(item.status)).length },
            { title: 'In progress', render: (_, row) => assignments.filter((item) => item.assigneeEmployeeId === row.id && item.status === 'IN_PROGRESS').length },
            { title: 'Rework', render: (_, row) => assignments.filter((item) => item.assigneeEmployeeId === row.id && item.status === 'REWORK').length },
            { title: 'Clock-in', render: () => 'Unknown' },
            { title: 'Team', render: (_, row) => labelsFor(db, 'teams', row.teamId) },
          ]}
        />
      </Card>
    </Space>
  )
}

export function HkReportsPage() {
  const { actor } = useActor()
  const rooms = listCached(actor, 'rooms')
  const assignments = listCached(actor, 'housekeepingAssignments')
  const ready = assignments.filter((item) => item.status === 'READY' && item.startedAt && item.completedAt)
  const avg = ready.length
    ? Math.round(ready.reduce((sum, item) => sum + (Date.parse(String(item.completedAt)) - Date.parse(String(item.startedAt))) / 60000, 0) / ready.length)
    : 0
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Row gutter={16}>
        <Col xs={12} md={6}><Card><Statistic title="Ready rooms" value={rooms.filter((item) => item.status === 'READY').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Open assignments" value={assignments.filter((item) => item.status !== 'READY').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Rework" value={assignments.filter((item) => item.status === 'REWORK').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Avg turnaround (min)" value={avg} /></Card></Col>
      </Row>
      <SchemaList schema={LISTS.housekeepingAssignments} collection="housekeepingAssignments" />
    </Space>
  )
}

export function MyWorkOrdersPage() {
  const { actor } = useActor()
  const statuses = useQueryFilter('status')
  const due = useQueryFilter('due')
  const now = useNowIso()
  const soon = new Date(Date.parse(now) + 4 * 3600000).toISOString()
  const rows = listCached(actor, 'workOrders').filter((item) => {
    if (!matchesQuery(item.status, statuses)) return false
    if (due.includes('soon')) return item.status !== 'CLOSED' && Boolean(item.slaDueAt) && String(item.slaDueAt) <= soon && String(item.slaDueAt) >= now
    return true
  })
  if (!actorHas(actor, 'facility.work_order.view')) return <Alert type="warning" title="Access denied" />
  return (
    <Card title="My work orders">
      <RecordList
        dataSource={rows}
        emptyText={'No work orders are assigned to you.'}
        renderItem={(item) => (
          <RecordList.Item actions={[<Link key="open" to={`/fac/work/${item.id}`}>Open</Link>]}>
            <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={String(item.description ?? '')} />
            <Space wrap>
              <StatusTag value={item.status} />
              {item.priority ? <PriorityTag value={String(item.priority)} /> : null}
              <PendingSyncTag targetId={item.id} />
            </Space>
          </RecordList.Item>
        )}
      />
    </Card>
  )
}

export function ExecuteWorkOrderPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const navigate = useNavigate()
  const [draft, setDraft] = useState<Record<string, unknown>>({})
  const [timerOn, setTimerOn] = useState(false)
  const result = getCachedRecord(actor, 'workOrders', id)
  if (!actorHas(actor, 'facility.work_order.execute')) return <Alert type="warning" title="Access denied" />
  if (!result.ok) return <Alert type={result.error.status === 403 ? 'warning' : 'error'} title={result.error.message} />
  const wo = result.data
  const checklist = Array.isArray(wo.checklist) ? wo.checklist as Array<{ id: string; label: string; required: boolean }> : []
  const logs = Array.isArray(draft.timeLogs) ? draft.timeLogs as Array<Record<string, unknown>> : Array.isArray(wo.timeLogs) ? wo.timeLogs as Array<Record<string, unknown>> : []
  const schema: FormSchema = {
    key: 'executeWo',
    title: 'Execute work order',
    endpoint: '/work-orders/execute',
    permission: 'facility.work_order.execute',
    sections: [{
      key: 'work',
      title: 'Work record',
      fields: [
        { name: 'checklistResponses', label: 'Checklist', type: 'checklist', checklistItems: checklist },
        { name: 'parts', label: 'Parts', type: 'repeatable', description: 'Add each part used, with a quantity greater than 0.', repeatableFields: [
          { name: 'item', label: 'Item', type: 'text' },
          { name: 'qty', label: 'Quantity', type: 'number' },
          { name: 'unit', label: 'Unit', type: 'text' },
          { name: 'cost', label: 'Cost', type: 'number' },
        ] },
        { name: 'resolution', label: 'Resolution', type: 'textarea', description: 'Required when submitting completion.' },
        { name: 'holdReason', label: 'Hold reason', type: 'textarea', description: 'Required to place the work on hold.' },
        { name: 'photos', label: 'Photos', type: 'upload' },
        { name: 'meterReading', label: 'Meter reading', type: 'number', description: 'Must not be lower than the last asset reading.' },
      ],
    }],
  }
  const payload = () => ({
    checklistResponses: wo.checklistResponses ?? {},
    parts: wo.parts ?? [],
    resolution: wo.resolution ?? '',
    holdReason: wo.holdReason ?? '',
    photos: wo.attachments ?? [],
    meterReading: wo.meterReading ?? undefined,
    ...draft,
    timeLogs: logs,
  } as Record<string, unknown>)
  const act = async (action: 'accept' | 'arrive' | 'start' | 'hold' | 'resume' | 'submit_complete') => {
    const actionKey = `wo-${action}-${wo.id}`
    const next = await runWorkAction(actor, wo.id, action, payload(), wo.version, retryKey(actionKey))
    if (!next.ok) {
      message.error(next.error.message)
      return
    }
    clearRetryKey(actionKey)
    message.success(isOfflineMode() ? `${wo.ref} queued. Pending Sync.` : `${wo.ref} is now ${next.data.status.replaceAll('_', ' ')}`)
    if (action === 'submit_complete' && !isOfflineMode()) navigate('/fac/work')
  }
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <div className="detail-hero">
        <div>
          <Typography.Text type="secondary">{wo.ref}</Typography.Text>
          <Typography.Title level={3} style={{ margin: '4px 0' }}>{wo.title}</Typography.Title>
          <StatusTag value={wo.status} />
          <PendingSyncTag targetId={wo.id} />
        </div>
        <MobileActionSheet
          actions={[
            ...(wo.status === 'ASSIGNED' ? [{ key: 'accept', label: 'Accept', primary: true, onClick: () => { void act('accept') } }] : []),
            ...(wo.status === 'ACCEPTED' ? [{ key: 'arrive', label: 'Arrive', primary: true, onClick: () => { void act('arrive') } }] : []),
            ...(wo.status === 'ARRIVED' ? [{ key: 'start', label: 'Start', primary: true, onClick: () => { void act('start') } }] : []),
            ...(wo.status === 'IN_PROGRESS' ? [{ key: 'hold', label: 'Hold', onClick: () => { void act('hold') } }] : []),
            ...(wo.status === 'ON_HOLD' ? [{ key: 'resume', label: 'Resume', primary: true, onClick: () => { void act('resume') } }] : []),
            ...(wo.status === 'IN_PROGRESS' ? [{ key: 'complete', label: 'Submit complete', primary: true, onClick: () => { void act('submit_complete') } }] : []),
          ]}
          fallback={(
            <Space wrap>
              {wo.status === 'ASSIGNED' ? <Button type="primary" onClick={() => act('accept')}>Accept</Button> : null}
              {wo.status === 'ACCEPTED' ? <Button type="primary" onClick={() => act('arrive')}>Arrive</Button> : null}
              {wo.status === 'ARRIVED' ? <Button type="primary" onClick={() => act('start')}>Start</Button> : null}
              {wo.status === 'IN_PROGRESS' ? <Button onClick={() => act('hold')}>Hold</Button> : null}
              {wo.status === 'ON_HOLD' ? <Button type="primary" onClick={() => act('resume')}>Resume</Button> : null}
              {wo.status === 'IN_PROGRESS' ? <Button type="primary" onClick={() => act('submit_complete')}>Submit complete</Button> : null}
            </Space>
          )}
        />
      </div>
      {wo.status === 'ON_HOLD' ? <Alert type="warning" title="On hold" description={String(wo.holdReason || wo.lastComment || '')} /> : null}
      {['IN_PROGRESS', 'ON_HOLD', 'ARRIVED', 'ACCEPTED'].includes(wo.status) ? (
        <Card
          title="Execution"
          extra={(
            <Button onClick={() => {
              if (!timerOn) {
                setDraft((current) => ({ ...current, timeLogs: [...logs, { startedAt: new Date().toISOString(), endedAt: null }] }))
                setTimerOn(true)
              } else {
                const next = logs.map((log, index) => index === logs.length - 1 && !log.endedAt
                  ? { ...log, endedAt: new Date().toISOString(), minutes: Math.max(1, Math.round((Date.now() - Date.parse(String(log.startedAt))) / 60000)) }
                  : log)
                setDraft((current) => ({ ...current, timeLogs: next }))
                setTimerOn(false)
              }
            }}
            >
              {timerOn ? 'Stop timer' : 'Start timer'}
            </Button>
          )}
        >
          <Typography.Paragraph type="secondary">Time log: {logs.length ? logs.map((log) => `${dayjs(String(log.startedAt)).format('DD MMM YYYY HH:mm')}${log.endedAt ? ` → ${dayjs(String(log.endedAt)).format('DD MMM YYYY HH:mm')}` : ' · running'}`).join('; ') : 'No time logged yet.'}</Typography.Paragraph>
          <SchemaForm
            schema={schema}
            initialValues={payload()}
            submitLabel="Save progress"
            onValuesChange={(values) => setDraft((current) => ({ ...current, ...values }))}
            onSubmit={async (values) => {
              const next = { ...values, timeLogs: logs }
              setDraft((current) => ({ ...current, ...next }))
              const saved = await saveWorkDraft(actor, wo.id, next, wo.version)
              if (!saved.ok) return saved.error.fields ?? { form: saved.error.message }
              message.success('Work progress saved')
            }}
          />
        </Card>
      ) : <StandardDetailPage collection="workOrders" id={wo.id} />}
    </Space>
  )
}

export function ScanAssetPage() {
  const { actor } = useActor()
  const db = useDb()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [found, setFound] = useState<Awaited<ReturnType<typeof lookupAsset>> | null>(null)
  const [issue, setIssue] = useState('')
  const sample = db.collections.assets.find((item) => actor.siteIds.includes(String(item.siteId)))
  const search = async (value: string) => {
    const result = await lookupAsset(actor, value)
    setFound(result)
    setError(result.ok ? null : result.error.message)
  }
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Typography.Title level={3}>Scan asset</Typography.Title>
      <Card>
        <Space wrap>
          <Button type="primary" onClick={() => { const next = String(sample?.publicCode ?? ''); setCode(next); search(next) }}>Simulate QR scan</Button>
          <Input placeholder="Manual asset code" value={code} onChange={(event) => setCode(event.target.value)} style={{ width: 220 }} />
          <Button onClick={() => search(code)}>Look up</Button>
        </Space>
        <Typography.Paragraph type="secondary" style={{ marginTop: 12 }}>Site context: {actor.siteIds.map((id) => labelsFor(db, 'sites', id)).join(', ')}. Try QR-CH-01, QR-LF-02, or QR-GN-01.</Typography.Paragraph>
        {error ? <Alert type="error" showIcon title={error} /> : null}
      </Card>
      {found?.ok ? (
        <Card title={`${found.data.asset.ref} · ${found.data.asset.title}`} extra={<StatusTag value={found.data.asset.status} />}>
          <Typography.Paragraph>Public code {String(found.data.asset.publicCode)} · {String(found.data.asset.category)} · meter {String(found.data.asset.meterReading ?? '—')}</Typography.Paragraph>
          <Typography.Title level={5}>Related work orders</Typography.Title>
          <RecordList dataSource={found.data.workOrders} emptyText={'No related work orders.'} renderItem={(item) => <RecordList.Item><Link to={`/m/workOrders/${item.id}`}>{item.ref} · {item.title}</Link><StatusTag value={item.status} /></RecordList.Item>} />
          <Typography.Title level={5}>Maintenance history</Typography.Title>
          <RecordList dataSource={found.data.history} emptyText={'No audit history for this asset yet.'} renderItem={(item) => <RecordList.Item>{item.title}</RecordList.Item>} />
          <Space.Compact style={{ width: '100%', marginTop: 12 }}>
            <Input placeholder="Describe the issue" value={issue} onChange={(event) => setIssue(event.target.value)} />
            <Button type="primary" onClick={async () => {
              const result = await reportAssetIssue(actor, found.data.asset.id, issue)
              if (!result.ok) {
                message.error(result.error.message)
                return
              }
              message.success(`${result.data.ref} sent to facility triage`)
              setIssue('')
            }}
            >
              Report issue
            </Button>
          </Space.Compact>
        </Card>
      ) : null}
    </Space>
  )
}

export function TriageQueuePage() {
  const { actor } = useActor()
  const statuses = useQueryFilter('status')
  const rows = listCached(actor, 'serviceRequests').filter((item) => (item.status === 'NEW' || item.status === 'TRIAGED' || item.status === 'APPROVED') && matchesQuery(item.status, statuses))
  if (!actorHas(actor, 'facility.request.manage')) return <Alert type="warning" title="Access denied" />
  return (
    <Card title="Service request triage">
      <RecordList
        dataSource={rows}
        emptyText={'No requests are waiting for triage.'}
        renderItem={(item) => (
          <RecordList.Item actions={[<Link key="open" to={`/fac/triage/${item.id}`}>Triage</Link>]}>
            <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={`${String(item.category ?? '')} · ${labelsFor(readCachedDb(), 'employees', item.requesterEmployeeId)}${item.assignmentId ? ` · ${labelsFor(readCachedDb(), 'housekeepingAssignments', item.assignmentId)}` : ''}`} />
            <StatusTag value={item.status} />
          </RecordList.Item>
        )}
      />
    </Card>
  )
}

export function TriageRequestPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const { modal } = App.useApp()
  const navigate = useNavigate()
  const db = useDb()
  const result = getCachedRecord(actor, 'serviceRequests', id)
  if (!result.ok) return <Alert type="error" title={result.error.message} />
  const request = result.data
  const schema: FormSchema = {
    key: 'triage',
    title: 'Triage request',
    endpoint: '/facility/triage',
    permission: 'facility.request.manage',
    sections: [{
      key: 'triage',
      title: 'Decision',
      fields: [
        { name: 'categoryId', label: 'Confirmed category', type: 'select', rules: [{ required: true }], options: ISSUE_OPTIONS },
        { name: 'priority', label: 'Priority', type: 'select', rules: [{ required: true }], options: PRIORITY_OPTIONS },
        { name: 'slaPolicyId', label: 'SLA policy', type: 'remoteSelect', apiOptions: { source: 'slaPolicies' } },
        { name: 'teamId', label: 'Team', type: 'remoteSelect', apiOptions: { source: 'teams' } },
        { name: 'decision', label: 'Decision', type: 'select', rules: [{ required: true }], options: [
          { label: 'Approve', value: 'APPROVE' },
          { label: 'Reject', value: 'REJECT' },
          { label: 'Convert to work order', value: 'CONVERT' },
        ] },
        { name: 'reason', label: 'Reason', type: 'textarea', description: 'Required when rejecting.', requiredWhen: { field: 'decision', equals: 'REJECT' } },
      ],
    }],
  }
  return (
    <Card title={`${request.ref} · ${request.title}`}>
      <Typography.Paragraph type="secondary"><Link to="/fac/triage">Service request triage</Link> · {request.ref}</Typography.Paragraph>
      <Typography.Paragraph>{String(request.description ?? '')}</Typography.Paragraph>
      <Space style={{ marginBottom: 12 }}><StatusTag value={request.status} /><Typography.Text>{labelsFor(db, 'employees', request.requesterEmployeeId)}</Typography.Text></Space>
      {request.assignmentId ? <Typography.Paragraph>Source assignment: {labelsFor(db, 'housekeepingAssignments', request.assignmentId)}. Next team: Facility. Record {request.ref}.</Typography.Paragraph> : null}
      {request.roomId ? (() => {
        const room = db.collections.rooms.find((row) => row.id === request.roomId)
        const hold = db.collections.roomRestrictions.find((row) => row.roomId === request.roomId && row.status === 'ACTIVE')
        const assignment = db.collections.housekeepingAssignments.find((row) => row.id === request.assignmentId)
        return (
          <Typography.Paragraph>
            Room {labelsFor(db, 'rooms', request.roomId)} · Cleaning {String(room?.status ?? 'Unknown')} · Occupancy {String(room?.occupancy ?? 'Unknown')} · Hold {hold ? String(hold.reason) : 'None'} · Assignment {assignment ? `${assignment.ref} ${assignment.status}` : 'None'}.
            {routeAccess(actor, '/hk/board') === 'ok' ? <> <Link to="/hk/board">Return to room board</Link></> : ' The room board stays with housekeeping. This request keeps the room reference.'}
          </Typography.Paragraph>
        )
      })() : null}
      {request.status === 'NEW' || request.status === 'TRIAGED' || request.status === 'APPROVED' ? (
        <SchemaForm
          schema={schema}
          initialValues={{ categoryId: request.categoryId ?? request.category, priority: request.priority ?? 'MEDIUM', decision: 'CONVERT', teamId: 'team-fac-hvac', slaPolicyId: request.priority === 'CRITICAL' ? 'sla-critical' : 'sla-high' }}
          submitLabel="Apply decision"
          onCancel={() => navigate('/fac/triage')}
          onSubmit={async (values) => {
            const decision = values.decision as 'APPROVE' | 'REJECT' | 'CONVERT'
            if (decision === 'REJECT') {
              const confirmed = await new Promise<boolean>((resolve) => {
                modal.confirm({
                  title: 'Reject this request?',
                  content: 'The requester will see the request as rejected. This decision is recorded in the audit log.',
                  okText: 'Reject request',
                  okButtonProps: { danger: true },
                  onOk: () => resolve(true),
                  onCancel: () => resolve(false),
                })
              })
              if (!confirmed) return { form: 'Rejection was cancelled.' }
            }
            const saved = await triageRequest(actor, request.id, {
              categoryId: String(values.categoryId ?? ''),
              priority: String(values.priority ?? ''),
              slaPolicyId: values.slaPolicyId ? String(values.slaPolicyId) : undefined,
              teamId: values.teamId ? String(values.teamId) : undefined,
              decision,
              reason: values.reason ? String(values.reason) : undefined,
              expectedVersion: request.version,
            })
            if (!saved.ok) return saved.error.fields ?? { form: saved.error.message }
            message.success(saved.data.workOrderId ? `${saved.data.ref} converted to a work order` : `${saved.data.ref} is ${saved.data.status}`)
            navigate(saved.data.workOrderId ? '/fac/dispatch' : '/fac/triage')
          }}
        />
      ) : <StandardDetailPage collection="serviceRequests" id={request.id} />}
    </Card>
  )
}

export function DispatchBoardPage() {
  const { actor } = useActor()
  const priority = useQueryFilter('priority')
  const rows = listCached(actor, 'workOrders').filter((item) => item.status !== 'CLOSED' && (priority.length === 0 || priority.includes(String(item.priority ?? ''))))
  const columns = ['OPEN', 'ASSIGNED', 'ACCEPTED', 'ARRIVED', 'IN_PROGRESS', 'ON_HOLD', 'PENDING_VERIFICATION']
  return (
    <div>
      <Typography.Title level={3}>Dispatch board</Typography.Title>
      <Row gutter={[12, 12]}>
        {columns.map((status) => (
          <Col xs={24} md={12} xl={8} key={status}>
            <Card size="small" title={status.replaceAll('_', ' ')}>
              <RecordList
                dataSource={rows.filter((item) => item.status === status)}
                emptyText={'None'}
                renderItem={(item) => (
                  <RecordList.Item actions={[<Link key="open" to={item.status === 'PENDING_VERIFICATION' ? `/fac/verify/${item.id}` : `/fac/dispatch/${item.id}`}>Open</Link>]}>
                    <RecordList.Item.Meta title={item.ref} description={item.title} />
                  </RecordList.Item>
                )}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export function DispatchWorkOrderPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const result = getCachedRecord(actor, 'workOrders', id)
  const schema: FormSchema = useMemo(() => ({
    key: 'assignWo',
    title: 'Assign work order',
    endpoint: '/work-orders/assign',
    permission: 'facility.work_order.assign',
    sections: [{
      key: 'assign',
      title: 'Assignment',
      fields: [
        { name: 'employeeId', label: 'Technician', type: 'remoteSelect', apiOptions: { source: 'employees' } },
        { name: 'teamId', label: 'Team', type: 'remoteSelect', apiOptions: { source: 'teams' } },
        { name: 'plannedStartAt', label: 'Planned start', type: 'datetime' },
        { name: 'plannedEndAt', label: 'Planned end', type: 'datetime', description: 'Must be on or after the planned start.' },
      ],
    }],
  }), [])
  if (!result.ok) return <Alert type="error" title={result.error.message} />
  const wo = result.data
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Card title={`${wo.ref} · ${wo.title}`} extra={<StatusTag value={wo.status} />}>
        <Typography.Paragraph>{String(wo.description ?? '')}</Typography.Paragraph>
        {wo.status === 'OPEN' || wo.status === 'ASSIGNED' ? (
          <SchemaForm
            schema={schema}
            initialValues={{ employeeId: wo.assigneeEmployeeId ?? 'emp-08', teamId: wo.teamId ?? 'team-fac-hvac' }}
            submitLabel="Assign"
            onSubmit={async (values) => {
              const saved = await assignWorkOrder(actor, wo.id, {
                employeeId: values.employeeId ? String(values.employeeId) : undefined,
                teamId: values.teamId ? String(values.teamId) : undefined,
                plannedStartAt: values.plannedStartAt ? String(values.plannedStartAt) : undefined,
                plannedEndAt: values.plannedEndAt ? String(values.plannedEndAt) : undefined,
                expectedVersion: wo.version,
              })
              if (!saved.ok) return saved.error.fields ?? { form: saved.error.message }
              message.success(`${saved.data.ref} assigned`)
            }}
          />
        ) : <Alert type="info" title={`This work order is ${wo.status.replaceAll('_', ' ')}.`} />}
      </Card>
      <StandardDetailPage collection="workOrders" id={wo.id} />
    </Space>
  )
}

export function VerifyQueuePage() {
  const { actor } = useActor()
  const rows = listCached(actor, 'workOrders').filter((item) => item.status === 'PENDING_VERIFICATION')
  return (
    <Card title="Pending verification">
      <RecordList
        dataSource={rows}
        emptyText={'No work orders are waiting for verification.'}
        renderItem={(item) => (
          <RecordList.Item actions={[<Link key="open" to={`/fac/verify/${item.id}`}>Verify</Link>]}>
            <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={String(item.resolution ?? '')} />
            <StatusTag value={item.status} />
          </RecordList.Item>
        )}
      />
    </Card>
  )
}

export function VerifyWorkOrderPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const navigate = useNavigate()
  const result = getCachedRecord(actor, 'workOrders', id)
  if (!result.ok) return <Alert type="error" title={result.error.message} />
  const wo = result.data
  const schema: FormSchema = {
    key: 'verifyWo',
    title: 'Verify work order',
    endpoint: '/work-orders/verify',
    permission: 'facility.work_order.verify',
    sections: [{
      key: 'verify',
      title: 'Verification',
      fields: [
        { name: 'verificationResult', label: 'Verification result', type: 'select', rules: [{ required: true }], options: [
          { label: 'Pass', value: 'PASS' },
          { label: 'Rework', value: 'REWORK' },
        ] },
        { name: 'verificationNotes', label: 'Verification notes', type: 'textarea', requiredWhen: { field: 'verificationResult', equals: 'REWORK' } },
      ],
    }],
  }
  return (
    <Card title={`Verify ${wo.ref}`}>
      <Typography.Paragraph>{String(wo.resolution ?? 'No resolution recorded.')}</Typography.Paragraph>
      <Alert type="info" showIcon title="Verification does not clear a room hold" description="A separately applied restriction stays until it is cleared with confirmation. Assignment, restriction, and maintenance verification stay independent." />
      {wo.status !== 'PENDING_VERIFICATION' ? <Alert type="info" title="Verification is available only after the technician submits completion." /> : (
        <SchemaForm
          schema={schema}
          initialValues={{ verificationResult: 'PASS' }}
          submitLabel="Save verification"
          onCancel={() => navigate('/fac/verify')}
          onSubmit={async (values) => {
            const saved = await verifyWorkOrder(actor, wo.id, {
              result: values.verificationResult as 'PASS' | 'REWORK',
              notes: values.verificationNotes ? String(values.verificationNotes) : undefined,
              expectedVersion: wo.version,
            })
            if (!saved.ok) return saved.error.fields ?? { form: saved.error.message }
            message.success(saved.data.status === 'CLOSED' ? `${saved.data.ref} closed` : `${saved.data.ref} returned for rework`)
            navigate('/fac/verify')
          }}
        />
      )}
    </Card>
  )
}

export function SlaMonitorPage() {
  const { actor } = useActor()
  const requests = listCached(actor, 'serviceRequests')
  const orders = listCached(actor, 'workOrders')
  const now = useNowIso()
  const risk = [...requests, ...orders].filter((item) => item.slaDueAt && String(item.slaDueAt) < now && !['CLOSED', 'RESOLVED', 'REJECTED', 'READY'].includes(item.status))
  return (
    <Card title="SLA monitor">
      <RecordList
        dataSource={risk}
        emptyText={'No open items are past their SLA.'}
        renderItem={(item) => (
          <RecordList.Item>
            <RecordList.Item.Meta title={`${item.ref} · ${item.title}`} description={`Due ${String(item.slaDueAt)}`} />
            <StatusTag value={item.status} />
          </RecordList.Item>
        )}
      />
    </Card>
  )
}

export function FacWorkloadPage() {
  const { actor } = useActor()
  const staff = listCached(actor, 'employees').filter((item) => item.departmentId === actor.departmentId)
  const orders = listCached(actor, 'workOrders')
  return (
    <Card title="Technician workload">
      <Table
        rowKey="id"
        pagination={false}
        dataSource={staff}
        columns={[
          { title: 'Technician', dataIndex: 'title' },
          { title: 'Open work', render: (_, row) => orders.filter((item) => item.assigneeEmployeeId === row.id && item.status !== 'CLOSED').length },
          { title: 'On hold', render: (_, row) => orders.filter((item) => item.assigneeEmployeeId === row.id && item.status === 'ON_HOLD').length },
          { title: 'Pending verification', render: (_, row) => orders.filter((item) => item.assigneeEmployeeId === row.id && item.status === 'PENDING_VERIFICATION').length },
        ]}
      />
    </Card>
  )
}

export function FacReportsPage() {
  const { actor } = useActor()
  const orders = listCached(actor, 'workOrders')
  const requests = listCached(actor, 'serviceRequests')
  const assets = listCached(actor, 'assets')
  const pm = listCached(actor, 'pmPlans')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Row gutter={16}>
        <Col xs={12} md={6}><Card><Statistic title="Open requests" value={requests.filter((item) => !['REJECTED', 'RESOLVED', 'CONVERTED'].includes(item.status)).length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Open work orders" value={orders.filter((item) => item.status !== 'CLOSED').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="PM due" value={pm.filter((item) => item.status === 'DUE' || item.status === 'OVERDUE').length} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Assets out of service" value={assets.filter((item) => item.status === 'OUT_OF_SERVICE').length} /></Card></Col>
      </Row>
      <SchemaList schema={LISTS.workOrders} collection="workOrders" />
    </Space>
  )
}
