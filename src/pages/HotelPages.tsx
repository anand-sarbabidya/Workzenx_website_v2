import { Alert, Button, Card, Checkbox, Descriptions, Drawer, Form, Input, InputNumber, Modal, Select, Space, Switch, Table, Typography } from 'antd'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { SchemaForm } from '../engines/SchemaForm'
import { useActor } from '../context/actorContext'
import { resolveWorkContext } from '../store/context'
import { loadDb } from '../store/db'
import {
  activateProperty,
  assignAmenities,
  capacityReadiness,
  deactivateProperty,
  listHotel,
  personMatches,
  roomAmenities,
  saveAccommodation,
  saveAmenity,
  saveCapacity,
  savePerson,
  saveProperty,
  saveRoom,
  saveRoomType,
  setRoomActive,
} from '../store/hotel'
import { saveLocation } from '../store/organization'
import { moduleIsActive } from '../store/eligibility'
import { applyRestriction, clearRestriction, roomBlocks } from '../store/housekeepingConfig'
import type { FormSchema } from '../types/schema'
import { message } from '../ui/message'

function useHotel() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const business = db.collections.businesses.find((row) => row.id === context.businessId)
  return { actor, db, context, business }
}

export function PropertySetupPage() {
  const { actor, db, context, business } = useHotel()
  const [query, setQuery] = useState('')
  const [state, setState] = useState<string>()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const [detail, setDetail] = useState<string | null>(null)
  const [confirmActivate, setConfirmActivate] = useState<string | null>(null)
  const navigate = useNavigate()
  const rows = listHotel(actor, 'properties').filter((row) => {
    const text = `${row.ref} ${row.title}`.toLowerCase()
    return (!query || text.includes(query.toLowerCase())) && (!state || row.status === state)
  })
  const current = db.collections.properties.find((row) => row.id === (detail ?? editing))
  const sites = db.collections.sites.filter((row) => row.companyId === actor.companyId)
  const schema: FormSchema = {
    key: 'property',
    title: 'Property',
    endpoint: '/hotel/properties',
    permission: 'property.configure',
    sections: [{
      key: 'main',
      title: 'Property',
      fields: [
        { name: 'name', label: 'Property name', type: 'text', rules: [{ required: true }] },
        { name: 'business', label: 'Business', type: 'readonly' },
        { name: 'siteId', label: 'Site', type: 'select', rules: [{ required: true }], options: sites.map((site) => ({ value: site.id, label: `${site.ref} · ${site.title}${site.businessId === context.businessId ? '' : ' · other business'}` })) },
        { name: 'timezone', label: 'Timezone', type: 'select', rules: [{ required: true }], options: ['Asia/Dhaka', 'Asia/Dubai', 'Europe/London', 'UTC'].map((value) => ({ value, label: value })) },
        { name: 'currency', label: 'Currency', type: 'readonly' },
      ],
    }],
  }
  return (
    <div>
      <Typography.Title level={3}>Property setup</Typography.Title>
      <Typography.Paragraph type="secondary">Hotel → Property setup. Business {String(business?.ref ?? 'None')}. Save needs property.configure. MOD-001 must already be active.</Typography.Paragraph>
      {!moduleActive(db, context.businessId, 'MOD-001') ? <Alert type="warning" showIcon title="MOD-001 is not active" description="Activate hotel property management before saving a property." style={{ marginBottom: 12 }} /> : null}
      {!actorHas(actor, 'property.configure') ? <Alert type="info" showIcon title="property.configure is not granted" description="A save from this page is refused until the Hotel configuration administrator role is assigned." style={{ marginBottom: 12 }} /> : null}
      <Space wrap style={{ marginBottom: 12 }}>
        <Input.Search aria-label="Search properties" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select aria-label="Property state" allowClear placeholder="State" style={{ width: 160 }} value={state} onChange={setState} options={['DRAFT', 'ACTIVE', 'INACTIVE'].map((value) => ({ value, label: value }))} />
        <Button type="primary" onClick={() => { setEditing(null); setOpen(true) }}>Create</Button>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </Space>
      <Table
        rowKey="id"
        dataSource={rows}
        pagination={{ pageSize: 25 }}
        locale={{ emptyText: 'No property is configured. Create the property before rooms or rates.' }}
        columns={[
          { title: 'ID', dataIndex: 'ref' },
          { title: 'Property', dataIndex: 'title' },
          { title: 'Business', render: () => String(business?.ref ?? '') },
          { title: 'Site', render: (_, row) => String(db.collections.sites.find((site) => site.id === row.siteId)?.ref ?? row.siteId) },
          { title: 'Timezone', dataIndex: 'timezone' },
          { title: 'Currency', dataIndex: 'currency' },
          { title: 'State', dataIndex: 'status' },
          { title: 'Actions', render: (_, row) => (
            <Space>
              <Button onClick={() => setDetail(row.id)}>Open</Button>
              <Button onClick={() => { setEditing(row.id); setOpen(true) }}>Edit</Button>
              {row.status !== 'ACTIVE' ? <Button onClick={() => setConfirmActivate(row.id)}>Activate</Button> : null}
              {row.status === 'ACTIVE' ? <Button onClick={() => {
                Modal.confirm({ title: 'Deactivate this property?', content: 'New room setup stops. Existing records remain readable.', onOk: () => {
                  const result = deactivateProperty(actor, row.id, row.version)
                  if (!result.ok) message.error(result.error.message)
                  else message.success('Property deactivated')
                } })
              }}>Deactivate</Button> : null}
            </Space>
          ) },
        ]}
      />
      <Drawer title={editing ? 'Edit property' : 'Create property'} open={open} onClose={() => setOpen(false)} destroyOnHidden>
        <SchemaForm
          schema={schema}
          readOnlyNames={['business', 'currency', ...(editing ? ['siteId'] : [])]}
          initialValues={{
            name: current && editing ? current.title : 'Harbor Court',
            business: String(business?.ref ?? ''),
            siteId: current && editing ? current.siteId : sites.find((site) => site.businessId === context.businessId)?.id,
            timezone: current && editing ? current.timezone : 'Asia/Dhaka',
            currency: 'BDT',
          }}
          submitLabel="Save"
          onCancel={() => setOpen(false)}
          onSubmit={(values) => {
            const site = db.collections.sites.find((row) => row.id === values.siteId)
            const result = saveProperty(actor, {
              id: editing ?? undefined,
              name: String(values.name ?? ''),
              siteId: String(values.siteId ?? ''),
              timezone: String(values.timezone ?? ''),
              expectedVersion: editing ? current?.version : undefined,
            })
            if (!result.ok) return result.error.fields ?? { form: result.error.message }
            message.success(editing ? 'Property updated' : `${result.data.ref} saved as Draft`)
            setOpen(false)
            void site
          }}
        />
      </Drawer>
      <Drawer title="Property" open={Boolean(detail)} onClose={() => setDetail(null)}>
        {current ? (
          <Descriptions column={1} size="small">
            <Descriptions.Item label="ID">{current.ref}</Descriptions.Item>
            <Descriptions.Item label="Property">{current.title}</Descriptions.Item>
            <Descriptions.Item label="State">{current.status}</Descriptions.Item>
            <Descriptions.Item label="Business date">{String(current.businessDate ?? 'Not initialized')}</Descriptions.Item>
            <Descriptions.Item label="Origin">{String(current.businessDateOrigin ?? 'None')}</Descriptions.Item>
          </Descriptions>
        ) : null}
      </Drawer>
      <Modal
        open={Boolean(confirmActivate)}
        title="Activate this property?"
        okText="Activate"
        cancelText="Cancel"
        onCancel={() => setConfirmActivate(null)}
        onOk={() => {
          if (!confirmActivate) return
          const result = activateProperty(actor, confirmActivate)
          setConfirmActivate(null)
          if (!result.ok) message.error(result.error.message)
          else {
            message.success('Property activated. Business date initialized once.')
            navigate('/hotel/setup')
          }
        }}
      >
        Activation initializes the demo business date 2026-12-27 once. The date cannot be edited here.
      </Modal>
    </div>
  )
}

function moduleActive(db: ReturnType<typeof loadDb>, businessId: string | null, moduleId: string) {
  const business = db.collections.businesses.find((row) => row.id === businessId)
  return Array.isArray(business?.activatedModules) && business.activatedModules.map(String).includes(moduleId)
}

export function HotelSetupPage() {
  const { actor, db, context } = useHotel()
  const property = listHotel(actor, 'properties')[0]
  const readiness = capacityReadiness(actor)
  return (
    <Card title="Property setup checklist">
      <Typography.Paragraph>Proposed checklist. The exact activation checklist remains Open.</Typography.Paragraph>
      <p>Property: {property ? `${property.ref} · ${property.status}` : 'Not created'}</p>
      <p>Business date: {String(property?.businessDate ?? 'Missing')} · {String(property?.businessDateOrigin ?? 'No origin')}</p>
      <p>Buildings and floors: {listHotel(actor, 'locations').length}</p>
      <p>Accommodation types: {listHotel(actor, 'accommodationTypes').length}</p>
      <p>Room types missing capacity: {readiness.missing.join(', ') || 'None'}</p>
      <p>Open configuration exceptions: {db.collections.configurationExceptions.filter((row) => row.businessId === context.businessId && row.status === 'OPEN').length}</p>
      {db.collections.configurationExceptions.some((row) => row.businessId === context.businessId && row.status === 'OPEN') ? <Alert type="warning" title="An unresolved configuration exception blocks readiness." description="Correct the related sell limit, then resolve the exception." /> : null}
      <Space wrap>
        <Link to="/hotel/locations">Locations</Link>
        <Link to="/hotel/accommodation">Accommodation types</Link>
        <Link to="/hotel/business-date">Business date</Link>
        <Link to="/hotel/room-types">Room types</Link>
      </Space>
      <Typography.Paragraph type="secondary">Business {String(context.businessId)}. Night-audit close is not available.</Typography.Paragraph>
      <span hidden>{db.schemaVersion}</span>
    </Card>
  )
}

export function BusinessDatePage() {
  const { actor } = useHotel()
  const property = listHotel(actor, 'properties').find((row) => row.status === 'ACTIVE')
  if (!property) return <Alert type="info" title="Business date is missing" description="Activate the property to initialize the date. This screen does not edit the date." />
  return (
    <Card title="Property business date">
      <Descriptions column={1}>
        <Descriptions.Item label="Property">{property.ref} · {property.title}</Descriptions.Item>
        <Descriptions.Item label="Business date">{String(property.businessDate ?? 'Business date is missing')}</Descriptions.Item>
        <Descriptions.Item label="Origin">{String(property.businessDateOrigin ?? 'None')}</Descriptions.Item>
        <Descriptions.Item label="Timezone">{String(property.timezone)}</Descriptions.Item>
        <Descriptions.Item label="State">{String(property.businessDateState ?? 'Open')}</Descriptions.Item>
      </Descriptions>
      <Typography.Paragraph>The date is read-only. Night-audit close is a later operation.</Typography.Paragraph>
    </Card>
  )
}

export function HotelLocationsPage() {
  const { actor, db, context } = useHotel()
  const property = listHotel(actor, 'properties')[0]
  const sites = db.collections.sites.filter((row) => row.businessId === context.businessId)
  const locations = listHotel(actor, 'locations')
  const [form] = Form.useForm()
  if (!property) return <Alert type="info" title="No building or floor exists for Harbor Court." description="Create the property first." />
  return (
    <div>
      <Typography.Title level={3}>Locations</Typography.Title>
      <Typography.Paragraph>Same location records as Organization. Parent must belong to site {String(sites[0]?.ref ?? '')}.</Typography.Paragraph>
      {locations.length === 0 ? <Alert type="info" title="No building or floor exists for Harbor Court." /> : null}
      <Table rowKey="id" dataSource={locations} pagination={{ pageSize: 25 }} columns={[
        { title: 'Name', dataIndex: 'title' },
        { title: 'Type', dataIndex: 'locationType' },
        { title: 'Parent', render: (_, row) => String(locations.find((item) => item.id === row.parentId)?.title ?? 'Site') },
        { title: 'Property', render: () => String(property.ref) },
        { title: 'Active', render: (_, row) => row.isActive === false ? 'Inactive' : 'Active' },
      ]} />
      <Card title="Save location" style={{ marginTop: 16 }}>
        <Form form={form} layout="vertical" onFinish={(values) => {
          const site = sites[0]
          if (!site) return
          const result = saveLocation(actor, { title: values.title, locationType: values.locationType, parentId: values.parentId ?? null, siteId: values.siteId || site.id, isActive: values.isActive !== false })
          if (!result.ok) message.error(result.error.message)
          else {
            message.success('Location saved')
            form.resetFields()
          }
        }}>
          <Form.Item name="title" label="Location name" rules={[{ required: true }]}><Input aria-label="Location name" /></Form.Item>
          <Form.Item name="locationType" label="Location type" initialValue="Building"><Select options={['Building', 'Floor', 'Area'].map((value) => ({ value, label: value }))} /></Form.Item>
          <Form.Item name="siteId" label="Site" initialValue={sites[0]?.id}><Select options={db.collections.sites.filter((row) => row.companyId === actor.companyId).map((site) => ({ value: site.id, label: `${site.ref} · ${site.title}` }))} /></Form.Item>
          <Form.Item name="parentId" label="Parent location"><Select allowClear options={locations.map((row) => ({ value: row.id, label: row.title }))} /></Form.Item>
          <Form.Item name="isActive" label="Active" valuePropName="checked" initialValue={true}><Switch /></Form.Item>
          <Button type="primary" htmlType="submit">Save location</Button>
        </Form>
      </Card>
    </div>
  )
}

export function AccommodationPage() {
  const { actor } = useHotel()
  const rows = listHotel(actor, 'accommodationTypes')
  const [form] = Form.useForm()
  return (
    <div>
      <Typography.Title level={3}>Accommodation types</Typography.Title>
      <Table rowKey="id" dataSource={rows} locale={{ emptyText: 'No accommodation type exists.' }} pagination={{ pageSize: 25 }} columns={[
        { title: 'Code', dataIndex: 'ref' },
        { title: 'Name', dataIndex: 'title' },
        { title: 'Active', dataIndex: 'status' },
        { title: 'Actions', render: (_, row) => <Button onClick={() => {
          const result = saveAccommodation(actor, { id: row.id, code: String(row.ref), name: String(row.title), active: row.status !== 'ACTIVE', expectedVersion: row.version })
          if (!result.ok) message.error(result.error.message)
        }}>{row.status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}</Button> },
      ]} />
      <Form form={form} layout="inline" style={{ marginTop: 16 }} onFinish={(values) => {
        const result = saveAccommodation(actor, { code: values.code, name: values.name, active: true })
        if (!result.ok) message.error(result.error.message)
        else { message.success('Accommodation type saved'); form.resetFields() }
      }}>
        <Form.Item name="code" rules={[{ required: true }]}><Input aria-label="Accommodation code" placeholder="ACC-KING" /></Form.Item>
        <Form.Item name="name" rules={[{ required: true }]}><Input aria-label="Accommodation name" placeholder="King" /></Form.Item>
        <Button type="primary" htmlType="submit">Save accommodation</Button>
      </Form>
    </div>
  )
}

export function RoomTypesPage() {
  const { actor, db } = useHotel()
  const rows = listHotel(actor, 'roomTypes')
  const accommodations = listHotel(actor, 'accommodationTypes').filter((row) => row.status === 'ACTIVE')
  const readiness = capacityReadiness(actor)
  const [form] = Form.useForm()
  return (
    <div>
      <Typography.Title level={3}>Room types</Typography.Title>
      {!readiness.ready ? <Alert type="warning" showIcon title="Capacity reference is missing" description={`Readiness stays blocked for ${readiness.missing.join(', ')}. A room type can still be saved.`} /> : null}
      <Table rowKey="id" dataSource={rows} locale={{ emptyText: 'No room type exists. A reservation cannot select a room type yet.' }} columns={[
        { title: 'Code', dataIndex: 'ref' },
        { title: 'Name', dataIndex: 'title' },
        { title: 'Category', dataIndex: 'category' },
        { title: 'Accommodation', render: (_, row) => String(db.collections.accommodationTypes.find((item) => item.id === row.accommodationTypeId)?.ref ?? '') },
        { title: 'Capacity', render: (_, row) => row.capacityId ? 'Complete' : 'Empty' },
        { title: 'State', dataIndex: 'status' },
        { title: 'Actions', render: (_, row) => <Space><Link to={`/hotel/room-types/${row.id}/capacity`}>Complete capacity</Link><Button onClick={() => {
          const result = saveRoomType(actor, { id: row.id, code: String(row.ref), name: String(row.title), category: String(row.category), accommodationTypeId: String(row.accommodationTypeId), active: row.status !== 'ACTIVE', expectedVersion: row.version })
          if (!result.ok) message.error(result.error.message)
        }}>{row.status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}</Button></Space> },
      ]} />
      <Form form={form} layout="vertical" style={{ maxWidth: 480, marginTop: 16 }} onFinish={(values) => {
        const result = saveRoomType(actor, { code: values.code, name: values.name, category: values.category, accommodationTypeId: values.accommodationTypeId })
        if (!result.ok) message.error(result.error.message)
        else { message.success('Room type saved. Capacity is still empty.'); form.resetFields() }
      }}>
        <Form.Item name="code" label="Room type code" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="name" label="Name" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="category" label="Category" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="accommodationTypeId" label="Accommodation type" rules={[{ required: true }]}><Select options={accommodations.map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} /></Form.Item>
        <Form.Item label="Occupancy capacity"><Input readOnly value="Empty until capacity is saved" /></Form.Item>
        <Button type="primary" htmlType="submit">Save room type</Button>
      </Form>
    </div>
  )
}

export function CapacityPage() {
  const { actor, db } = useHotel()
  const { id } = useParams()
  const [params] = useSearchParams()
  const roomType = db.collections.roomTypes.find((row) => row.id === id)
  const capacity = db.collections.occupancyCapacities.find((row) => row.id === roomType?.capacityId)
  const rooms = listHotel(actor, 'rooms').filter((row) => row.roomTypeId === id)
  const focus = params.get('focus')
  const returnTo = params.get('return')
  const navigate = useNavigate()
  if (!roomType) return <Alert type="warning" title="Room type not found" />
  return (
    <Card title={`Capacity · ${roomType.ref}`}>
      <Typography.Paragraph>Effective capacity comes from this room type unless a room override is on. Inheritance updates rooms that use {roomType.ref}.</Typography.Paragraph>
      <Form layout="vertical" initialValues={{ maxAdults: capacity?.maxAdults, maxChildren: capacity?.maxChildren ?? 0, maxOccupancy: capacity?.maxOccupancy, enforce: capacity?.enforce !== false, roomOverride: false }} onFinish={(values) => {
        const result = saveCapacity(actor, {
          roomTypeId: roomType.id,
          roomId: values.roomOverride ? values.roomId : undefined,
          maxAdults: Number(values.maxAdults),
          maxChildren: Number(values.maxChildren),
          maxOccupancy: Number(values.maxOccupancy),
          enforce: values.enforce !== false,
          expectedVersion: capacity?.version,
        })
        if (!result.ok) {
          message.error(result.error.message)
          const field = result.error.fields?.maxAdults ? 'Maximum adults' : result.error.fields?.maxChildren ? 'Maximum children' : 'Maximum occupancy'
          document.querySelector<HTMLInputElement>(`[aria-label="${field}"]`)?.focus()
        } else {
          message.success('Capacity saved')
          if (returnTo) navigate(`${returnTo}?filter=${params.get('filter') ?? 'failed'}&focus=${params.get('focusCheck') ?? 'capacity'}`)
        }
      }}>
        <Form.Item name="maxAdults" label="Maximum adults" rules={[{ required: true }]}><InputNumber aria-label="Maximum adults" min={0} /></Form.Item>
        <Form.Item name="maxChildren" label="Maximum children" rules={[{ required: true }]}><InputNumber aria-label="Maximum children" min={0} /></Form.Item>
        <Form.Item name="maxOccupancy" label="Maximum occupancy" rules={[{ required: true }]} validateStatus={focus === 'maxOccupancy' ? 'error' : undefined}><InputNumber aria-label="Maximum occupancy" autoFocus={focus === 'maxOccupancy'} min={1} /></Form.Item>
        <Form.Item name="enforce" label="Enforce capacity" valuePropName="checked"><Switch /></Form.Item>
        <Form.Item name="roomOverride" label="Room override" valuePropName="checked"><Switch /></Form.Item>
        <Form.Item name="roomId" label="Room"><Select allowClear options={rooms.map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
        <Button type="primary" htmlType="submit">Save capacity</Button>
        <Button onClick={() => returnTo ? navigate(`${returnTo}?filter=${params.get('filter') ?? ''}`) : history.back()}>Cancel</Button>
        {returnTo ? <Button onClick={() => navigate(`${returnTo}?filter=${params.get('filter') ?? ''}`)}>Back to readiness</Button> : null}
      </Form>
    </Card>
  )
}

export function HotelRoomsPage() {
  const { actor, db } = useHotel()
  const [params, setParams] = useSearchParams()
  const [floor, setFloor] = useState<string>()
  const [type, setType] = useState<string>()
  const [state, setState] = useState<string>()
  const [editing, setEditing] = useState<string | null>(params.get('edit'))
  const [editTick, setEditTick] = useState(0)
  const rooms = listHotel(actor, 'rooms')
  const storedVersion = editing ? sessionStorage.getItem(`workzenx.roomEdit.${editing}`) : null
  const openedVersion = storedVersion ? Number(storedVersion) : null
  void editTick
  const beginEdit = (id: string, version: number) => {
    sessionStorage.setItem(`workzenx.roomEdit.${id}`, String(version))
    setEditTick((value) => value + 1)
    setEditing(id)
    const next = new URLSearchParams(params)
    next.set('edit', id)
    setParams(next)
  }
  const endEdit = () => {
    if (editing) sessionStorage.removeItem(`workzenx.roomEdit.${editing}`)
    setEditing(null)
    setEditTick((value) => value + 1)
    const next = new URLSearchParams(params)
    next.delete('edit')
    setParams(next)
  }
  const floors = listHotel(actor, 'locations').filter((row) => row.locationType === 'Floor' || row.locationType === 'FLOOR')
  const locations = listHotel(actor, 'locations')
  const types = listHotel(actor, 'roomTypes')
  const visible = rooms.filter((row) => (!floor || row.floorId === floor) && (!type || row.roomTypeId === type) && (!state || (state === 'INACTIVE' ? row.status === 'INACTIVE' : row.status !== 'INACTIVE')))
  const current = rooms.find((row) => row.id === editing)
  return (
    <div>
      <Typography.Title level={3}>Rooms</Typography.Title>
      <Space wrap style={{ marginBottom: 12 }}>
        <Select aria-label="Floor filter" allowClear placeholder="Floor" style={{ width: 160 }} value={floor} onChange={setFloor} options={floors.map((row) => ({ value: row.id, label: row.title }))} />
        <Select aria-label="Type filter" allowClear placeholder="Type" style={{ width: 160 }} value={type} onChange={setType} options={types.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <Select aria-label="State filter" allowClear placeholder="State" style={{ width: 160 }} value={state} onChange={setState} options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }]} />
        <Button onClick={() => { setFloor(undefined); setType(undefined); setState(undefined) }}>Clear filters</Button>
      </Space>
      <Table rowKey="id" dataSource={visible} locale={{ emptyText: 'No physical room exists. Assignment cannot use a room number that has not been created.' }} columns={[
        { title: 'Room', render: (_, row) => <Link to={`/hotel/rooms/${row.id}`}>{row.ref}</Link> },
        { title: 'Type', dataIndex: 'roomType' },
        { title: 'Floor', render: (_, row) => String(floors.find((item) => item.id === row.floorId)?.title ?? '') },
        { title: 'Active', render: (_, row) => row.status === 'INACTIVE' ? 'Inactive' : 'Active' },
        { title: 'Housekeeping', render: (_, row) => String(row.housekeepingCondition ?? 'Unconfigured') },
        { title: 'Actions', render: (_, row) => <Space><Button onClick={() => beginEdit(row.id, row.version)}>Edit</Button><Button onClick={() => {
          Modal.confirm({ title: row.status === 'INACTIVE' ? 'Reactivate this room?' : 'Deactivate this room?', content: 'History remains. A new assignment cannot use an inactive room.', onOk: () => {
            const result = setRoomActive(actor, row.id, row.status === 'INACTIVE', row.version)
            if (!result.ok) message.error(result.error.message)
          } })
        }}>{row.status === 'INACTIVE' ? 'Reactivate' : 'Deactivate'}</Button></Space> },
      ]} />
      <RoomForm key={`${current?.id ?? 'new'}:${openedVersion ?? 'open'}`} editing={current ? { ...current, version: openedVersion ?? current.version } : undefined} floors={locations} types={types} onDone={endEdit} onStale={() => {
        if (!current) return
        sessionStorage.setItem(`workzenx.roomEdit.${current.id}`, String(current.version))
        setEditTick((value) => value + 1)
      }} />
      <span hidden>{db.collections.rooms.length}</span>
    </div>
  )
}

function RoomForm({ editing, floors, types, onDone, onStale }: { editing?: { id: string; ref: string; roomTypeId?: unknown; floorId?: unknown; version: number; status: string }; floors: Array<{ id: string; title: string; locationType?: unknown; isActive?: unknown }>; types: Array<{ id: string; ref: string; title: string; status: string }>; onDone: () => void; onStale?: () => void }) {
  const { actor } = useActor()
  const [form] = Form.useForm()
  return (
    <Card title={editing ? `Edit room ${editing.ref}` : 'Create room'} style={{ marginTop: 16 }}>
      <Form form={form} layout="vertical" initialValues={editing ? { number: editing.ref, roomTypeId: editing.roomTypeId, floorId: editing.floorId, active: editing.status !== 'INACTIVE' } : { active: true }} onFinish={(values) => {
        const result = saveRoom(actor, { id: editing?.id, number: values.number, roomTypeId: values.roomTypeId, floorId: values.floorId, active: values.active !== false, expectedVersion: editing?.version })
        if (!result.ok) {
          message.error(result.error.message)
          if (result.error.status === 409) onStale?.()
        } else { message.success('Room saved. It is not available for sale.'); form.resetFields(); onDone() }
      }}>
        <Form.Item name="number" label="Room number" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="roomTypeId" label="Room type" rules={[{ required: true }]}><Select options={types.map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}${row.status === 'ACTIVE' ? '' : ' · inactive'}` }))} /></Form.Item>
        <Form.Item name="floorId" label="Floor" rules={[{ required: true }]}><Select options={floors.map((row) => ({ value: row.id, label: `${row.title}${row.locationType === 'Floor' || row.locationType === 'FLOOR' ? '' : ` · ${String(row.locationType)}`}` }))} /></Form.Item>
        <Form.Item name="active" label="Active" valuePropName="checked"><Switch /></Form.Item>
        <Button type="primary" htmlType="submit">Save room</Button>
      </Form>
    </Card>
  )
}

export function HotelRoomDetailPage() {
  const { actor, db } = useHotel()
  const { id } = useParams()
  const [reason, setReason] = useState('Air conditioning not cooling')
  const [workOrderId, setWorkOrderId] = useState<string>()
  const room = db.collections.rooms.find((row) => row.id === id)
  if (!room || room.businessId !== resolveWorkContext(actor, db).businessId) return <Alert type="warning" title="Room not found in this business" />
  const amenities = roomAmenities(actor, room.id)
  const restrictions = db.collections.roomRestrictions.filter((row) => row.roomId === room.id).sort((a, b) => String(b.appliedAt).localeCompare(String(a.appliedAt)))
  const maintenance = moduleIsActive(db, actor, 'MOD-027', String(room.businessId))
  const workOrders = db.collections.workOrders.filter((row) => row.businessId === room.businessId || row.siteId === room.siteId)
  return (
    <Card title={`Room ${room.ref}`}>
      <p>Type {String(room.roomType)} · Floor {String(room.floorId)} · {String(room.housekeepingCondition)}</p>
      <p>Occupancy {String(room.occupancy ?? 'Unconfigured')} · Capacity source: {String(room.capacitySource)}</p>
      <p>Amenities: {amenities.map((row) => row.title).join(', ') || 'None'}</p>
      <Typography.Title level={5}>Restrictions</Typography.Title>
      {restrictions.filter((row) => row.status === 'ACTIVE').length === 0 ? <Typography.Paragraph>No maintenance restriction is active on this room.</Typography.Paragraph> : null}
      {restrictions.map((row) => (
        <Card key={row.id} size="small" style={{ marginBottom: 8 }}>
          <p>{String(row.reason)} · {row.status} · Owner {String(row.ownerName)} · {String(row.workOrderId ?? 'Local hold')}</p>
          {row.status === 'ACTIVE' ? <Button onClick={() => {
            Modal.confirm({
              title: 'Clear this restriction?',
              content: 'Clearing re-evaluates other blocks before assignment eligibility returns.',
              onOk: () => {
                const result = clearRestriction(actor, row.id, row.version)
                if (!result.ok) message.error(result.error.message)
                else message.success(roomBlocks(loadDb(), room).length ? 'Restriction cleared. Another block still applies.' : 'Restriction cleared. No other block remains.')
              },
            })
          }}>Clear restriction</Button> : <Typography.Text type="secondary">Cleared {String(row.clearedAt ?? '')}</Typography.Text>}
        </Card>
      ))}
      <Form layout="vertical" onFinish={() => {
        Modal.confirm({
          title: 'Apply restriction?',
          content: `${reason}. Assignment stays blocked until this hold is cleared separately.`,
          onOk: () => {
            const result = applyRestriction(actor, { roomId: room.id, reason, workOrderId })
            if (!result.ok) message.error(result.error.message)
            else message.success('Restriction applied. Completing a work order will not clear it.')
          },
        })
      }}>
        <Form.Item label="Room"><Input readOnly value={String(room.ref)} /></Form.Item>
        <Form.Item label="Reason" required><Input aria-label="Restriction reason" value={reason} onChange={(event) => setReason(event.target.value)} /></Form.Item>
        {maintenance ? <Form.Item label="Work order" required><Select aria-label="Restriction work order" value={workOrderId} onChange={setWorkOrderId} options={workOrders.map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} /></Form.Item> : <Typography.Paragraph>MOD-027 is inactive. This is an authorized local hold. Work order is hidden.</Typography.Paragraph>}
        <Button type="primary" htmlType="submit">Apply restriction</Button>
      </Form>
      <Link to="/hotel/rooms">Back to rooms</Link>
    </Card>
  )
}

export function AmenitiesPage() {
  const { actor } = useHotel()
  const amenities = listHotel(actor, 'amenities')
  const rooms = listHotel(actor, 'rooms').filter((row) => row.status !== 'INACTIVE')
  const [roomId, setRoomId] = useState<string>()
  const [selected, setSelected] = useState<string[]>([])
  return (
    <div>
      <Typography.Title level={3}>Amenities</Typography.Title>
      <Typography.Paragraph>Amenities do not change occupancy, availability, or inventory counts.</Typography.Paragraph>
      <Table rowKey="id" dataSource={amenities} locale={{ emptyText: 'No amenities are recorded. Amenities do not change occupancy or availability.' }} columns={[
        { title: 'Code', dataIndex: 'ref' },
        { title: 'Name', dataIndex: 'title' },
        { title: 'Applies to', dataIndex: 'appliesTo' },
        { title: 'Active', dataIndex: 'status' },
      ]} />
      <Form layout="inline" style={{ margin: '16px 0' }} onFinish={(values) => {
        const result = saveAmenity(actor, { code: values.code, name: values.name, appliesTo: values.appliesTo, active: true })
        if (!result.ok) message.error(result.error.message)
        else message.success('Amenity saved')
      }}>
        <Form.Item name="code" rules={[{ required: true }]}><Input aria-label="Amenity code" placeholder="AM-AC" /></Form.Item>
        <Form.Item name="name" rules={[{ required: true }]}><Input aria-label="Amenity name" placeholder="Air conditioning" /></Form.Item>
        <Form.Item name="appliesTo" initialValue="Room"><Select style={{ width: 140 }} options={[{ value: 'Room', label: 'Room' }, { value: 'Room type', label: 'Room type' }]} /></Form.Item>
        <Button htmlType="submit">Save amenity</Button>
      </Form>
      <Card title="Assign to room">
        <Select aria-label="Amenity room" style={{ width: 200 }} value={roomId} onChange={(value) => { setRoomId(value); setSelected(roomAmenities(actor, value).map((row) => row.id)) }} options={rooms.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <div style={{ marginTop: 12 }}>
          {amenities.filter((row) => row.status === 'ACTIVE').map((row) => (
            <Checkbox key={row.id} checked={selected.includes(row.id)} onChange={(event) => {
              setSelected(event.target.checked ? [...selected, row.id] : selected.filter((id) => id !== row.id))
            }}>{row.title}</Checkbox>
          ))}
        </div>
        <Button style={{ marginTop: 12 }} type="primary" disabled={!roomId} onClick={() => {
          if (!roomId) return
          const result = assignAmenities(actor, roomId, selected)
          if (!result.ok) message.error(result.error.message)
          else message.success('Amenities saved. Inventory counts are unchanged.')
        }}>Save assignment</Button>
      </Card>
    </div>
  )
}

export function PeoplePage() {
  const { actor, db, context, business } = useHotel()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<string>()
  const [detailId, setDetailId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const people = db.collections.employees.filter((row) => row.businessId === context.businessId && row.personKind === 'MINIMUM')
  const properties = listHotel(actor, 'properties')
  const visible = people.filter((row) => `${row.ref} ${row.title}`.toLowerCase().includes(query.toLowerCase()) && (!active || row.status === active))
  const hrActive = Array.isArray(business?.activatedModules) && business.activatedModules.map(String).includes('MOD-029')
  const detail = people.find((row) => row.id === detailId)
  const editing = people.find((row) => row.id === editingId)
  return (
    <div>
      <Typography.Title level={3}>People</Typography.Title>
      <Typography.Paragraph>Organization → People. Minimum records use core.user.create. No login, payroll, or attendance grant is created. HR and Attendance stay inactive.</Typography.Paragraph>
      <Space wrap>
        <Input.Search aria-label="Search people" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select aria-label="Person state" allowClear placeholder="Active" value={active} onChange={setActive} options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }]} />
      </Space>
      <Table style={{ marginTop: 12 }} rowKey="id" dataSource={visible} locale={{ emptyText: 'No person record exists. Housekeeping eligibility cannot select an attendant yet.' }} columns={[
        { title: 'Person', dataIndex: 'ref' },
        { title: 'Display name', dataIndex: 'title' },
        { title: 'Business', render: () => String(business?.ref ?? '') },
        { title: 'Property', render: (_, row) => String(db.collections.properties.find((item) => item.id === row.propertyId)?.ref ?? '') },
        { title: 'Department', dataIndex: 'departmentName' },
        { title: 'Active', dataIndex: 'status' },
        { title: 'Linked user', render: (_, row) => String(row.linkedUserId ?? 'None') },
        { title: 'HR match', render: (_, row) => {
          const match = personMatches(actor, row.id)
          if (!hrActive) return 'HR inactive'
          return match.ambiguous ? 'Ambiguous match. Link manually.' : 'No ambiguous match'
        } },
        { title: 'Actions', render: (_, row) => <Space>
          <Button onClick={() => setDetailId(row.id)}>Open</Button>
          <Button onClick={() => setEditingId(row.id)}>Edit</Button>
          <Button onClick={() => {
            Modal.confirm({ title: 'Deactivate this person?', content: 'The person cannot be newly marked eligible. History remains. No login is removed because none was created.', onOk: () => {
              const result = savePerson(actor, { id: row.id, identifier: String(row.ref), displayName: String(row.title), propertyId: String(row.propertyId), department: String(row.departmentName), active: false, expectedVersion: row.version })
              if (!result.ok) message.error(result.error.message)
            } })
          }}>Deactivate</Button>
        </Space> },
      ]} />
      {detail ? <Card title={`Person ${detail.ref}`} style={{ marginTop: 16 }}>
        <p>{String(detail.title)}</p>
        <p>Business {String(business?.ref ?? '')}</p>
        <p>Property {String(db.collections.properties.find((item) => item.id === detail.propertyId)?.ref ?? '')}</p>
        <p>Department {String(detail.departmentName)}</p>
        <p>Active {String(detail.status)}</p>
        <p>Linked user {String(detail.linkedUserId ?? 'None')}. No login was created.</p>
        <Button onClick={() => setDetailId(null)}>Close</Button>
      </Card> : null}
      <Card title={editing ? `Edit person ${editing.ref}` : 'Save person'} style={{ marginTop: 16 }}>
        <Form key={editing?.id ?? 'new'} layout="vertical" initialValues={editing ? { identifier: editing.ref, displayName: editing.title, propertyId: editing.propertyId, department: editing.departmentName, active: editing.status === 'ACTIVE' } : { active: true }} onFinish={(values) => {
          const result = savePerson(actor, { id: editing?.id, identifier: values.identifier, displayName: values.displayName, propertyId: values.propertyId, department: values.department, active: values.active !== false, expectedVersion: editing?.version })
          if (!result.ok) message.error(result.error.message)
          else {
            message.success(editing ? 'Person updated. No login was created.' : 'Person saved. No login was created.')
            setEditingId(null)
          }
        }}>
          <Form.Item name="identifier" label="Person identifier" rules={[{ required: true }]}><Input disabled={Boolean(editing)} /></Form.Item>
          <Form.Item name="displayName" label="Display name" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item label="Business"><Input readOnly value={String(business?.ref ?? '')} /></Form.Item>
          <Form.Item name="propertyId" label="Property" rules={[{ required: true }]}><Select options={db.collections.properties.filter((row) => context.businessId === 'bus-river' ? row.businessId === context.businessId : row.companyId === actor.companyId).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}${row.businessId === context.businessId ? '' : ' · other business'}` }))} /></Form.Item>
          <Form.Item name="department" label="Department" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="active" label="Active" valuePropName="checked"><Switch /></Form.Item>
          <Button type="primary" htmlType="submit">Save person</Button>
          {editing ? <Button onClick={() => setEditingId(null)}>Cancel</Button> : null}
        </Form>
      </Card>
      <Typography.Paragraph type="secondary">River offers no Harbor property. A Harbor save against another business is refused. Quay records stay outside Harbor.</Typography.Paragraph>
      <span hidden>{properties.length}</span>
    </div>
  )
}
