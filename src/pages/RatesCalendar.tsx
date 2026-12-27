import { Alert, Button, Card, Drawer, Input, InputNumber, Modal, Select, Space, Typography } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { useUi } from '../context/uiState'
import { applyScopedRate, calendarCell, listCommercial, openExceptionCount, priceFor, resolveException, saveSellLimit } from '../store/commercial'
import { resolveWorkContext } from '../store/context'
import { loadDb } from '../store/db'
import { previewGroupRequest } from '../store/commercial'
import type { DemoRecord } from '../types/domain'
import { message } from '../ui/message'

const DEMO_STAY_DATE = '2027-01-15'

function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

function weekday(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })
}

export function RatesCalendarPage() {
  const { actor, revision } = useActor()
  void revision
  const { mobilePreview } = useUi()
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const property = db.collections.properties.find((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const roomTypes = db.collections.roomTypes.filter((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const plans = listCommercial(actor, 'ratePlans')
  const activePlans = plans.filter((row) => row.status === 'ACTIVE')
  const businessDate = String(property?.businessDate ?? '')
  const [params, setParams] = useSearchParams()
  const start = params.get('date') || businessDate
  const roomTypeId = params.get('type') || undefined
  const planId = params.get('plan') || undefined
  const listView = params.get('list') === '1'
  const cellType = params.get('cellType')
  const cellDate = params.get('cellDate')
  const selected = useMemo(() => cellType && cellDate ? { roomTypeId: cellType, date: cellDate } : null, [cellType, cellDate])
  const editorOpen = params.get('edit') === '1'
  const exceptionsOpen = params.get('exceptions') === '1'
  const updateParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (!value) next.delete(key)
      else next.set(key, value)
    })
    setParams(next)
  }
  const setStart = (value: string) => updateParams({ date: value })
  const setRoomTypeId = (value?: string) => updateParams({ type: value ?? null })
  const setPlanId = (value?: string) => updateParams({ plan: value ?? null })
  const setListView = (value: boolean | ((current: boolean) => boolean)) => updateParams({ list: (typeof value === 'function' ? value(listView) : value) ? '1' : null })
  const setSelected = (value: { roomTypeId: string; date: string } | null) => updateParams({ cellType: value?.roomTypeId ?? null, cellDate: value?.date ?? null })
  const setEditorOpen = (value: boolean) => updateParams({ edit: value ? '1' : null })
  const setExceptionsOpen = (value: boolean) => updateParams({ exceptions: value ? '1' : null })
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const update = () => setNarrow(window.innerWidth < 768)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const phone = mobilePreview || narrow
  const visibleTypes = roomTypes.filter((row) => !roomTypeId || row.id === roomTypeId)
  const days = useMemo(() => Array.from({ length: 7 }, (_, index) => addDays(start || businessDate, index)), [start, businessDate])
  const plan = activePlans.find((row) => row.id === planId)
  const cellFor = (typeId: string, date: string) => planId ? calendarCell(actor, planId, typeId, date) : null
  const selectedCell = selected && planId ? calendarCell(actor, planId, selected.roomTypeId, selected.date) : null
  const selectedType = roomTypes.find((row) => row.id === selected?.roomTypeId)
  const openExceptions = listCommercial(actor, 'configurationExceptions').filter((row) => row.status === 'OPEN')

  const move = (delta: number) => setStart(addDays(start || businessDate, delta))
  const visibleTypeIds = visibleTypes.map((row) => row.id).join(',')
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!cellType || !cellDate) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, .ant-select, .ant-picker')) return
      const next = new URLSearchParams(params)
      if (event.key === 'ArrowRight') next.set('cellDate', addDays(cellDate, 1))
      if (event.key === 'ArrowLeft') next.set('cellDate', addDays(cellDate, -1))
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const ids = visibleTypeIds.split(',').filter(Boolean)
        const index = ids.indexOf(cellType)
        const neighbor = event.key === 'ArrowDown' ? ids[index + 1] : ids[index - 1]
        if (neighbor) next.set('cellType', neighbor)
      }
      if (next.toString() !== params.toString()) setParams(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cellType, cellDate, params, setParams, visibleTypeIds])

  return (
    <div>
      <Typography.Title level={3}>Rates and availability</Typography.Title>
      <Typography.Paragraph>
        Property {String(property?.ref ?? 'None')} · Timezone {String(property?.timezone ?? 'Unknown')} · Business date {businessDate || 'Missing'} · Currency {String(property?.currency ?? 'Unknown')}.
        A displayed price does not prove the stay can be sold.
      </Typography.Paragraph>
      {!property ? <Alert type="info" title="An active property is required before rates can be reviewed." /> : null}
      <Space wrap style={{ marginBottom: 12 }}>
        <Button onClick={() => move(-7)}>Previous week</Button>
        <Button onClick={() => move(7)}>Next week</Button>
        <Input aria-label="Choose date" placeholder="YYYY-MM-DD" value={start} onChange={(event) => setStart(event.target.value)} style={{ width: 150 }} />
        <Button onClick={() => setStart(DEMO_STAY_DATE)}>Demo stay date {DEMO_STAY_DATE}</Button>
        <Select aria-label="Calendar room type" allowClear placeholder="Room type" style={{ width: 160 }} value={roomTypeId} onChange={setRoomTypeId} options={roomTypes.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <Select aria-label="Calendar rate plan" placeholder="Rate plan" style={{ width: 200 }} value={planId} onChange={setPlanId} options={activePlans.map((row) => ({ value: row.id, label: `${String(row.ref)} · ${String(row.title)}` }))} />
        <Button onClick={() => setListView((value) => !value)}>{listView ? 'Show calendar' : 'Show list'}</Button>
        <Button onClick={() => setExceptionsOpen(true)}>Pending exceptions · {openExceptionCount(actor)}</Button>
        {actorHas(actor, 'rates.configure') ? <Button onClick={() => setEditorOpen(true)}>Edit date or range</Button> : null}
      </Space>
      {plans.some((row) => row.status !== 'ACTIVE') ? <Typography.Paragraph type="secondary">Draft and inactive plans are kept off this selector. Deactivation stops future selection and leaves history on the rate plan.</Typography.Paragraph> : null}
      {!planId ? <Alert type="info" title="Select an active rate plan" description="Prices are read from the saved schedule for that plan. No plan is assumed." /> : null}
      {phone || listView ? (
        <Agenda
          date={selected?.date || start || businessDate}
          types={visibleTypes}
          planId={planId}
          cellFor={cellFor}
          onSelect={setSelected}
        />
      ) : (
        <div style={{ overflowX: 'auto' }} tabIndex={0} aria-label="Rates calendar">
          <table style={{ borderCollapse: 'collapse', minWidth: 860 }}>
            <thead>
              <tr>
                <th style={{ position: 'sticky', left: 0, background: 'var(--ant-color-bg-container, #fff)', textAlign: 'left', padding: 8 }}>Room type</th>
                {days.map((date) => <th key={date} style={{ padding: 8, minWidth: 110 }}>{weekday(date)}<br />{date}<br />{String(property?.currency ?? '')}</th>)}
              </tr>
            </thead>
            <tbody>
              {visibleTypes.map((type) => (
                <tr key={type.id}>
                  <th style={{ position: 'sticky', left: 0, background: 'var(--ant-color-bg-container, #fff)', textAlign: 'left', padding: 8 }}>{String(type.ref)}</th>
                  {days.map((date) => {
                    const cell = cellFor(type.id, date)
                    return (
                      <td key={date} style={{ border: '1px solid #d9d9d9', padding: 0 }}>
                        <button
                          type="button"
                          aria-label={`${String(type.ref)} ${date}`}
                          onClick={() => setSelected({ roomTypeId: type.id, date })}
                          style={{ width: '100%', minHeight: 72, border: 0, background: selected?.roomTypeId === type.id && selected.date === date ? '#e6f4ff' : 'transparent', textAlign: 'left', padding: 8 }}
                        >
                          {cell ? <CellText cell={cell} currency={String(property?.currency ?? '')} /> : 'Select a plan'}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && plan && selectedCell ? (
        <DecisionCard
          planRef={String(plan.ref)}
          roomType={String(selectedType?.ref ?? '')}
          date={selected.date}
          cell={selectedCell}
          group={previewGroupRequest(actor, selected.roomTypeId, selected.date, 7)}
        />
      ) : null}
      <Drawer title="Day detail" open={Boolean(selected && planId)} onClose={() => setSelected(null)} size={420}>
        {selected && selectedCell ? (
          <div>
            <p>Property {String(property?.ref ?? '')}</p>
            <p>Plan {String(plan?.ref ?? '')}</p>
            <p>Room type {String(selectedType?.ref ?? '')}</p>
            <p>Date {selected.date}</p>
            <p>Price {selectedCell.priceState}{selectedCell.amount == null ? '' : ` · ${selectedCell.amount} ${selectedCell.currency}`}</p>
            <p>Source schedule {selectedCell.schedule ? `${String(selectedCell.schedule.stayFrom)} to ${String(selectedCell.schedule.stayTo)}` : 'None'}</p>
            <p>Restrictions {selectedCell.restrictions.map((row) => `${String(row.kind)}${row.value ? ` ${String(row.value)}` : ''}`).join(', ') || 'None'}</p>
            <p>Sell limit {selectedCell.sellLimit == null ? 'Not set' : selectedCell.sellLimit}</p>
            <p>Last change {selectedCell.lastChange ?? 'None'}</p>
            <p>{selectedCell.sellable}</p>
            {selectedCell.packages.map((row) => <p key={row.id}>Package {String(row.ref)} · {String(row.inclusion)} · {String(row.supplement)} {selectedCell.currency} · {String(row.chargeBasis)}</p>)}
            {selectedCell.exception ? <Alert type="warning" title={`Open exception ${String(selectedCell.exception.ref)}`} description={`Attempted value ${String(selectedCell.exception.attemptedValue)}. The last valid limit stays on the board.`} /> : null}
            {selectedCell.schedule ? <Link to={`/hotel/rate-plans/${planId}`}>Edit source schedule</Link> : null}
          </div>
        ) : null}
      </Drawer>
      <RateEditor
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        planId={planId}
        roomTypes={visibleTypes}
        currency={String(property?.currency ?? '')}
        start={selected?.date || start}
      />
      <Drawer title="Pending configuration exceptions" open={exceptionsOpen} onClose={() => setExceptionsOpen(false)}>
        {openExceptions.length === 0 ? <Typography.Paragraph>No configuration exception is open.</Typography.Paragraph> : openExceptions.map((row) => (
          <Card key={row.id} size="small" style={{ marginBottom: 8 }}>
            <p>{String(row.ref)} · attempted {String(row.attemptedValue)} on {String(row.date)}</p>
            <Space>
              <Button onClick={() => {
                setStart(String(row.date))
                setSelected({ roomTypeId: String(row.roomTypeId), date: String(row.date) })
                setExceptionsOpen(false)
              }}>Open failing cell</Button>
              <Button onClick={() => {
                Modal.confirm({
                  title: 'Resolve this exception?',
                  content: 'Resolve only after the related sell limit is valid.',
                  onOk: () => {
                    const result = resolveException(actor, row.id)
                    if (!result.ok) message.error(result.error.message)
                    else message.success('Exception resolved')
                  },
                })
              }}>Resolve</Button>
            </Space>
          </Card>
        ))}
        <LimitCorrection exception={openExceptions[0]} />
      </Drawer>
    </div>
  )
}

function CellText({ cell, currency }: { cell: ReturnType<typeof calendarCell>; currency: string }) {
  const price = cell.priceState === 'Priced' ? `${cell.amount} ${currency}` : cell.priceState
  const minStay = cell.restrictions.find((row) => row.kind === 'Minimum stay')
  const closed = cell.restrictions.filter((row) => row.kind === 'Closed to arrival' || row.kind === 'Closed to departure' || row.kind === 'Stop sell')
  return (
    <span>
      <strong>{price}</strong>
      <br />
      {cell.markers.join(' · ')}
      {minStay ? <><br />Min stay {String(minStay.value)}</> : null}
      {closed.length ? <><br />{closed.map((row) => String(row.kind)).join(', ')}</> : null}
      {cell.packages.length ? <><br />Package {cell.packages.map((row) => String(row.ref)).join(', ')}</> : null}
      {cell.sellLimit == null ? <><br />Limit unset</> : <><br />Limit {cell.sellLimit}</>}
    </span>
  )
}

function Agenda({ date, types, planId, cellFor, onSelect }: {
  date: string
  types: Array<{ id: string; ref: string }>
  planId?: string
  cellFor: (typeId: string, date: string) => ReturnType<typeof calendarCell> | null
  onSelect: (value: { roomTypeId: string; date: string }) => void
}) {
  return (
    <div>
      <Typography.Paragraph>Day agenda for {date}. Each row is a room type and the selected plan.</Typography.Paragraph>
      {types.map((type) => {
        const cell = cellFor(type.id, date)
        return (
          <Card key={type.id} size="small" style={{ marginBottom: 8 }} onClick={() => onSelect({ roomTypeId: type.id, date })}>
            <p>{String(type.ref)} · {planId ? 'Selected plan' : 'No plan selected'}</p>
            {cell ? <CellText cell={cell} currency={cell.currency} /> : 'Select a plan'}
          </Card>
        )
      })}
    </div>
  )
}

function DecisionCard({ planRef, roomType, date, cell, group }: {
  planRef: string
  roomType: string
  date: string
  cell: ReturnType<typeof calendarCell>
  group: ReturnType<typeof previewGroupRequest>
}) {
  const minStay = cell.restrictions.find((row) => row.kind === 'Minimum stay')
  return (
    <Card title={`${roomType} · ${date} · ${planRef}`} style={{ marginTop: 16 }}>
      <p>Configured price {cell.amount == null ? cell.priceState : `${cell.amount} ${cell.currency}`}</p>
      <p>Sell limit {cell.sellLimit == null ? 'Not set' : cell.sellLimit}</p>
      <p>Minimum stay {minStay ? String(minStay.value) : 'None'}</p>
      <p>{group.explanation}</p>
      <Typography.Paragraph type="secondary">{cell.sellable}</Typography.Paragraph>
    </Card>
  )
}

function RateEditor({ open, onClose, planId, roomTypes, currency, start }: {
  open: boolean
  onClose: () => void
  planId?: string
  roomTypes: Array<{ id: string; ref: string }>
  currency: string
  start: string
}) {
  const { actor } = useActor()
  const [from, setFrom] = useState(start)
  const [to, setTo] = useState(start)
  const [typeIds, setTypeIds] = useState<string[]>([])
  const [amount, setAmount] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const editorKey = `${open ? 'open' : 'closed'}:${start}`
  const [seenEditor, setSeenEditor] = useState(editorKey)
  if (seenEditor !== editorKey) {
    setSeenEditor(editorKey)
    if (open) {
      setFrom(start)
      setTo(start)
      setError(null)
    }
  }
  const preview = planId && from && typeIds[0] ? priceFor(actor, planId, typeIds[0], from) : null
  return (
    <Drawer title="Edit date or range" open={open} onClose={onClose} destroyOnHidden>
      <Typography.Paragraph>The edit applies only to the selected plan, room types, and dates. A day inside a longer schedule is not split here.</Typography.Paragraph>
      <Space orientation="vertical" style={{ width: '100%' }}>
        <Input aria-label="Edit start" value={from} onChange={(event) => setFrom(event.target.value)} />
        <Input aria-label="Edit end" value={to} onChange={(event) => setTo(event.target.value)} />
        <Select aria-label="Edit room types" mode="multiple" style={{ width: '100%' }} value={typeIds} onChange={setTypeIds} options={roomTypes.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <Input aria-label="Edit currency" readOnly value={currency} />
        <InputNumber aria-label="Edit amount" min={0} value={amount} onChange={(value) => setAmount(value == null ? null : Number(value))} style={{ width: '100%' }} />
        <Typography.Paragraph>Affected dates: {from || 'Start'} to {to || 'End'}. Scope: {typeIds.length ? typeIds.length : 'no'} room type(s).</Typography.Paragraph>
        <Typography.Paragraph>Before: {preview?.schedule ? `${String(preview.schedule.amount)} ${currency}` : 'No price'}. After: {amount == null ? 'Enter an amount' : `${amount} ${currency}`}.</Typography.Paragraph>
        {error ? <Alert type="error" title={error} description={planId ? <Link to={`/hotel/rate-plans/${planId}`}>Edit source schedule</Link> : 'Select a rate plan first.'} /> : null}
        <Space>
          <Button type="primary" disabled={!planId || amount == null || typeIds.length === 0} onClick={() => {
            if (!planId || amount == null) return
            const result = applyScopedRate(actor, { ratePlanId: planId, roomTypeIds: typeIds, start: from, end: to, amount })
            if (!result.ok) {
              setError(result.error.message)
              return
            }
            message.success('Selected dates updated. Other room types, plans, and dates were not changed.')
            onClose()
          }}>Save selection</Button>
          <Button onClick={onClose}>Cancel</Button>
        </Space>
      </Space>
    </Drawer>
  )
}

function LimitCorrection({ exception }: { exception?: DemoRecord }) {
  const { actor } = useActor()
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const types = db.collections.roomTypes.filter((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const [roomTypeId, setRoomTypeId] = useState<string | undefined>(exception?.roomTypeId ? String(exception.roomTypeId) : undefined)
  const [date, setDate] = useState(exception?.date ? String(exception.date) : '')
  const [limit, setLimit] = useState<number | null>(exception?.attemptedValue == null ? null : Number(exception.attemptedValue))
  const [reason, setReason] = useState('')
  const [error, setError] = useState<string | null>(exception ? 'The rejected sell limit stays here for correction. The board keeps the last valid limit.' : null)
  const exceptionKey = exception ? `${String(exception.roomTypeId)}:${String(exception.date)}:${String(exception.attemptedValue)}` : ''
  const [seenException, setSeenException] = useState(exceptionKey)
  if (seenException !== exceptionKey) {
    setSeenException(exceptionKey)
    setRoomTypeId(exception?.roomTypeId ? String(exception.roomTypeId) : undefined)
    setDate(exception?.date ? String(exception.date) : '')
    setLimit(exception?.attemptedValue == null ? null : Number(exception.attemptedValue))
    setError(exception ? 'The rejected sell limit stays here for correction. The board keeps the last valid limit.' : null)
  }
  return (
    <Card title="Correct sell limit" size="small" style={{ marginTop: 12 }}>
      <Space orientation="vertical" style={{ width: '100%' }}>
        <Select aria-label="Correction room type" style={{ width: '100%' }} value={roomTypeId} onChange={setRoomTypeId} options={types.map((row) => ({ value: row.id, label: String(row.ref) }))} />
        <Input aria-label="Correction date" value={date} onChange={(event) => setDate(event.target.value)} />
        <InputNumber aria-label="Correction sell limit" value={limit} onChange={(value) => setLimit(value == null ? null : Number(value))} style={{ width: '100%' }} />
        <Input aria-label="Correction reason" value={reason} onChange={(event) => setReason(event.target.value)} />
        {error ? <Alert type="error" title={error} description="The rejected value stays here for correction. The board keeps the last valid limit." /> : null}
        <Button onClick={() => {
          if (!roomTypeId || limit == null) return
          const result = saveSellLimit(actor, { roomTypeId, date, limit, reason })
          if (!result.ok) {
            setError(result.error.fields?.limit ?? result.error.message)
            return
          }
          setError(null)
          message.success('Sell limit saved')
        }}>Save correction</Button>
      </Space>
    </Card>
  )
}
