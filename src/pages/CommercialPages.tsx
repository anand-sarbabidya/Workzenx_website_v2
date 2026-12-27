import { Alert, Button, Card, Drawer, Form, Input, InputNumber, Modal, Select, Space, Switch, Table, Tabs, TimePicker, Typography } from 'antd'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { SchemaForm } from '../engines/SchemaForm'
import { useActor } from '../context/actorContext'
import { resolveWorkContext } from '../store/context'
import { loadDb } from '../store/db'
import { moduleIsActive } from '../store/eligibility'
import {
  attachPackage,
  availabilityPreview,
  clearRestriction,
  listCommercial,
  openExceptionCount,
  previewGroupRequest,
  resolveException,
  saveGroupPolicy,
  savePropertyPolicy,
  saveRatePlan,
  saveRateSchedule,
  saveReservationPolicy,
  saveRestriction,
  saveSellLimit,
  setRatePlanState,
} from '../store/commercial'
import type { DemoRecord } from '../types/domain'
import type { FormSchema } from '../types/schema'
import { message } from '../ui/message'

function useCommercial() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const property = db.collections.properties.find((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
    ?? db.collections.properties.find((row) => row.businessId === context.businessId)
  const roomTypes = db.collections.roomTypes.filter((row) => row.businessId === context.businessId)
  return { actor, db, context, property, roomTypes, revision }
}

function historyOf(record: DemoRecord) {
  return Array.isArray(record.history) ? record.history as Array<{ at: string; action: string; detail: string }> : []
}

function moduleOn(actor: ReturnType<typeof useActor>['actor'], businessId: string | null, moduleId: string) {
  return moduleIsActive(loadDb(), actor, moduleId, businessId)
}

export function RatePlansPage() {
  const { actor, context, property, roomTypes } = useCommercial()
  const [query, setQuery] = useState('')
  const [state, setState] = useState<string>()
  const [roomTypeId, setRoomTypeId] = useState<string>()
  const [sellFrom, setSellFrom] = useState('')
  const [sellTo, setSellTo] = useState('')
  const [open, setOpen] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const navigate = useNavigate()
  const plans = listCommercial(actor, 'ratePlans').filter((row) => {
    const text = `${row.ref} ${row.title}`.toLowerCase()
    const types = Array.isArray(row.roomTypeIds) ? row.roomTypeIds.map(String) : []
    const overlaps = (!sellFrom || String(row.sellTo) >= sellFrom) && (!sellTo || String(row.sellFrom) <= sellTo)
    return (!query || text.includes(query.toLowerCase())) && (!state || row.status === state) && (!roomTypeId || types.includes(roomTypeId)) && overlaps
  })
  const schema: FormSchema = {
    key: 'ratePlan',
    title: 'Rate plan',
    endpoint: '/hotel/rate-plans',
    permission: 'rates.configure',
    sections: [{
      key: 'main',
      title: 'Rate plan',
      fields: [
        { name: 'code', label: 'Rate plan code', type: 'text', rules: [{ required: true }] },
        { name: 'name', label: 'Rate plan name', type: 'text', rules: [{ required: true }] },
        { name: 'property', label: 'Property', type: 'readonly' },
        { name: 'sellFrom', label: 'Sell from', type: 'date', rules: [{ required: true }] },
        { name: 'sellTo', label: 'Sell to', type: 'date', rules: [{ required: true }] },
        { name: 'roomTypeIds', label: 'Eligible room types', type: 'multiSelect', rules: [{ required: true }], options: roomTypes.filter((row) => row.status === 'ACTIVE').map((row) => ({ value: row.id, label: String(row.ref) })) },
      ],
    }],
  }
  return (
    <div>
      <Typography.Title level={3}>Rate plans</Typography.Title>
      <Typography.Paragraph>Hotel → Rate plans. Property {String(property?.ref ?? 'None')}. Currency {String(property?.currency ?? 'Unknown')}. Business date {String(property?.businessDate ?? 'Missing')}.</Typography.Paragraph>
      {!moduleOn(actor, context.businessId, 'MOD-003') ? <Alert type="warning" showIcon title="MOD-003 is not active" description="Rate plans stay blocked until reservation management is activated." style={{ marginBottom: 12 }} /> : null}
      {!actorHas(actor, 'rates.configure') ? <Alert type="info" showIcon title="rates.configure is not granted" description="Saving a rate plan is refused until the role includes rates.configure." style={{ marginBottom: 12 }} /> : null}
      {loadError ? <Alert type="error" title={loadError} action={<Button onClick={() => { setLoadError(null); window.location.reload() }}>Retry</Button>} /> : null}
      <Space wrap style={{ margin: '12px 0' }}>
        <Input.Search aria-label="Search rate plans" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select aria-label="Rate plan state" allowClear placeholder="State" style={{ width: 140 }} value={state} onChange={setState} options={['DRAFT', 'ACTIVE', 'INACTIVE'].map((value) => ({ value, label: value }))} />
        <Select aria-label="Rate plan room type" allowClear placeholder="Room type" style={{ width: 160 }} value={roomTypeId} onChange={setRoomTypeId} options={roomTypes.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <Input aria-label="Sell from filter" placeholder="Sell from" value={sellFrom} onChange={(event) => setSellFrom(event.target.value)} style={{ width: 140 }} />
        <Input aria-label="Sell to filter" placeholder="Sell to" value={sellTo} onChange={(event) => setSellTo(event.target.value)} style={{ width: 140 }} />
        <Button type="primary" onClick={() => setOpen(true)}>Create</Button>
        <Button onClick={() => { try { loadDb(); setLoadError(null) } catch (error) { setLoadError(error instanceof Error ? error.message : 'Rate plans could not be loaded.') } }}>Retry</Button>
      </Space>
      <Table
        rowKey="id"
        dataSource={plans}
        pagination={{ pageSize: 25 }}
        locale={{ emptyText: 'No rate plan exists. A reservation cannot select a Harbor rate yet.' }}
        columns={[
          { title: 'Code', dataIndex: 'ref', sorter: (a, b) => String(a.ref).localeCompare(String(b.ref)) },
          { title: 'Name', dataIndex: 'title' },
          { title: 'Property', render: () => String(property?.ref ?? '') },
          { title: 'Sell from', dataIndex: 'sellFrom' },
          { title: 'Sell to', dataIndex: 'sellTo' },
          { title: 'State', dataIndex: 'status' },
          { title: 'Package', render: (_, row) => listCommercial(actor, 'ratePackages').filter((item) => item.ratePlanId === row.id).map((item) => item.ref).join(', ') || 'None' },
          { title: 'Actions', render: (_, row) => <Button onClick={() => navigate(`/hotel/rate-plans/${row.id}`)}>Open</Button> },
        ]}
      />
      <Drawer title="Create rate plan" open={open} onClose={() => setOpen(false)} destroyOnHidden>
        <SchemaForm
          schema={schema}
          readOnlyNames={['property']}
          initialValues={{ property: String(property?.ref ?? ''), sellFrom: '', sellTo: '', roomTypeIds: [] }}
          submitLabel="Save draft"
          onCancel={() => setOpen(false)}
          onSubmit={(values) => {
            const result = saveRatePlan(actor, {
              code: String(values.code ?? ''),
              name: String(values.name ?? ''),
              sellFrom: String(values.sellFrom ?? '').slice(0, 10),
              sellTo: String(values.sellTo ?? '').slice(0, 10),
              roomTypeIds: Array.isArray(values.roomTypeIds) ? values.roomTypeIds.map(String) : [],
            })
            if (!result.ok) return result.error.fields ?? { form: result.error.message }
            message.success(`${result.data.ref} saved as Draft`)
            setOpen(false)
            navigate(`/hotel/rate-plans/${result.data.id}`)
          }}
        />
      </Drawer>
    </div>
  )
}

const PLAN_TABS = ['Overview', 'Pricing', 'Packages', 'History'] as const

export function RatePlanDetailPage() {
  const { actor, property, roomTypes } = useCommercial()
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const tab = PLAN_TABS.includes(requested as typeof PLAN_TABS[number]) ? requested! : 'Overview'
  const plan = listCommercial(actor, 'ratePlans').find((row) => row.id === id)
  if (!plan) return <Alert type="warning" title="Rate plan not found in this business" description="A plan from another property is not shown here." />
  const schedules = listCommercial(actor, 'rateSchedules').filter((row) => row.ratePlanId === plan.id)
  const packages = listCommercial(actor, 'ratePackages').filter((row) => row.ratePlanId === plan.id)
  return (
    <div>
      <Typography.Title level={3}>{String(plan.ref)} · {String(plan.title)}</Typography.Title>
      <Typography.Paragraph>{String(plan.status)} · Sell {String(plan.sellFrom)} to {String(plan.sellTo)} · {String(property?.currency ?? '')}</Typography.Paragraph>
      <Space wrap style={{ marginBottom: 12 }}>
        <Button onClick={() => {
          Modal.confirm({
            title: 'Activate this rate plan?',
            content: 'Activation needs pricing for every eligible room type. An overlapping schedule keeps activation blocked.',
            onOk: () => {
              const result = setRatePlanState(actor, plan.id, 'ACTIVE', plan.version)
              if (!result.ok) message.error(result.error.message)
              else message.success('Rate plan activated')
            },
          })
        }}>Activate</Button>
        <Button onClick={() => {
          Modal.confirm({
            title: plan.status === 'INACTIVE' ? 'Reactivate this rate plan?' : 'Deactivate this rate plan?',
            content: 'Deactivation stops future selection. History remains.',
            onOk: () => {
              const next = plan.status === 'INACTIVE' ? 'ACTIVE' : 'INACTIVE'
              const result = setRatePlanState(actor, plan.id, next, plan.version)
              if (!result.ok) message.error(result.error.message)
            },
          })
        }}>{plan.status === 'INACTIVE' ? 'Reactivate' : 'Deactivate'}</Button>
        <Link to="/hotel/rate-plans">Back to rate plans</Link>
      </Space>
      <Tabs activeKey={tab} onChange={(next) => setParams(next === 'Overview' ? {} : { tab: next })} items={[
        { key: 'Overview', label: 'Overview', children: <Card>
          <p>Code {String(plan.ref)}</p>
          <p>Eligible room types {(Array.isArray(plan.roomTypeIds) ? plan.roomTypeIds : []).map((typeId) => roomTypes.find((row) => row.id === typeId)?.ref ?? typeId).join(', ')}</p>
          <PlanEditor plan={plan} roomTypes={roomTypes} />
        </Card> },
        { key: 'Pricing', label: 'Pricing', children: <PricingPanel plan={plan} schedules={schedules} roomTypes={roomTypes} currency={String(property?.currency ?? '')} /> },
        { key: 'Packages', label: 'Packages', children: <PackagePanel plan={plan} packages={packages} currency={String(property?.currency ?? '')} /> },
        { key: 'History', label: 'History', children: <div>{historyOf(plan).length ? historyOf(plan).map((row) => <p key={`${row.at}-${row.action}`}>{row.action}: {row.detail}</p>) : 'No history yet.'}</div> },
      ]} />
    </div>
  )
}

function PlanEditor({ plan, roomTypes }: { plan: DemoRecord; roomTypes: DemoRecord[] }) {
  const { actor } = useActor()
  const [saveError, setSaveError] = useState<string | null>(null)
  return (
    <Form
      layout="vertical"
      initialValues={{ name: plan.title, sellFrom: String(plan.sellFrom ?? ''), sellTo: String(plan.sellTo ?? ''), roomTypeIds: plan.roomTypeIds }}
      onFinish={(values) => {
        const result = saveRatePlan(actor, {
          id: plan.id,
          code: String(plan.ref),
          name: String(values.name ?? ''),
          sellFrom: String(values.sellFrom ?? '').slice(0, 10),
          sellTo: String(values.sellTo ?? '').slice(0, 10),
          roomTypeIds: Array.isArray(values.roomTypeIds) ? values.roomTypeIds.map(String) : [],
          expectedVersion: plan.version,
        })
        if (!result.ok) {
          setSaveError(result.error.message)
          message.error(result.error.message)
          return
        }
        setSaveError(null)
        message.success('Rate plan updated')
      }}
    >
      {saveError ? <Alert type="error" title="Save failed" description={`${saveError} The entered values remain for correction.`} style={{ marginBottom: 12 }} /> : null}
      <Form.Item name="name" label="Rate plan name" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="sellFrom" label="Sell from" rules={[{ required: true }]}><Input aria-label="Edit sell from" /></Form.Item>
      <Form.Item name="sellTo" label="Sell to" rules={[{ required: true }]}><Input aria-label="Edit sell to" /></Form.Item>
      <Form.Item name="roomTypeIds" label="Eligible room types" rules={[{ required: true }]}><Select mode="multiple" options={roomTypes.filter((row) => row.status === 'ACTIVE').map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
      <Button type="primary" htmlType="submit">Save plan</Button>
    </Form>
  )
}

function PricingPanel({ plan, schedules, roomTypes, currency }: { plan: DemoRecord; schedules: DemoRecord[]; roomTypes: DemoRecord[]; currency: string }) {
  const { actor } = useActor()
  const [form] = Form.useForm()
  const eligible = roomTypes.filter((row) => Array.isArray(plan.roomTypeIds) && plan.roomTypeIds.map(String).includes(row.id))
  return (
    <div>
      <Typography.Paragraph>Stay dates are separate from sell dates. Currency {currency}. A zero price is stored as zero. A missing schedule stays unpriced. V3.5 asks for an amount greater than zero; this batch stores a nonnegative amount so zero and no price stay distinct.</Typography.Paragraph>
      {schedules.some((row) => row.overlap) ? <Alert type="warning" title="Overlapping schedules need resolution" description="Proposed rule: overlapping stay ranges are flagged and activation stays blocked until the overlap is removed." /> : null}
      <Table rowKey="id" dataSource={schedules} pagination={false} columns={[
        { title: 'Room type', render: (_, row) => String(roomTypes.find((item) => item.id === row.roomTypeId)?.ref ?? '') },
        { title: 'Stay from', dataIndex: 'stayFrom' },
        { title: 'Stay to', dataIndex: 'stayTo' },
        { title: 'Amount', render: (_, row) => `${String(row.amount)} ${currency}` },
        { title: 'Overlap', render: (_, row) => row.overlap ? 'Needs resolution' : 'Clear' },
      ]} />
      <Form form={form} layout="vertical" style={{ marginTop: 16 }} onFinish={(values) => {
        const result = saveRateSchedule(actor, {
          ratePlanId: plan.id,
          roomTypeId: String(values.roomTypeId ?? ''),
          stayFrom: String(values.stayFrom ?? ''),
          stayTo: String(values.stayTo ?? ''),
          amount: Number(values.amount),
        })
        if (!result.ok) {
          form.setFields(Object.entries(result.error.fields ?? { amount: result.error.message }).map(([name, error]) => ({ name, errors: [error] })))
          message.error(result.error.message)
          return
        }
        message.success(result.data.overlap ? 'Pricing saved and flagged as overlapping' : 'Pricing saved')
      }}>
        <Form.Item name="roomTypeId" label="Room type" rules={[{ required: true }]}><Select options={eligible.map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
        <Form.Item name="stayFrom" label="Stay from" rules={[{ required: true }]}><Input aria-label="Stay from" /></Form.Item>
        <Form.Item name="stayTo" label="Stay to" rules={[{ required: true }]}><Input aria-label="Stay to" /></Form.Item>
        <Form.Item name="amount" label="Nightly amount" rules={[{ required: true }]}><InputNumber aria-label="Nightly amount" min={0} style={{ width: '100%' }} /></Form.Item>
        <Form.Item label="Currency"><Input readOnly value={currency} aria-label="Property currency" /></Form.Item>
        <Button type="primary" htmlType="submit">Save pricing</Button>
      </Form>
      <ScheduleAmountEditor planId={plan.id} schedules={schedules} currency={currency} />
    </div>
  )
}

function ScheduleAmountEditor({ planId, schedules, currency }: { planId: string; schedules: DemoRecord[]; currency: string }) {
  const { actor } = useActor()
  const [scheduleId, setScheduleId] = useState<string>()
  const [amount, setAmount] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const current = schedules.find((row) => row.id === scheduleId)
  if (!schedules.length) return null
  return (
    <Card title="Edit source schedule" style={{ marginTop: 16 }}>
      <Space wrap>
        <Select aria-label="Source schedule" style={{ width: 360 }} value={scheduleId} onChange={setScheduleId} options={schedules.map((row) => ({ value: row.id, label: `${String(row.ref)} · ${String(row.stayFrom)} to ${String(row.stayTo)} · ${String(row.amount)} ${currency}` }))} />
        <InputNumber aria-label="Schedule amount" min={0} value={amount} onChange={(value) => setAmount(value == null ? null : Number(value))} />
        <Button disabled={!current || amount == null} onClick={() => {
          if (!current || amount == null) return
          const result = saveRateSchedule(actor, {
            id: current.id,
            ratePlanId: planId,
            roomTypeId: String(current.roomTypeId),
            stayFrom: String(current.stayFrom),
            stayTo: String(current.stayTo),
            amount,
            expectedVersion: current.version,
          })
          if (!result.ok) {
            setError(result.error.message)
            message.error(result.error.message)
            return
          }
          setError(null)
          message.success('Schedule amount updated. Other room types and plans were not changed.')
        }}>Save schedule amount</Button>
      </Space>
      {error ? <Alert style={{ marginTop: 12 }} type="error" title={error} description="The previous amount remains. Correct the value and save again." /> : null}
    </Card>
  )
}

function PackagePanel({ plan, packages, currency }: { plan: DemoRecord; packages: DemoRecord[]; currency: string }) {
  const { actor } = useActor()
  const [form] = Form.useForm()
  return (
    <div>
      <Table rowKey="id" dataSource={packages} pagination={false} locale={{ emptyText: 'No package is attached to this plan.' }} columns={[
        { title: 'Code', dataIndex: 'ref' },
        { title: 'Name', dataIndex: 'title' },
        { title: 'Inclusion', dataIndex: 'inclusion' },
        { title: 'Supplement', render: (_, row) => `${String(row.supplement)} ${currency}` },
        { title: 'Basis', dataIndex: 'chargeBasis' },
      ]} />
      <Form form={form} layout="vertical" style={{ marginTop: 16 }} onFinish={(values) => {
        const result = attachPackage(actor, {
          ratePlanId: plan.id,
          code: String(values.code ?? ''),
          name: String(values.name ?? ''),
          inclusion: String(values.inclusion ?? ''),
          supplement: Number(values.supplement),
          chargeBasis: String(values.chargeBasis ?? ''),
        })
        if (!result.ok) {
          message.error(result.error.message)
          return
        }
        message.success('Package attached to this plan only')
      }}>
        <Form.Item name="code" label="Package code" rules={[{ required: true }]}><Input aria-label="Package code" /></Form.Item>
        <Form.Item name="name" label="Package name" rules={[{ required: true }]}><Input aria-label="Package name" /></Form.Item>
        <Form.Item name="inclusion" label="Inclusion" rules={[{ required: true }]}><Input aria-label="Package inclusion" /></Form.Item>
        <Form.Item name="supplement" label="Supplement" rules={[{ required: true }]}><InputNumber aria-label="Package supplement" min={0} style={{ width: '100%' }} /></Form.Item>
        <Form.Item name="chargeBasis" label="Charge basis" initialValue="Per adult per night" rules={[{ required: true }]}>
          <Select options={['Per stay', 'Per night', 'Per adult per night'].map((value) => ({ value, label: `${value} (proposed)` }))} />
        </Form.Item>
        <Button type="primary" htmlType="submit">Attach package</Button>
      </Form>
    </div>
  )
}

type SellLimitDraft = { roomTypeId?: string; date: string; limit?: number; reason?: string; error?: string }

function readSellLimitDraft(): SellLimitDraft | null {
  try {
    const raw = sessionStorage.getItem('workzenx.sellLimit.draft')
    return raw ? JSON.parse(raw) as SellLimitDraft : null
  } catch {
    return null
  }
}

function writeSellLimitDraft(draft: SellLimitDraft | null) {
  if (!draft) sessionStorage.removeItem('workzenx.sellLimit.draft')
  else sessionStorage.setItem('workzenx.sellLimit.draft', JSON.stringify(draft))
}

export function AvailabilityPage() {
  const { actor, context, roomTypes } = useCommercial()
  const [params] = useSearchParams()
  const paramKey = params.toString()
  const draft = readSellLimitDraft()
  const [seenParams, setSeenParams] = useState(paramKey)
  const [date, setDate] = useState(params.get('date') || draft?.date || '')
  const [roomTypeId, setRoomTypeId] = useState<string | undefined>(params.get('type') || draft?.roomTypeId)
  const [limitForm] = Form.useForm()
  const [limitError, setLimitError] = useState<string | null>(draft?.error ?? null)
  const [editingRestriction, setEditingRestriction] = useState<DemoRecord | null>(null)
  if (seenParams !== paramKey) {
    setSeenParams(paramKey)
    setDate(params.get('date') || draft?.date || '')
    setRoomTypeId(params.get('type') || draft?.roomTypeId)
  }
  const preview = roomTypeId && date ? availabilityPreview(actor, roomTypeId, date) : null
  const limits = listCommercial(actor, 'sellLimits')
  const restrictions = listCommercial(actor, 'stayRestrictions')
  const openLimitException = listCommercial(actor, 'configurationExceptions').find((row) => row.status === 'OPEN' && row.recordKind === 'sellLimit' && (!roomTypeId || row.roomTypeId === roomTypeId) && (!date || row.date === date))
  const rejectedLimit = draft?.error ? draft.limit : openLimitException ? Number(openLimitException.attemptedValue) : undefined
  return (
    <div>
      <Typography.Title level={3}>Availability</Typography.Title>
      <Typography.Paragraph>Hotel → Availability. Physical rooms are not clean or assignable rooms. Available inventory stays Unknown until a sell limit is saved.</Typography.Paragraph>
      {!moduleOn(actor, context.businessId, 'MOD-003') ? <Alert type="warning" showIcon title="MOD-003 is not active" description="Sell limits and restrictions stay blocked until reservations are active." style={{ marginBottom: 12 }} /> : null}
      {limits.length === 0 && restrictions.length === 0 ? <Alert type="info" title="No restriction or sell limit is set. Physical rooms still do not prove the stay can be sold." /> : null}
      <Space wrap style={{ margin: '12px 0' }}>
        <Input aria-label="Availability date" placeholder="YYYY-MM-DD" value={date} onChange={(event) => setDate(event.target.value)} />
        <Select aria-label="Availability room type" allowClear placeholder="Room type" style={{ width: 180 }} value={roomTypeId} onChange={setRoomTypeId} options={roomTypes.map((row) => ({ value: row.id, label: String(row.ref) }))} />
      </Space>
      {preview ? <Card title={`${preview.roomType} · ${preview.date}`}>
        <p>Physical count {preview.physical}</p>
        <p>Sell limit {preview.sellLimit == null ? 'Not set' : preview.sellLimit}</p>
        <p>Available inventory {preview.available == null ? 'Unknown' : preview.available}</p>
        <p>Restrictions {preview.restrictions.map((row) => `${String(row.kind)}${row.value ? ` ${String(row.value)}` : ''}`).join(', ') || 'None'}</p>
        <Typography.Paragraph>{preview.explanation}</Typography.Paragraph>
      </Card> : <Typography.Paragraph>Choose a date and room type to review availability.</Typography.Paragraph>}
      <Card title="Set sell limit" style={{ marginTop: 16 }}>
        <Form key={`${paramKey}:${rejectedLimit ?? ''}:${limitError ?? ''}`} form={limitForm} layout="vertical" initialValues={{ date: params.get('date') || draft?.date || date, roomTypeId: params.get('type') || draft?.roomTypeId || roomTypeId, limit: rejectedLimit, reason: draft?.reason }} onFinish={(values) => {
          const result = saveSellLimit(actor, { roomTypeId: String(values.roomTypeId ?? ''), date: String(values.date ?? ''), limit: Number(values.limit), reason: values.reason })
          if (!result.ok) {
            const error = result.error.fields?.limit ?? result.error.message
            writeSellLimitDraft({ roomTypeId: String(values.roomTypeId ?? ''), date: String(values.date ?? ''), limit: Number(values.limit), reason: String(values.reason ?? ''), error })
            setLimitError(error)
            limitForm.setFields([{ name: 'limit', errors: [error] }, ...(result.error.fields?.reason ? [{ name: 'reason', errors: [result.error.fields.reason] }] : [])])
            return
          }
          writeSellLimitDraft({ roomTypeId: String(values.roomTypeId ?? ''), date: String(values.date ?? ''), limit: Number(values.limit), reason: String(values.reason ?? '') })
          setDate(String(values.date ?? ''))
          setRoomTypeId(String(values.roomTypeId ?? ''))
          setLimitError(null)
          message.success('Sell limit saved')
        }}>
          <Form.Item name="roomTypeId" label="Room type" rules={[{ required: true }]}><Select options={roomTypes.filter((row) => row.status === 'ACTIVE').map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
          <Form.Item name="date" label="Date" rules={[{ required: true }]}><Input aria-label="Sell limit date" /></Form.Item>
          <Form.Item name="limit" label="Sell limit" rules={[{ required: true }]} validateStatus={limitError || openLimitException ? 'error' : undefined} help={limitError || (openLimitException ? `Rejected value ${String(openLimitException.attemptedValue)} stays here for correction. The saved limit remains ${preview?.sellLimit ?? 'unchanged'}.` : undefined)}><InputNumber aria-label="Sell limit" style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="reason" label="Reason"><Input aria-label="Sell limit reason" /></Form.Item>
          <Button type="primary" htmlType="submit">Save sell limit</Button>
        </Form>
      </Card>
      <Card title="Restriction" style={{ marginTop: 16 }}>
        <RestrictionForm editing={editingRestriction} onSaved={() => setEditingRestriction(null)} />
      </Card>
      <Table style={{ marginTop: 16 }} rowKey="id" dataSource={restrictions} pagination={false} columns={[
        { title: 'Restriction', dataIndex: 'kind' },
        { title: 'Date', dataIndex: 'date' },
        { title: 'Value', dataIndex: 'value' },
        { title: 'State', dataIndex: 'status' },
        { title: 'History', render: (_, row) => historyOf(row).map((item) => item.action).join(', ') || 'None' },
        { title: 'Actions', render: (_, row) => row.status === 'ACTIVE' ? <Space>
          <Button onClick={() => setEditingRestriction(row)}>Edit restriction</Button>
          <Button onClick={() => {
          Modal.confirm({ title: 'Clear this restriction?', content: 'The date becomes unrestricted. History remains.', onOk: () => {
            const result = clearRestriction(actor, row.id)
            if (!result.ok) message.error(result.error.message)
            else message.success('Restriction cleared')
          } })
        }}>Clear restriction</Button>
        </Space> : null },
      ]} />
      <p style={{ marginTop: 12 }}><Link to="/hotel/exceptions">Configuration exceptions · {openExceptionCount(actor)} open</Link></p>
    </div>
  )
}

function RestrictionForm({ editing, onSaved }: { editing: DemoRecord | null; onSaved: () => void }) {
  const { actor, roomTypes } = useCommercial()
  const [form] = Form.useForm()
  const plans = listCommercial(actor, 'ratePlans').filter((row) => row.status === 'ACTIVE')
  return (
    <Form key={editing?.id ?? 'new'} form={form} layout="vertical" initialValues={editing ? { ratePlanId: editing.ratePlanId, roomTypeId: editing.roomTypeId, date: editing.date, kind: editing.kind, value: editing.value } : undefined} onFinish={(values) => {
      const result = saveRestriction(actor, { id: editing?.id, ratePlanId: String(values.ratePlanId ?? ''), roomTypeId: String(values.roomTypeId ?? ''), date: String(values.date ?? ''), kind: String(values.kind ?? ''), value: values.value == null ? null : Number(values.value) })
      if (!result.ok) {
        form.setFields(Object.entries(result.error.fields ?? { kind: result.error.message }).map(([name, error]) => ({ name, errors: [error] })))
        message.error(result.error.message)
        return
      }
      message.success(editing ? 'Restriction updated. History remains.' : 'Restriction saved')
      onSaved()
    }}>
      <Form.Item name="ratePlanId" label="Rate plan" rules={[{ required: true }]}><Select aria-label="Restriction rate plan" options={plans.map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
      <Form.Item name="roomTypeId" label="Room type" rules={[{ required: true }]}><Select aria-label="Restriction room type" options={roomTypes.filter((row) => row.status === 'ACTIVE').map((row) => ({ value: row.id, label: String(row.ref) }))} /></Form.Item>
      <Form.Item name="date" label="Date" rules={[{ required: true }]}><Input aria-label="Restriction date" /></Form.Item>
      <Form.Item name="kind" label="Restriction" rules={[{ required: true }]}><Select aria-label="Restriction kind" options={['Minimum stay', 'Maximum stay', 'Closed to arrival', 'Closed to departure', 'Stop sell'].map((value) => ({ value, label: value }))} /></Form.Item>
      <Form.Item name="value" label="Nights"><InputNumber aria-label="Restriction nights" min={1} style={{ width: '100%' }} /></Form.Item>
      <Button type="primary" htmlType="submit">Save restriction</Button>
    </Form>
  )
}

export function ExceptionsPage() {
  const { actor } = useCommercial()
  const navigate = useNavigate()
  const [state, setState] = useState<string>()
  const rows = listCommercial(actor, 'configurationExceptions').filter((row) => !state || row.status === state)
  return (
    <div>
      <Typography.Title level={3}>Configuration exceptions</Typography.Title>
      <Select aria-label="Exception state" allowClear placeholder="State" style={{ width: 160, marginBottom: 12 }} value={state} onChange={setState} options={['OPEN', 'RESOLVED'].map((value) => ({ value, label: value }))} />
      <Table rowKey="id" dataSource={rows} locale={{ emptyText: 'No configuration exception is open.' }} columns={[
        { title: 'Exception', dataIndex: 'ref' },
        { title: 'Record', dataIndex: 'recordKind' },
        { title: 'Attempted value', dataIndex: 'attemptedValue' },
        { title: 'State', dataIndex: 'status' },
        { title: 'Opened at', dataIndex: 'createdAt' },
        { title: 'Actions', render: (_, row) => <Space>
          <Button onClick={() => navigate(`/hotel/availability?date=${String(row.date)}&type=${String(row.roomTypeId)}`)}>Open related setting</Button>
          <Button disabled={row.status !== 'OPEN'} onClick={() => {
            Modal.confirm({ title: 'Resolve this exception?', content: 'Resolve only after the related sell limit is valid.', onOk: () => {
              const result = resolveException(actor, row.id)
              if (!result.ok) message.error(result.error.message)
              else message.success('Exception resolved')
            } })
          }}>Resolve</Button>
        </Space> },
      ]} />
    </div>
  )
}

function PolicyShell({ title, saved, dirty, children, history }: { title: string; saved: boolean; dirty: string[]; children: React.ReactNode; history: Array<{ at: string; action: string; detail: string }> }) {
  return (
    <div>
      <Typography.Title level={3}>{title}</Typography.Title>
      <Typography.Paragraph>{saved ? 'A saved policy is on file.' : 'No policy is saved yet.'} Unsaved changes: {dirty.length ? dirty.join(', ') : 'None'}.</Typography.Paragraph>
      {children}
      <Card title="Audit history" style={{ marginTop: 16 }}>{history.length ? history.map((row) => <p key={`${row.at}-${row.action}`}>{row.action}: {row.detail}</p>) : 'No saved change yet.'}</Card>
    </div>
  )
}

export function ReservationPolicyPage() {
  const { actor, revision } = useCommercial()
  const saved = listCommercial(actor, 'reservationPolicies')[0]
  const initial = useMemo(() => ({
    reinstatementAllowed: Boolean(saved?.reinstatementAllowed),
    cutoffHours: saved?.cutoffHours == null ? undefined : Number(saved.cutoffHours),
    changeableFields: Array.isArray(saved?.changeableFields) ? saved.changeableFields.map(String) : [],
    guaranteeRequired: Boolean(saved?.guaranteeRequired),
    noShowCharge: Boolean(saved?.noShowCharge),
  }), [saved])
  return <ReservationPolicyForm key={`${saved?.id ?? 'new'}-${saved?.version ?? 0}-${revision}`} saved={saved} initial={initial} />
}

function ReservationPolicyForm({ saved, initial }: { saved?: DemoRecord; initial: { reinstatementAllowed: boolean; cutoffHours?: number; changeableFields: string[]; guaranteeRequired: boolean; noShowCharge: boolean } }) {
  const { actor } = useActor()
  const [draft, setDraft] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const dirty = (Object.keys(initial) as Array<keyof typeof initial>).filter((key) => JSON.stringify(initial[key] ?? null) !== JSON.stringify(draft[key] ?? null))
  return (
    <PolicyShell title="Reservation policies" saved={Boolean(saved)} dirty={dirty} history={saved ? historyOf(saved) : []}>
      <Form layout="vertical">
        <Form.Item label="Allow reinstatement"><Switch aria-label="Allow reinstatement" checked={draft.reinstatementAllowed} onChange={(value) => setDraft({ ...draft, reinstatementAllowed: value })} /></Form.Item>
        {draft.reinstatementAllowed ? <Form.Item label="Reinstatement cutoff hours" validateStatus={error ? 'error' : undefined} help={error}><InputNumber aria-label="Reinstatement cutoff hours" value={draft.cutoffHours} onChange={(value) => setDraft({ ...draft, cutoffHours: value == null ? undefined : Number(value) })} /></Form.Item> : null}
        <Form.Item label="Fields changeable after confirmation"><Select aria-label="Changeable fields" mode="multiple" value={draft.changeableFields} onChange={(value) => setDraft({ ...draft, changeableFields: value })} options={['Dates', 'Room type', 'Guest name'].map((value) => ({ value, label: value }))} /></Form.Item>
        <Form.Item label="Guarantee required"><Switch aria-label="Guarantee required" checked={draft.guaranteeRequired} onChange={(value) => setDraft({ ...draft, guaranteeRequired: value })} /></Form.Item>
        <Form.Item label="Post no-show charge"><Switch aria-label="Post no-show charge" checked={draft.noShowCharge} onChange={(value) => setDraft({ ...draft, noShowCharge: value })} /></Form.Item>
        <Space>
          <Button type="primary" disabled={dirty.length === 0} onClick={() => {
            Modal.confirm({
              title: 'Save reservation policy?',
              content: dirty.map((key) => `${key}: ${String(initial[key] ?? '')} → ${String(draft[key] ?? '')}`).join(' · '),
              onOk: () => {
                const result = saveReservationPolicy(actor, { reinstatementAllowed: draft.reinstatementAllowed, cutoffHours: draft.cutoffHours ?? null, changeableFields: draft.changeableFields, guaranteeRequired: draft.guaranteeRequired, noShowCharge: draft.noShowCharge, expectedVersion: saved?.version })
                if (!result.ok) {
                  setError(result.error.message)
                  message.error(result.error.message)
                  return
                }
                setError(null)
                message.success('Reservation policy saved')
              },
            })
          }}>Save</Button>
          <Button onClick={() => setDraft(initial)}>Cancel</Button>
        </Space>
      </Form>
      <Typography.Paragraph type="secondary">No payment is processed. Guarantee and no-show switches store policy only.</Typography.Paragraph>
    </PolicyShell>
  )
}

export function GroupPolicyPage() {
  const { actor, roomTypes, revision } = useCommercial()
  const saved = listCommercial(actor, 'groupPolicies')[0]
  const initial = {
    respectSellLimit: saved ? Boolean(saved.respectSellLimit) : true,
    overbookingAllowed: Boolean(saved?.overbookingAllowed),
    extraRooms: saved?.extraRooms == null ? undefined : Number(saved.extraRooms),
    note: String(saved?.note ?? ''),
  }
  return <GroupPolicyForm key={`${saved?.id ?? 'new'}-${saved?.version ?? 0}-${revision}`} saved={saved} initial={initial} roomTypes={roomTypes} />
}

function GroupPolicyForm({ saved, initial, roomTypes }: { saved?: DemoRecord; initial: { respectSellLimit: boolean; overbookingAllowed: boolean; extraRooms?: number; note: string }; roomTypes: DemoRecord[] }) {
  const { actor } = useActor()
  const [draft, setDraft] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const [previewType, setPreviewType] = useState<string>()
  const [previewDate, setPreviewDate] = useState('')
  const dirty = saved
    ? (Object.keys(initial) as Array<keyof typeof initial>).filter((key) => String(initial[key] ?? '') !== String(draft[key] ?? ''))
    : ['unsaved policy']
  const preview = previewType && previewDate ? previewGroupRequest(actor, previewType, previewDate, 7) : null
  return (
    <PolicyShell title="Group inventory policy" saved={Boolean(saved)} dirty={dirty} history={saved ? historyOf(saved) : []}>
      <Form layout="vertical">
        <Form.Item label="Group block must stay within sell limit"><Switch aria-label="Respect sell limit" checked={draft.respectSellLimit} onChange={(value) => setDraft({ ...draft, respectSellLimit: value })} /></Form.Item>
        <Form.Item label="Allow group overbooking"><Switch aria-label="Allow group overbooking" checked={draft.overbookingAllowed} onChange={(value) => setDraft({ ...draft, overbookingAllowed: value })} /></Form.Item>
        {draft.overbookingAllowed ? <Form.Item label="Extra rooms allowed" validateStatus={error ? 'error' : undefined} help={error}><InputNumber aria-label="Extra rooms allowed" value={draft.extraRooms} onChange={(value) => setDraft({ ...draft, extraRooms: value == null ? undefined : Number(value) })} /></Form.Item> : null}
        <Form.Item label="Policy note"><Input aria-label="Group policy note" value={draft.note} onChange={(event) => setDraft({ ...draft, note: event.target.value })} /></Form.Item>
        <Space>
          <Button type="primary" disabled={dirty.length === 0} onClick={() => {
            const result = saveGroupPolicy(actor, { respectSellLimit: draft.respectSellLimit, overbookingAllowed: draft.overbookingAllowed, extraRooms: draft.extraRooms ?? null, note: draft.note, expectedVersion: saved?.version })
            if (!result.ok) {
              setError(result.error.message)
              message.error(result.error.message)
              return
            }
            setError(null)
            message.success('Group inventory policy saved. No block was created.')
          }}>Save</Button>
          <Button onClick={() => setDraft(initial)}>Cancel</Button>
        </Space>
      </Form>
      <Card title="Seven-room preview" style={{ marginTop: 16 }}>
        <Space wrap>
          <Select aria-label="Preview room type" style={{ width: 160 }} value={previewType} onChange={setPreviewType} options={roomTypes.map((row) => ({ value: row.id, label: String(row.ref) }))} />
          <Input aria-label="Preview date" placeholder="YYYY-MM-DD" value={previewDate} onChange={(event) => setPreviewDate(event.target.value)} />
        </Space>
        <Typography.Paragraph>{preview?.explanation ?? 'Choose a room type and date to preview seven rooms.'}</Typography.Paragraph>
      </Card>
    </PolicyShell>
  )
}

export function PropertyPolicyPage() {
  const { actor, revision } = useCommercial()
  const saved = listCommercial(actor, 'propertyPolicies')[0]
  const initial = {
    inspectionRequired: saved ? Boolean(saved.inspectionRequired) : true,
    notReadyArrival: String(saved?.notReadyArrival ?? 'Queue arrival'),
    outOfServiceSellable: Boolean(saved?.outOfServiceSellable),
    outOfOrderSellable: Boolean(saved?.outOfOrderSellable),
    earlyCheckInAllowed: Boolean(saved?.earlyCheckInAllowed),
    earlyCheckInHour: String(saved?.earlyCheckInHour ?? ''),
    checkInTime: String(saved?.checkInTime ?? ''),
    checkOutTime: String(saved?.checkOutTime ?? ''),
    unsettledFolioBlocksCheckout: saved ? Boolean(saved.unsettledFolioBlocksCheckout) : true,
  }
  return <PropertyPolicyForm key={`${saved?.id ?? 'new'}-${saved?.version ?? 0}-${revision}`} saved={saved} initial={initial} />
}

function PropertyPolicyForm({ saved, initial }: { saved?: DemoRecord; initial: { inspectionRequired: boolean; notReadyArrival: string; outOfServiceSellable: boolean; outOfOrderSellable: boolean; earlyCheckInAllowed: boolean; earlyCheckInHour: string; checkInTime: string; checkOutTime: string; unsettledFolioBlocksCheckout: boolean } }) {
  const { actor } = useActor()
  const [draft, setDraft] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const dirty = (Object.keys(initial) as Array<keyof typeof initial>).filter((key) => String(initial[key]) !== String(draft[key]))
  const timeValue = (value: string) => value ? dayjs(value, 'HH:mm') : null
  return (
    <PolicyShell title="Property policies" saved={Boolean(saved)} dirty={dirty} history={saved ? historyOf(saved) : []}>
      <Alert type="info" title="HRS-DEC-001 remains Open" description="Not-ready arrival handling is a proposed choice between Queue arrival and Block check-in." style={{ marginBottom: 12 }} />
      {error ? <Alert type="error" title={error} description="The entered policy remains on the form." style={{ marginBottom: 12 }} /> : null}
      <Form layout="vertical">
        <Form.Item label="Inspection required"><Switch aria-label="Inspection required" checked={draft.inspectionRequired} onChange={(value) => setDraft({ ...draft, inspectionRequired: value })} /></Form.Item>
        <Form.Item label="Not-ready arrival handling"><Select aria-label="Not-ready arrival handling" value={draft.notReadyArrival} onChange={(value) => setDraft({ ...draft, notReadyArrival: value })} options={['Queue arrival', 'Block check-in'].map((value) => ({ value, label: value }))} /></Form.Item>
        <Form.Item label="Out of service remains sellable"><Switch aria-label="Out of service remains sellable" checked={draft.outOfServiceSellable} onChange={(value) => setDraft({ ...draft, outOfServiceSellable: value })} /></Form.Item>
        <Form.Item label="Out of order remains sellable"><Switch aria-label="Out of order remains sellable" checked={draft.outOfOrderSellable} onChange={(value) => setDraft({ ...draft, outOfOrderSellable: value })} /></Form.Item>
        <Form.Item label="Early check-in allowed"><Switch aria-label="Early check-in allowed" checked={draft.earlyCheckInAllowed} onChange={(value) => setDraft({ ...draft, earlyCheckInAllowed: value })} /></Form.Item>
        {draft.earlyCheckInAllowed ? <Form.Item label="Early check-in hour"><TimePicker aria-label="Early check-in hour" format="HH:mm" value={timeValue(draft.earlyCheckInHour)} onChange={(value) => setDraft({ ...draft, earlyCheckInHour: value ? value.format('HH:mm') : '' })} /></Form.Item> : null}
        <Form.Item label="Standard check-in time"><TimePicker aria-label="Standard check-in time" format="HH:mm" value={timeValue(draft.checkInTime)} onChange={(value) => setDraft({ ...draft, checkInTime: value ? value.format('HH:mm') : '' })} /></Form.Item>
        <Form.Item label="Standard checkout time"><TimePicker aria-label="Standard checkout time" format="HH:mm" value={timeValue(draft.checkOutTime)} onChange={(value) => setDraft({ ...draft, checkOutTime: value ? value.format('HH:mm') : '' })} /></Form.Item>
        <Form.Item label="Unsettled folio blocks checkout"><Switch aria-label="Unsettled folio blocks checkout" checked={draft.unsettledFolioBlocksCheckout} onChange={(value) => setDraft({ ...draft, unsettledFolioBlocksCheckout: value })} /></Form.Item>
        <Space>
          <Button type="primary" disabled={dirty.length === 0} onClick={() => {
            Modal.confirm({
              title: 'Save property policy?',
              content: dirty.map((key) => `${key}: ${String(initial[key])} → ${String(draft[key])}`).join(' · '),
              onOk: () => {
                const result = savePropertyPolicy(actor, { ...draft, expectedVersion: saved?.version })
                if (!result.ok) {
                  setError(result.error.message)
                  message.error(result.error.message)
                  return
                }
                setError(null)
                message.success('Property policy saved. No room or charge changed.')
              },
            })
          }}>Save</Button>
          <Button onClick={() => setDraft(initial)}>Cancel</Button>
        </Space>
      </Form>
      <Typography.Paragraph>Next configuration is Housekeeping configuration. That screen is outside this batch.</Typography.Paragraph>
    </PolicyShell>
  )
}
