import { Alert, Button, Card, Empty, Form, Input, InputNumber, Modal, Select, Space, Switch, Table, Tabs, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { SchemaForm } from '../engines/SchemaForm'
import { SchemaList } from '../engines/SchemaList'
import { useActor } from '../context/actorContext'
import { LISTS } from '../metadata/lists'
import { resolveWorkContext } from '../store/context'
import { loadDb } from '../store/db'
import { moduleIsActive } from '../store/eligibility'
import {
  extendConfigurationGrant,
  hotelReadiness,
  KING_CHECKLIST_ITEMS,
  listScoped,
  markHotelReady,
  saveChargeType,
  saveCleaningSchedule,
  saveEligibility,
  saveHotelChecklist,
  saveHousekeepingPriority,
  saveHousekeepingStatus,
  seedHousekeepingDemo,
  setConfigActive,
} from '../store/housekeepingConfig'
import type { DemoRecord } from '../types/domain'
import type { FormSchema } from '../types/schema'
import { message } from '../ui/message'

function useHotelContext() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  return { actor, db, context }
}

function GrantBar({ permission, moduleId }: { permission: 'housekeeping.configure' | 'folio.configure'; moduleId: string }) {
  const { actor, context } = useHotelContext()
  const active = moduleIsActive(loadDb(), actor, moduleId, context.businessId)
  if (!active) return <Alert type="warning" showIcon title={`${moduleId} is not active`} description="Configuration stays blocked until the module is activated." style={{ marginBottom: 12 }} />
  if (actorHas(actor, permission)) return null
  return (
    <Alert
      type="info"
      showIcon
      title={`${permission} is not granted`}
      description="Saving is refused until this grant is added. Granting authority stays separate from operational permission."
      action={actor.id === 'first_admin' ? <Button onClick={() => {
        const result = extendConfigurationGrant(actor, permission)
        if (!result.ok) message.error(result.error.message)
        else message.success(`${permission} added. Other grants were kept.`)
      }}>Add {permission}</Button> : undefined}
      style={{ marginBottom: 12 }}
    />
  )
}

export function HousekeepingConfigurationPage() {
  const { actor, db, context } = useHotelContext()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<string>()
  const [editing, setEditing] = useState<DemoRecord | null>(null)
  const [error, setError] = useState<string | null>(null)
  const statuses = listScoped(actor, 'housekeepingStatuses').filter((row) => `${row.ref} ${row.title}`.toLowerCase().includes(query.toLowerCase()) && (!active || row.status === active))
  const schedules = listScoped(actor, 'cleaningSchedules')
  const priorities = listScoped(actor, 'housekeepingPriorities').slice().sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
  const roomTypes = db.collections.roomTypes.filter((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const statusSchema: FormSchema = {
    key: 'hkStatus',
    title: 'Status code',
    endpoint: '/hk/configuration',
    permission: 'housekeeping.configure',
    sections: [{
      key: 'main',
      title: 'Status code',
      fields: [
        { name: 'code', label: 'Status code', type: 'text', rules: [{ required: true }] },
        { name: 'label', label: 'Status label', type: 'text', rules: [{ required: true }] },
        { name: 'meaning', label: 'Meaning', type: 'select', rules: [{ required: true }], options: ['Vacant dirty', 'Vacant clean', 'Occupied dirty', 'Occupied clean', 'Out of order', 'Out of service'].map((value) => ({ value, label: value })) },
        { name: 'active', label: 'Active', type: 'switch' },
      ],
    }],
  }
  return (
    <div>
      <Typography.Title level={3}>Housekeeping configuration</Typography.Title>
      <Typography.Paragraph>Housekeeping → Configuration. Occupancy, cleaning condition, sale restriction, and release stay separate. Saving a label does not clean or release a room, and saving a schedule does not create a job.</Typography.Paragraph>
      <GrantBar permission="housekeeping.configure" moduleId="MOD-006" />
      {error ? <Alert type="error" title={error} action={<Button onClick={() => { setError(null); window.location.reload() }}>Retry</Button>} /> : null}
      <Tabs items={[
        {
          key: 'status',
          label: 'Status codes',
          children: (
            <div>
              <Space wrap style={{ marginBottom: 12 }}>
                <Input.Search aria-label="Search status codes" value={query} onChange={(event) => setQuery(event.target.value)} />
                <Select aria-label="Status active filter" allowClear placeholder="Active" style={{ width: 140 }} value={active} onChange={setActive} options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }]} />
                <Button onClick={() => {
                  const result = seedHousekeepingDemo(actor)
                  if (!result.ok) message.error(result.error.message)
                  else message.success('Demonstration codes, departure schedule, and priorities saved. No job was created.')
                }}>Save demonstration codes</Button>
                <Button onClick={() => { try { loadDb(); setError(null) } catch (err) { setError(err instanceof Error ? err.message : 'Status codes could not be loaded.') } }}>Retry</Button>
              </Space>
              {statuses.length === 0 ? <Empty description="No housekeeping status is configured." /> : (
                <Table rowKey="id" pagination={{ pageSize: 25 }} dataSource={statuses} columns={[
                  { title: 'Code', dataIndex: 'ref' },
                  { title: 'Label', dataIndex: 'title' },
                  { title: 'Meaning', dataIndex: 'meaning' },
                  { title: 'Active', render: (_, row) => row.status },
                  { title: 'Actions', render: (_, row) => (
                    <Space>
                      <Button size="small" onClick={() => setEditing(row)}>Edit</Button>
                      <Button size="small" onClick={() => {
                        Modal.confirm({
                          title: row.status === 'ACTIVE' ? 'Deactivate this status code?' : 'Reactivate this status code?',
                          onOk: () => {
                            const result = setConfigActive(actor, 'housekeepingStatuses', row.id, row.status !== 'ACTIVE', row.version)
                            if (!result.ok) message.error(result.error.message)
                            else message.success(row.status === 'ACTIVE' ? 'Status deactivated. Historical room status stays readable.' : 'Status reactivated.')
                          },
                        })
                      }}>{row.status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}</Button>
                    </Space>
                  ) },
                ]} />
              )}
              <Card title={editing ? `Edit ${editing.ref}` : 'Create status code'} style={{ marginTop: 16 }}>
                <SchemaForm
                  schema={statusSchema}
                  initialValues={editing ? { code: editing.ref, label: editing.title, meaning: editing.meaning, active: editing.status === 'ACTIVE' } : { active: true }}
                  submitLabel="Save status"
                  onCancel={() => setEditing(null)}
                  onSubmit={async (values) => {
                    const result = saveHousekeepingStatus(actor, { id: editing?.id, code: String(values.code ?? ''), label: String(values.label ?? ''), meaning: String(values.meaning ?? ''), active: values.active !== false, expectedVersion: editing?.version })
                    if (!result.ok) return result.error.fields ?? { form: result.error.message }
                    message.success('Status saved. No room was cleaned or released.')
                    setEditing(null)
                  }}
                />
              </Card>
              <SchemaList schema={LISTS.housekeepingStatuses} collection="housekeepingStatuses" />
            </div>
          ),
        },
        {
          key: 'schedules',
          label: 'Schedules',
          children: (
            <div>
              {schedules.length === 0 ? <Empty description="No cleaning schedule is configured." /> : (
                <Table rowKey="id" pagination={false} dataSource={schedules} columns={[
                  { title: 'Name', dataIndex: 'title' },
                  { title: 'Trigger', dataIndex: 'trigger' },
                  { title: 'Room type', render: (_, row) => String(row.roomTypeId ?? 'All room types') },
                  { title: 'Active', dataIndex: 'status' },
                ]} />
              )}
              <Card title="Departure-clean schedule" style={{ marginTop: 16 }}>
                <Form layout="vertical" initialValues={{ name: 'Departure clean', trigger: 'Departure', active: true }} onFinish={(values) => {
                  const result = saveCleaningSchedule(actor, { name: values.name, trigger: values.trigger, roomTypeId: values.roomTypeId, active: values.active !== false })
                  if (!result.ok) message.error(result.error.message)
                  else message.success('Schedule saved. No operational job was created.')
                }}>
                  <Form.Item name="name" label="Schedule name" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item name="trigger" label="Generate when" rules={[{ required: true }]}><Select options={[{ value: 'Departure', label: 'Departure' }, { value: 'Stayover', label: 'Stayover' }]} /></Form.Item>
                  <Form.Item name="roomTypeId" label="Room type"><Select allowClear options={roomTypes.map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
                  <Form.Item name="active" label="Active" valuePropName="checked"><Switch /></Form.Item>
                  <Button type="primary" htmlType="submit">Save schedule</Button>
                </Form>
              </Card>
            </div>
          ),
        },
        {
          key: 'priorities',
          label: 'Priorities',
          children: (
            <div>
              {priorities.length === 0 ? <Empty description="No housekeeping priority is configured." /> : (
                <Table rowKey="id" pagination={false} dataSource={priorities} columns={[
                  { title: 'Code', dataIndex: 'ref' },
                  { title: 'Label', dataIndex: 'title' },
                  { title: 'Board order', dataIndex: 'sortOrder' },
                ]} />
              )}
              <Card title="Priority label" style={{ marginTop: 16 }}>
                <Form layout="vertical" onFinish={(values) => {
                  const result = saveHousekeepingPriority(actor, { code: values.code, label: values.label, sortOrder: Number(values.sortOrder), active: true })
                  if (!result.ok) message.error(result.error.message)
                  else message.success('Priority saved. No job was created.')
                }}>
                  <Form.Item name="code" label="Priority code" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item name="label" label="Priority label" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item name="sortOrder" label="Board order" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
                  <Button type="primary" htmlType="submit">Save priority</Button>
                </Form>
              </Card>
            </div>
          ),
        },
      ]} />
    </div>
  )
}

type Item = { id: string; label: string; required: boolean; order: number; photoRequired: boolean }

export function HotelChecklistPage() {
  const { actor, db, context } = useHotelContext()
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<Item[]>(KING_CHECKLIST_ITEMS.map((item) => ({ ...item })))
  const [preview, setPreview] = useState(false)
  const [editing, setEditing] = useState<DemoRecord | null>(null)
  const roomTypes = db.collections.roomTypes.filter((row) => row.businessId === context.businessId)
  const rows = listScoped(actor, 'checklistTemplates').filter((row) => row.roomTypeId && String(row.title).toLowerCase().includes(query.toLowerCase()))
  const move = (index: number, delta: number) => {
    setItems((current) => {
      const next = [...current]
      const target = index + delta
      if (target < 0 || target >= next.length) return current
      const swap = next[index]
      next[index] = next[target]
      next[target] = swap
      return next.map((item, order) => ({ ...item, order: order + 1 }))
    })
  }
  return (
    <div>
      <Typography.Title level={3}>Cleaning checklists</Typography.Title>
      <Typography.Paragraph>Housekeeping → Checklists. Inspection results PASS, FAIL, and REWORK stay operational and are not edited here. A new version affects future work only.</Typography.Paragraph>
      <GrantBar permission="housekeeping.configure" moduleId="MOD-006" />
      <Input.Search aria-label="Search checklists" value={query} onChange={(event) => setQuery(event.target.value)} style={{ marginBottom: 12 }} />
      {rows.length === 0 ? <Empty description="No cleaning checklist exists. Later cleaning cannot enforce required items." /> : rows.map((row) => (
        <Card key={row.id} title={`${row.ref} · ${row.title}`} extra={<Button onClick={() => {
          setEditing(row)
          setItems(Array.isArray(row.items) ? (row.items as Item[]).map((item, index) => ({ id: item.id, label: item.label, required: item.required !== false, order: Number(item.order ?? index + 1), photoRequired: item.photoRequired === true })) : [])
        }}>Edit</Button>}>
          <p>Room type {String(row.roomTypeCode ?? row.roomTypeId)} · Version {String(row.checklistVersion ?? 1)} · {row.status}</p>
        </Card>
      ))}
      <Card title={editing ? 'Edit checklist' : 'New checklist'} style={{ marginTop: 16 }}>
        <Form layout="vertical" initialValues={{ name: 'KING departure clean', roomTypeId: roomTypes.find((row) => row.ref === 'KING')?.id }} onFinish={(values) => {
          const result = saveHotelChecklist(actor, { id: editing?.id, name: values.name, roomTypeId: values.roomTypeId, items, expectedVersion: editing?.version })
          if (!result.ok) message.error(result.error.message)
          else {
            message.success(`Checklist saved as version ${String(result.data.checklistVersion)}. Running jobs keep their frozen version.`)
            setEditing(null)
          }
        }}>
          <Form.Item name="name" label="Checklist name" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="roomTypeId" label="Room type" rules={[{ required: true }]}><Select options={roomTypes.filter((row) => row.status === 'ACTIVE').map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
          {items.map((item, index) => (
            <Space key={item.id} wrap style={{ display: 'flex', marginBottom: 8 }} draggable onDragStart={(event) => event.dataTransfer.setData('text/plain', String(index))} onDragOver={(event) => event.preventDefault()} onDrop={(event) => {
              const from = Number(event.dataTransfer.getData('text/plain'))
              setItems((current) => {
                const next = [...current]
                const [moved] = next.splice(from, 1)
                next.splice(index, 0, moved)
                return next.map((row, order) => ({ ...row, order: order + 1 }))
              })
            }}>
              <Input aria-label={`Checklist item ${index + 1}`} value={item.label} onChange={(event) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, label: event.target.value } : row))} />
              <InputNumber aria-label={`Item order ${index + 1}`} value={item.order} onChange={(value) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, order: Number(value ?? 0) } : row))} />
              <Switch aria-label={`Required ${index + 1}`} checked={item.required} onChange={(checked) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, required: checked } : row))} />
              <Typography.Text>Required</Typography.Text>
              <Switch aria-label={`Photo required ${index + 1}`} checked={item.photoRequired} onChange={(checked) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, photoRequired: checked } : row))} />
              <Typography.Text>Photo</Typography.Text>
              <Button onClick={() => move(index, -1)}>Move up</Button>
              <Button onClick={() => move(index, 1)}>Move down</Button>
              <Button onClick={() => setItems((current) => current.filter((_, rowIndex) => rowIndex !== index).map((row, order) => ({ ...row, order: order + 1 })))}>Remove</Button>
            </Space>
          ))}
          <Space wrap>
            <Button onClick={() => setItems((current) => [...current, { id: `item-${current.length + 1}-${Date.now()}`, label: '', required: true, order: current.length + 1, photoRequired: false }])}>Add item</Button>
            <Button onClick={() => setPreview(true)}>Preview</Button>
            <Button type="primary" htmlType="submit">Save checklist</Button>
          </Space>
        </Form>
      </Card>
      <Modal open={preview} title="Checklist preview" onCancel={() => setPreview(false)} footer={<Button onClick={() => setPreview(false)}>Close preview</Button>}>
        <ol>{[...items].sort((a, b) => a.order - b.order).map((item) => <li key={item.id}>{item.label || 'Blank item'}{item.required ? ' · required' : ''}{item.photoRequired ? ' · photo required' : ''}</li>)}</ol>
      </Modal>
    </div>
  )
}

export function HousekeepingPersonnelPage() {
  const { actor, db, context } = useHotelContext()
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState<string>()
  const [eligible, setEligible] = useState<string>()
  const property = db.collections.properties.find((row) => row.businessId === context.businessId)
  const people = db.collections.employees.filter((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const rows = useMemo(() => people.filter((person) => {
    const row = db.collections.housekeepingEligibility.find((item) => item.employeeId === person.id && item.businessId === context.businessId)
    const flag = row?.eligible === true && row.status === 'ACTIVE'
    return `${person.ref} ${person.title}`.toLowerCase().includes(query.toLowerCase())
      && (!department || String(person.departmentName) === department)
      && (!eligible || (eligible === 'yes') === flag)
      && (!property || person.propertyId === property.id || person.propertyId == null)
  }), [people, db, context.businessId, query, department, eligible, property])
  const departments = [...new Set(people.map((row) => String(row.departmentName ?? '')).filter(Boolean))]
  return (
    <div>
      <Typography.Title level={3}>Housekeeping personnel</Typography.Title>
      <Typography.Paragraph>Housekeeping → Personnel. Only active people on this property are listed. Foreign personal data is not shown. <Link to="/organization/people">Open People</Link> if an attendant is missing.</Typography.Paragraph>
      <GrantBar permission="housekeeping.configure" moduleId="MOD-006" />
      <Space wrap style={{ marginBottom: 12 }}>
        <Input.Search aria-label="Search attendants" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select aria-label="Department filter" allowClear placeholder="Department" style={{ width: 180 }} value={department} onChange={setDepartment} options={departments.map((value) => ({ value, label: value }))} />
        <Select aria-label="Property filter" value={property?.id} style={{ width: 180 }} options={property ? [{ value: property.id, label: String(property.ref) }] : []} />
        <Select aria-label="Eligibility filter" allowClear placeholder="Eligible" style={{ width: 140 }} value={eligible} onChange={setEligible} options={[{ value: 'yes', label: 'Eligible' }, { value: 'no', label: 'Not eligible' }]} />
      </Space>
      {people.length === 0 ? <Empty description="No attendant is eligible for Harbor Court." /> : rows.length === 0 ? <Empty description="No attendant matches these filters." /> : (
        <Table rowKey="id" pagination={{ pageSize: 25 }} dataSource={rows} columns={[
          { title: 'Employee', render: (_, row) => `${row.ref} · ${row.title}` },
          { title: 'Department', render: (_, row) => String(row.departmentName ?? '') },
          { title: 'Property', render: () => String(property?.ref ?? '') },
          { title: 'Eligible', render: (_, row) => db.collections.housekeepingEligibility.some((item) => item.employeeId === row.id && item.eligible === true && item.status === 'ACTIVE') ? 'Yes' : 'No' },
          { title: 'Actions', render: (_, row) => {
            const current = db.collections.housekeepingEligibility.find((item) => item.employeeId === row.id)
            const isEligible = current?.eligible === true && current.status === 'ACTIVE'
            return <Button onClick={() => {
              const apply = () => {
                const result = saveEligibility(actor, { employeeId: row.id, eligible: !isEligible, department: String(row.departmentName ?? 'Housekeeping'), expectedVersion: current?.version })
                if (!result.ok) message.error(result.error.message)
                else message.success(isEligible ? 'Eligibility removed. Existing assignments stay in history.' : 'Attendant is eligible.')
              }
              if (isEligible) Modal.confirm({ title: 'Remove eligibility?', content: 'Future assignment cannot select this attendant. Existing history stays.', onOk: apply })
              else apply()
            }}>{isEligible ? 'Remove eligibility' : 'Make eligible'}</Button>
          } },
        ]} />
      )}
    </div>
  )
}

export function ChargeTypesPage() {
  const { actor, db, context } = useHotelContext()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<string>()
  const property = db.collections.properties.find((row) => row.businessId === context.businessId)
  const folio = moduleIsActive(db, actor, 'MOD-005', context.businessId)
  const rows = listScoped(actor, 'chargeTypes').filter((row) => `${row.ref} ${row.title}`.toLowerCase().includes(query.toLowerCase()) && (!active || row.status === active))
  if (!folio) return <Alert type="info" showIcon title="Charge setup is hidden" description="MOD-005 is inactive. Checkout stays possible without folio charge types." />
  return (
    <div>
      <Typography.Title level={3}>Charge types</Typography.Title>
      <Typography.Paragraph>Folio → Charge types. Currency {String(property?.currency ?? 'BDT')}. Blank default amount is not zero. Tax, posting, and billing stay out of scope.</Typography.Paragraph>
      <GrantBar permission="folio.configure" moduleId="MOD-005" />
      <Space wrap style={{ marginBottom: 12 }}>
        <Input.Search aria-label="Search charge types" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select aria-label="Charge active filter" allowClear placeholder="Active" style={{ width: 140 }} value={active} onChange={setActive} options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }]} />
      </Space>
      {rows.length === 0 ? <Empty description="No charge type exists. A later posting cannot use an inactive or missing charge type." /> : (
        <Table rowKey="id" pagination={{ pageSize: 25 }} dataSource={rows} columns={[
          { title: 'Code', dataIndex: 'ref' },
          { title: 'Name', dataIndex: 'title' },
          { title: 'Default amount', render: (_, row) => row.amountBlank ? 'Blank' : String(row.defaultAmount) },
          { title: 'Currency', dataIndex: 'currency' },
          { title: 'Active', dataIndex: 'status' },
          { title: 'Actions', render: (_, row) => <Button onClick={() => {
            Modal.confirm({
              title: row.status === 'ACTIVE' ? 'Deactivate this charge type?' : 'Reactivate this charge type?',
              onOk: () => {
                const result = setConfigActive(actor, 'chargeTypes', row.id, row.status !== 'ACTIVE', row.version)
                if (!result.ok) message.error(result.error.message)
              },
            })
          }}>{row.status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}</Button> },
        ]} />
      )}
      <Card title="Save charge type" style={{ marginTop: 16 }}>
        <Form layout="vertical" initialValues={{ active: true, defaultAmount: '' }} onFinish={(values) => {
          const result = saveChargeType(actor, { code: values.code, name: values.name, defaultAmount: String(values.defaultAmount ?? ''), active: values.active !== false })
          if (!result.ok) message.error(result.error.message)
          else message.success('Charge type saved. No posting was created.')
        }}>
          <Form.Item name="code" label="Charge type code" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="name" label="Charge type name" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="defaultAmount" label="Default amount"><Input placeholder="Leave blank when the amount comes from the rate" /></Form.Item>
          <Form.Item label="Currency"><Input readOnly value={String(property?.currency ?? 'BDT')} /></Form.Item>
          <Form.Item name="active" label="Active" valuePropName="checked"><Switch /></Form.Item>
          <Button type="primary" htmlType="submit">Save charge type</Button>
        </Form>
      </Card>
      <SchemaList schema={LISTS.chargeTypes} collection="chargeTypes" />
    </div>
  )
}

export function HotelReadinessPage() {
  const { actor } = useHotelContext()
  const [tick, setTick] = useState(0)
  void tick
  const result = hotelReadiness(actor)
  return (
    <div>
      <Typography.Title level={3}>Hotel readiness</Typography.Title>
      <Typography.Paragraph>Hotel → Readiness. Mark ready does not activate the workspace. Batch 18 owns activation.</Typography.Paragraph>
      <Table rowKey="id" pagination={false} dataSource={result.checks} columns={[
        { title: 'Check', dataIndex: 'label' },
        { title: 'Result', render: (_, row) => row.ok ? 'Pass' : 'Fail' },
        { title: 'Open', render: (_, row) => <Link to={row.route}>Open setting</Link> },
      ]} />
      <Space style={{ marginTop: 16 }}>
        <Button onClick={() => setTick((value) => value + 1)}>Recheck</Button>
        {result.ready ? <Button type="primary" onClick={() => {
          Modal.confirm({
            title: 'Mark ready to receive reservations?',
            content: 'This does not create a reservation and does not activate the workspace.',
            onOk: () => {
              const saved = markHotelReady(actor)
              if (!saved.ok) message.error(saved.error.message)
              else message.success('Hotel marked ready. Workspace activation stays with Batch 18.')
            },
          })
        }}>Mark ready to receive reservations</Button> : <Alert type="warning" title="The hotel remains not ready." />}
      </Space>
    </div>
  )
}
