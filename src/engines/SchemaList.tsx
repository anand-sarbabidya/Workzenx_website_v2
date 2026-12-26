import { PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { Alert, Button, DatePicker, Empty, Input, Pagination, Select, Skeleton, Space, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { PersonMark } from '../components/PersonMark'
import { ForbiddenView } from '../components/ForbiddenView'
import { PendingSyncTag } from '../components/PendingSyncTag'
import { PriorityTag, StatusTag } from '../components/StatusTag'
import { RecordList } from '../components/RecordList'
import { isMobileActor, useUi } from '../context/uiState'
import { useActor } from '../context/actorContext'
import { displayRecordValue, listRecords, optionsFor, readDb } from '../services/api'
import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'
import type { ListSchema } from '../types/schema'

type Props = {
  schema: ListSchema
  collection: CollectionName
  createPath?: string
  createPermission?: string
  exportLabel?: string
  onExport?: (query: { search: string; filters: Record<string, unknown> }) => void | Promise<void>
}

const PERSON_COLLECTIONS = new Set<CollectionName>(['employees', 'users', 'platformUsers'])
const FILTER_KEYS = ['status', 'priority', 'siteId', 'departmentId', 'dateFrom', 'dateTo', 'workDate']

function filtersFromParams(params: URLSearchParams, schema: ListSchema): Record<string, unknown> {
  const filters: Record<string, unknown> = {}
  const names = new Set([...schema.filters.map((filter) => filter.name), ...FILTER_KEYS])
  names.forEach((name) => {
    const raw = params.get(name)
    if (!raw) return
    filters[name] = raw.includes(',') ? raw.split(',').map((item) => item.trim()).filter(Boolean) : raw
  })
  if (params.get('open') === '1') filters.openOnly = true
  if (params.get('overdue') === '1') filters.overdueOnly = true
  return filters
}

function formatStamp(value: unknown): string {
  if (value == null || value === '') return '—'
  const text = String(value)
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(text)) return text
  return new Date(text).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function SchemaList({ schema, collection, createPath, createPermission, exportLabel, onExport }: Props) {
  const { actor, revision } = useActor()
  const { mobilePreview } = useUi()
  const fieldMobile = mobilePreview && isMobileActor(actor.id)
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const paramKey = params.toString()
  const filters = useMemo(() => filtersFromParams(new URLSearchParams(paramKey), schema), [paramKey, schema])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [scopeOptions, setScopeOptions] = useState<Array<{ label: string; value: string }>>([])
  const [refreshTick, setRefreshTick] = useState(0)
  const queryKey = `${actor.id}|${collection}|${search}|${page}|${pageSize}|${revision}|${paramKey}|${refreshTick}`
  const [loaded, setLoaded] = useState<{
    key: string
    rows: DemoRecord[]
    total: number
    error: string | null
    forbidden: string | null
    db: DemoDb | null
  }>({ key: '', rows: [], total: 0, error: null, forbidden: null, db: null })

  useEffect(() => {
    Promise.all([optionsFor(actor, 'departments'), optionsFor(actor, 'teams')]).then(([departments, teams]) => {
      setScopeOptions([
        ...(departments.ok ? departments.data : []),
        ...(teams.ok ? teams.data : []),
      ])
    })
  }, [actor])

  useEffect(() => {
    let cancelled = false
    Promise.all([
      listRecords(actor, collection, { search, filters, page, pageSize }, schema.defaultSort, schema.quickSearch),
      readDb(),
    ]).then(([result, snapshot]) => {
      if (cancelled) return
      if (!result.ok) {
        setLoaded({
          key: queryKey,
          rows: [],
          total: 0,
          forbidden: result.error.status === 403 ? result.error.message : null,
          error: result.error.status === 403 ? null : result.error.message,
          db: snapshot.ok ? snapshot.data : null,
        })
        return
      }
      setLoaded({
        key: queryKey,
        rows: result.data.rows,
        total: result.data.total,
        forbidden: null,
        error: null,
        db: snapshot.ok ? snapshot.data : null,
      })
    })
    return () => { cancelled = true }
  }, [actor, collection, filters, page, pageSize, queryKey, schema, search])

  const loading = loaded.key !== queryKey
  const rows = loading ? [] : loaded.rows
  const total = loading ? 0 : loaded.total
  const error = loading ? null : loaded.error
  const forbidden = loading ? null : loaded.forbidden
  const db = loaded.db
  const advanced = advancedOpen || Object.keys(filters).length > 0

  const writeFilter = (name: string, value: unknown) => {
    const next = new URLSearchParams(params)
    if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) next.delete(name)
    else next.set(name, Array.isArray(value) ? value.join(',') : String(value))
    setPage(1)
    setParams(next, { replace: true })
  }

  const columns: ColumnsType<DemoRecord> = useMemo(
    () => [
      ...schema.columns.map((column) => ({
        title: column.title,
        dataIndex: column.dataIndex,
        width: column.width,
        render: (value: unknown, record: DemoRecord) => {
          if (column.type === 'status') return <Space wrap><StatusTag value={String(value ?? record.status)} /><PendingSyncTag targetId={record.id} /></Space>
          if (column.type === 'priority') return value ? <PriorityTag value={String(value)} /> : '—'
          if (column.type === 'dateTime') return formatStamp(value)
          if (column.type === 'boolean') return value ? 'Yes' : 'No'
          if (column.type === 'number' && typeof value === 'number') return new Intl.NumberFormat('en-GB').format(value)
          if (column.dataIndex === 'title' && PERSON_COLLECTIONS.has(collection)) {
            return <Space size={8}><PersonMark name={String(value ?? record.title)} /><span>{String(value ?? record.title)}</span></Space>
          }
          if (column.dataIndex === 'siteId' || column.dataIndex.endsWith('Id')) return db ? displayRecordValue(db, record, column.dataIndex, value) : '—'
          return value == null || value === '' ? '—' : String(value)
        },
      })),
      {
        title: 'Actions',
        key: 'actions',
        width: 120,
        render: (_: unknown, record: DemoRecord) => (
          <Button type="link" onClick={() => navigate(`/m/${collection}/${record.id}`)}>
            Open
          </Button>
        ),
      },
    ],
    [collection, db, navigate, schema.columns],
  )

  const canCreate = Boolean(createPath && createPermission && actorHas(actor, createPermission))
  const activeFilters = Object.entries(filters)

  if (forbidden) {
    return <ForbiddenView detail={forbidden} />
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>{schema.title}</Typography.Title>
          <Typography.Text type="secondary">Scoped to {actor.scopeMeaning}</Typography.Text>
        </div>
        <Space wrap>
          <Button icon={<ReloadOutlined />} onClick={() => setRefreshTick((value) => value + 1)}>Refresh</Button>
          {onExport ? <Button onClick={() => onExport({ search, filters })}>{exportLabel ?? 'Export'}</Button> : null}
          {canCreate ? (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(createPath!)}>
              {schema.createLabel ?? 'Create'}
            </Button>
          ) : null}
        </Space>
      </div>
      <Space wrap style={{ marginBottom: 12 }}>
        <Input.Search
          allowClear
          placeholder="Search reference, title, or code"
          onSearch={(value) => { setPage(1); setSearch(value) }}
          style={{ width: 280 }}
        />
        <Button onClick={() => setAdvancedOpen((value) => !value)}>{advanced ? 'Hide filters' : 'Advanced filters'}</Button>
        {activeFilters.map(([name, value]) => (
          <Tag key={name} closable onClose={() => writeFilter(name, undefined)}>
            {name}: {Array.isArray(value) ? value.join(', ') : String(value)}
          </Tag>
        ))}
      </Space>
      {advanced ? (
        <Space wrap style={{ marginBottom: 12 }}>
          {schema.filters.map((filter) => (
            <FilterControl
              key={filter.name}
              filterName={filter.name}
              label={filter.label}
              type={filter.type}
              source={filter.apiOptions?.source}
              choices={filter.options}
              value={filters[filter.name]}
              onChange={(value) => writeFilter(filter.name, value)}
            />
          ))}
          <DatePicker.RangePicker
            onChange={(range) => {
              const next = new URLSearchParams(params)
              if (range?.[0]) next.set('dateFrom', range[0].startOf('day').toISOString())
              else next.delete('dateFrom')
              if (range?.[1]) next.set('dateTo', range[1].endOf('day').toISOString())
              else next.delete('dateTo')
              setPage(1)
              setParams(next, { replace: true })
            }}
          />
          <Select
            allowClear
            placeholder="Department / team"
            style={{ width: 200 }}
            options={scopeOptions}
            value={typeof filters.departmentId === 'string' ? filters.departmentId : undefined}
            onChange={(value) => writeFilter('departmentId', value)}
          />
        </Space>
      ) : null}
      {error ? <Alert type="error" showIcon title={error} style={{ marginBottom: 12 }} /> : null}
      {loading ? <Skeleton active paragraph={{ rows: 6 }} /> : fieldMobile ? (
        <RecordList
          dataSource={rows}
          emptyText="No records match this view."
          renderItem={(record) => (
            <RecordList.Item actions={[<Button key="open" onClick={() => navigate(`/m/${collection}/${record.id}`)}>Open</Button>]}>
              <RecordList.Item.Meta
                title={`${record.ref} · ${record.title}`}
                description={schema.columns.filter((column) => column.type !== 'status' && column.type !== 'priority' && column.dataIndex !== 'title' && column.dataIndex !== 'ref').slice(0, 2).map((column) => {
                  const value = record[column.dataIndex]
                  if (column.type === 'dateTime') return formatStamp(value)
                  return value == null || value === '' ? '—' : String(value)
                }).join(' · ')}
              />
              <Space wrap>
                <StatusTag value={record.status} />
                {record.priority ? <PriorityTag value={String(record.priority)} /> : null}
                <PendingSyncTag targetId={record.id} />
              </Space>
            </RecordList.Item>
          )}
        />
      ) : null}
      {fieldMobile && !loading && total > pageSize ? (
        <Pagination
          current={page}
          pageSize={pageSize}
          total={total}
          style={{ marginTop: 12 }}
          onChange={(nextPage, nextSize) => { setPage(nextPage); setPageSize(nextSize) }}
        />
      ) : null}
      {!loading && !fieldMobile && (
        <Table
          rowKey="id"
          columns={columns}
          dataSource={rows}
          scroll={{ x: 800 }}
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: true,
            onChange: (nextPage, nextSize) => { setPage(nextPage); setPageSize(nextSize) },
          }}
          locale={{
            emptyText: (
              <Empty description="No records match this view.">
                {canCreate ? <Link to={createPath!}>{schema.createLabel ?? 'Create the first record'}</Link> : null}
              </Empty>
            ),
          }}
        />
      )}
    </div>
  )
}

function FilterControl({
  filterName,
  label,
  type,
  source,
  choices,
  value,
  onChange,
}: {
  filterName: string
  label: string
  type: string
  source?: string
  choices?: Array<{ label: string; value: string }>
  value: unknown
  onChange: (value: unknown) => void
}) {
  const { actor } = useActor()
  const statusOptions = ['ACTIVE', 'INACTIVE', 'INVITED', 'CREATED', 'SUSPENDED', 'PENDING', 'NEW', 'OPEN', 'IN_PROGRESS', 'PENDING_VERIFICATION', 'DONE', 'OVERDUE', 'LATE', 'PRESENT', 'ABSENT', 'ON_LEAVE', 'MISSING_CHECKOUT', 'SCHEDULED', 'APPROVED', 'REJECTED', 'CANCELLED', 'HEALTHY', 'ERROR', 'WARNING', 'ENABLED', 'DISABLED', 'PUBLISHED', 'DRAFT', 'PROVISIONING', 'DELIVERED', 'RETRYING', 'FAILED', 'DEAD_LETTER', 'REVOKED', 'WIPED', 'RECORDED', 'CLOSED']
  const [remote, setRemote] = useState<Array<{ label: string; value: string }>>([])
  useEffect(() => {
    if (!source) return
    optionsFor(actor, source).then((result) => { if (result.ok) setRemote(result.data) })
  }, [actor, source])
  const options = choices ?? (source ? remote : statusOptions.map((item) => ({ label: item, value: item })))
  void filterName
  if (type === 'text') {
    return <Input allowClear placeholder={label} style={{ width: 200 }} value={typeof value === 'string' ? value : ''} onChange={(event) => onChange(event.target.value)} />
  }
  const selected = Array.isArray(value) ? value.map(String) : typeof value === 'string' ? value : undefined
  return (
    <Select
      allowClear
      mode={type === 'multiSelect' || Array.isArray(value) ? 'multiple' : undefined}
      placeholder={label}
      style={{ minWidth: 180 }}
      options={options}
      value={selected as string}
      onChange={onChange}
    />
  )
}
