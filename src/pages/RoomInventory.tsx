import { Alert, Button, Card, Collapse, Drawer, Empty, Input, Segmented, Select, Space, Tag, Typography } from 'antd'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { useUi } from '../context/uiState'
import { resolveWorkContext } from '../store/context'
import { loadDb } from '../store/db'
import { activeRestriction } from '../store/housekeepingConfig'
import { roomAmenities } from '../store/hotel'
import type { DemoRecord } from '../types/domain'

function conditionOf(room: DemoRecord): string {
  if (room.status === 'INACTIVE') return 'Inactive'
  if (room.housekeepingCondition) return String(room.housekeepingCondition)
  if (!room.status || room.status === 'UNCONFIGURED') return 'Unconfigured'
  return String(room.status).replaceAll('_', ' ')
}

function occupancyOf(room: DemoRecord): string {
  if (!room.occupancy || room.occupancy === 'Unknown') return 'Unknown'
  return String(room.occupancy)
}

export function RoomInventoryBoard({ rooms }: { rooms: DemoRecord[] }) {
  const { actor } = useActor()
  const { mobilePreview } = useUi()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const property = db.collections.properties.find((row) => row.businessId === context.businessId)
  const view = params.get('view') === 'list' ? 'list' : 'grid'
  const floor = params.get('floor') ?? ''
  const type = params.get('type') ?? ''
  const query = params.get('q') ?? ''
  const selectedId = params.get('room') ?? ''
  const state = params.get('state') ?? ''
  const floors = db.collections.locations.filter((row) => row.businessId === context.businessId && (row.locationType === 'Floor' || row.locationType === 'FLOOR'))
  const types = db.collections.roomTypes.filter((row) => row.businessId === context.businessId)
  const scoped = rooms.filter((room) => !context.businessId || room.businessId === context.businessId || (!room.businessId && actor.companyId === 'co-harborline'))
  const occupiedMatch = (room: DemoRecord) => Boolean(room.occupancy && room.occupancy !== 'Unknown' && room.occupancy !== 'VACANT')
  const holdText = (room: DemoRecord) => {
    const hold = activeRestriction(db, room.id)
    if (hold) return String(hold.reason)
    if (room.restriction) return String(room.restriction)
    return ''
  }
  const holdMatch = (room: DemoRecord) => room.status === 'OOO' || room.status === 'DND' || Boolean(holdText(room))
  const visible = scoped.filter((room) => {
    if (floor && room.floorId !== floor && room.locationId !== floor) return false
    if (type && room.roomTypeId !== type && room.roomType !== type) return false
    if (query && !String(room.ref).includes(query) && !String(room.title).toLowerCase().includes(query.toLowerCase())) return false
    if (state === 'INACTIVE') return room.status === 'INACTIVE'
    if (state === 'ACTIVE') return room.status !== 'INACTIVE'
    if (state === 'OCCUPIED') return room.status !== 'INACTIVE' && occupiedMatch(room)
    if (state === 'OOO') return room.status !== 'INACTIVE' && holdMatch(room)
    if (state && String(room.status) !== state) return false
    return true
  })
  const physical = scoped.filter((room) => room.status !== 'INACTIVE')
  const occupied = physical.filter(occupiedMatch)
  const cleaning = physical.filter((room) => room.status === 'CLEANING')
  const inspection = physical.filter((room) => room.status === 'PENDING_INSPECTION')
  const holds = physical.filter(holdMatch)
  const selected = scoped.find((room) => room.id === selectedId) ?? null
  const groups = (() => {
    const map = new Map<string, DemoRecord[]>()
    visible.forEach((room) => {
      const key = String(room.floorId ?? room.locationId ?? 'unplaced')
      map.set(key, [...(map.get(key) ?? []), room])
    })
    return [...map.entries()]
  })()

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const openRoom = (room: DemoRecord) => setParam('room', room.id)

  return (
    <div className="room-inventory">
      <div className="page-head">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>{property ? `${property.ref} · ${property.title}` : 'Room inventory'}</Typography.Title>
          <Typography.Text type="secondary">Business date {String(property?.businessDate ?? 'Not initialized')} · {String(property?.businessDateOrigin ?? 'No property date')}</Typography.Text>
        </div>
        {actorHas(actor, 'rooms.configure') ? <Button type="primary" onClick={() => navigate('/hotel/rooms')}>Add room</Button> : null}
      </div>
      <Space wrap style={{ margin: '12px 0' }}>
        <Button onClick={() => setParam('state', '')}>Physical rooms {physical.length}</Button>
        <Button onClick={() => setParam('state', 'OCCUPIED')}>Occupied {occupied.length}</Button>
        <Button onClick={() => setParam('state', 'CLEANING')}>Cleaning {cleaning.length}</Button>
        <Button onClick={() => setParam('state', 'PENDING_INSPECTION')}>Pending inspection {inspection.length}</Button>
        <Button onClick={() => setParam('state', 'OOO')}>Holds {holds.length}</Button>
      </Space>
      <Typography.Paragraph type="secondary">Counts overlap and are not added together. A room with no operational value stays Unconfigured or Unknown. It is not shown as available.</Typography.Paragraph>
      <Space wrap style={{ marginBottom: 12 }}>
        <Segmented aria-label="Board view" value={view} onChange={(value) => setParam('view', String(value))} options={[{ label: 'Grid', value: 'grid' }, { label: 'List', value: 'list' }]} />
        {mobilePreview ? (
          <Select aria-label="Floor selector" allowClear placeholder="Floor" style={{ width: 180 }} value={floor || undefined} onChange={(value) => setParam('floor', value ?? '')} options={floors.map((row) => ({ value: row.id, label: row.title }))} />
        ) : (
          <Select aria-label="Floor filter" allowClear placeholder="Floor" style={{ width: 180 }} value={floor || undefined} onChange={(value) => setParam('floor', value ?? '')} options={floors.map((row) => ({ value: row.id, label: row.title }))} />
        )}
        <Select aria-label="Type filter" allowClear placeholder="Type" style={{ width: 160 }} value={type || undefined} onChange={(value) => setParam('type', value ?? '')} options={types.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <Input.Search aria-label="Search room number" value={query} onChange={(event) => setParam('q', event.target.value)} style={{ width: 200 }} />
        <Button onClick={() => setParams(new URLSearchParams(view === 'list' ? { view: 'list' } : {}))}>Clear filters</Button>
        <Select aria-label="State filter" allowClear placeholder="State" style={{ width: 160 }} value={state || undefined} onChange={(value) => setParam('state', value ?? '')} options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }, { value: 'UNCONFIGURED', label: 'Unconfigured' }]} />
      </Space>
      {visible.length === 0 ? <Empty description="No rooms match these filters." /> : null}
      {view === 'list' ? (
        <div>
          {visible.map((room) => <RoomTile key={room.id} room={room} floors={floors} hold={holdText(room)} onOpen={openRoom} list />)}
        </div>
      ) : (
        <Collapse
          activeKey={groups.map(([key]) => key)}
          items={groups.map(([key, rows]) => ({
            key,
            label: floors.find((floorRow) => floorRow.id === key)?.title ?? 'Unplaced',
            children: <div style={{ display: 'grid', gridTemplateColumns: mobilePreview ? '1fr' : 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>{rows.map((room) => <RoomTile key={room.id} room={room} floors={floors} hold={holdText(room)} onOpen={openRoom} />)}</div>,
          }))}
        />
      )}
      <RoomDrawer room={selected} onClose={() => setParam('room', '')} boardQuery={(() => { const next = new URLSearchParams(params); next.delete('room'); return next.toString() })()} />
    </div>
  )
}

function RoomTile({ room, floors, hold, onOpen, list }: { room: DemoRecord; floors: DemoRecord[]; hold: string; onOpen: (room: DemoRecord) => void; list?: boolean }) {
  const condition = conditionOf(room)
  const occupancy = occupancyOf(room)
  const floor = floors.find((row) => row.id === room.floorId)?.title ?? 'No floor'
  const next = room.status === 'DIRTY' ? 'Assign' : room.capacitySource === 'Missing capacity reference' ? 'Complete capacity' : 'Open'
  const label = `Room ${room.ref}, ${String(room.roomType ?? 'type unknown')}, ${condition}, occupancy ${occupancy}, ${floor}`
  return (
    <Card
      size="small"
      hoverable
      tabIndex={0}
      aria-label={label}
      onClick={() => onOpen(room)}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onOpen(room) } }}
      style={{ marginBottom: list ? 8 : 0 }}
    >
      <Typography.Text strong>{room.ref}</Typography.Text>
      <div>{String(room.roomType ?? 'Unknown type')}</div>
      <div>{condition}</div>
      <div>Occupancy {occupancy}</div>
      <div>{hold ? `Hold: ${hold}` : 'No restriction'}</div>
      <div>{next}</div>
    </Card>
  )
}

function RoomDrawer({ room, onClose, boardQuery }: { room: DemoRecord | null; onClose: () => void; boardQuery: string }) {
  const { actor } = useActor()
  const db = loadDb()
  const navigate = useNavigate()
  if (!room) return <Drawer open={false} onClose={onClose} />
  const amenities = room.businessId ? roomAmenities(actor, room.id) : []
  const assignments = db.collections.housekeepingAssignments.filter((row) => row.roomId === room.id)
  const requests = db.collections.serviceRequests.filter((row) => row.roomId === room.id || row.locationId === room.locationId)
  const missingCapacity = room.capacitySource === 'Missing capacity reference'
  return (
    <Drawer title={`Room ${room.ref}`} open onClose={onClose} size={420}>
      <TabsLike room={room} amenities={amenities} assignments={assignments} requests={requests} hold={(() => { const row = activeRestriction(db, room.id); return row ? String(row.reason) : room.restriction ? String(room.restriction) : '' })()} />
      {missingCapacity ? <Button onClick={() => navigate(`/hotel/room-types/${String(room.roomTypeId)}/capacity?focus=maxOccupancy`)}>Capacity warning</Button> : null}
      <Space wrap style={{ marginTop: 12 }}>
        {actorHas(actor, 'housekeeping.assignment.view') && assignments[0] ? <Link to={`/hk/inspect/${assignments[0].id}`}>Open assignment</Link> : null}
        {actorHas(actor, 'rooms.configure') && room.businessId ? <Link to={`/hotel/rooms?edit=${room.id}`}>Edit room</Link> : null}
        {actorHas(actor, 'rooms.configure') && room.roomTypeId ? <Link to={`/hotel/room-types/${String(room.roomTypeId)}/capacity`}>Inspect type</Link> : null}
        {actorHas(actor, 'housekeeping.assignment.view') ? <Link to={`/m/rooms/${room.id}`}>Original room detail</Link> : null}
        <Button onClick={() => navigate(`/hk/board${boardQuery ? `?${boardQuery}` : ''}`)}>Return to board</Button>
      </Space>
    </Drawer>
  )
}

function TabsLike({ room, amenities, assignments, requests, hold }: { room: DemoRecord; amenities: DemoRecord[]; assignments: DemoRecord[]; requests: DemoRecord[]; hold: string }) {
  const [tab, setTab] = useState('Overview')
  const history = Array.isArray(room.history) ? room.history as Array<{ at: string; action: string; detail: string }> : []
  return (
    <div>
      <Segmented value={tab} onChange={(value) => setTab(String(value))} options={['Overview', 'Amenities', 'Pricing', 'Operations', 'History']} />
      {tab === 'Overview' ? (
        <div style={{ marginTop: 12 }}>
          <p>Property {String(room.propertyId ?? 'Harborline site room')}</p>
          <p>Floor {String(room.floorId ?? room.locationId ?? 'Unknown')}</p>
          <p>Capacity source: {String(room.capacitySource ?? 'Not configured')}</p>
          <Tag>{conditionSafe(room)}</Tag>
          <Tag>{occupancySafe(room)}</Tag>
          <Tag>{hold ? `Hold: ${hold}` : 'No hold'}</Tag>
          <p>Next permitted action: {hold ? 'Clear the hold before assignment' : room.status === 'DIRTY' ? 'Assign this room' : 'Review configuration'}</p>
        </div>
      ) : null}
      {tab === 'Amenities' ? <p style={{ marginTop: 12 }}>{amenities.length ? amenities.map((row) => <Tag key={row.id}>{row.title}</Tag>) : 'No amenities are linked to this room.'}</p> : null}
      {tab === 'Pricing' ? <RoomPricing room={room} /> : null}
      {tab === 'Operations' ? (
        <div style={{ marginTop: 12 }}>
          {assignments.length === 0 && requests.length === 0 ? <Alert type="info" title="No linked assignment or request" description="This room has no operational record yet. No guest or reservation is shown." /> : null}
          {assignments.map((row) => <p key={row.id}>{row.ref} · {row.status}</p>)}
          {requests.map((row) => <p key={row.id}>{row.ref} · {row.status}</p>)}
        </div>
      ) : null}
      {tab === 'History' ? <div style={{ marginTop: 12 }}>{history.length ? history.map((row) => <p key={`${row.at}-${row.action}`}>{row.action}: {row.detail}</p>) : <p>No configuration history is stored for this room.</p>}</div> : null}
    </div>
  )
}

function RoomPricing({ room }: { room: DemoRecord }) {
  const db = loadDb()
  const schedules = db.collections.rateSchedules.filter((row) => row.businessId === room.businessId && row.roomTypeId === room.roomTypeId)
  const limit = db.collections.sellLimits.find((row) => row.businessId === room.businessId && row.roomTypeId === room.roomTypeId)
  if (!room.businessId) return <p style={{ marginTop: 12 }}>Pricing is shown for a configured hotel room type.</p>
  return (
    <div style={{ marginTop: 12 }}>
      <p>Room type {String(room.roomType ?? room.roomTypeId ?? 'Unknown')}</p>
      <p>Saved schedules: {schedules.length ? schedules.map((row) => `${String(row.stayFrom)}–${String(row.stayTo)} ${String(row.amount)} ${String(row.currency)}`).join('; ') : 'None'}</p>
      <p>Sell limit on file: {limit ? `${String(limit.limit)} on ${String(limit.date)}` : 'Not set'}</p>
      <p>A room price is not shown as proof that the room is clean or assignable.</p>
      <Link to="/hotel/rates">Open rates and availability</Link>
    </div>
  )
}

function conditionSafe(room: DemoRecord) {
  if (room.status === 'INACTIVE') return 'Inactive'
  return room.housekeepingCondition ? String(room.housekeepingCondition) : (!room.status || room.status === 'UNCONFIGURED' ? 'Unconfigured' : String(room.status))
}

function occupancySafe(room: DemoRecord) {
  return !room.occupancy || room.occupancy === 'Unknown' ? 'Unknown' : String(room.occupancy)
}
