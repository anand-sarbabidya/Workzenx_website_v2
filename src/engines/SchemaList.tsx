import { PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, DatePicker, Empty, Input, Pagination, Select, Space, Table, Typography, Alert, Skeleton } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/AppContext'
import { displayRecordValue, listRecords, optionsFor, readDb } from '../services/api'
import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'
import type { ListSchema } from '../types/schema'
import { ForbiddenView } from '../components/ForbiddenView'
import { PendingSyncTag } from '../components/PendingSyncTag'
import { PriorityTag, StatusTag } from '../components/StatusTag'
import { RecordList } from '../components/RecordList'
import { isMobileActor, useUi } from '../context/UiContext'

type Props = {
  schema: ListSchema
  collection: CollectionName
  createPath?: string
  createPermission?: string
  exportLabel?: string
  onExport?: (query: { search: string; filters: Record<string, unknown> }) => void | Promise<void>
}

export function SchemaList({ schema, collection, createPath, createPermission, exportLabel, onExport }: Props) {
  const { actor, revision } = useActor()
  const { mobilePreview } = useUi()
  const fieldMobile = mobilePreview && isMobileActor(actor.id)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [forbidden, setForbidden] = useState<string | null>(null)
  const [rows, setRows] = useState<DemoRecord[]>([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<Record<string, unknown>>({})
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [advanced, setAdvanced] = useState(false)
  const [db, setDb] = useState<DemoDb | null>(null)
  const [scopeOptions, setScopeOptions] = useState<Array<{ label: string; value: string }>>([])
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
    setLoading(true)
    Promise.all([
      listRecords(actor, collection, { search, filters, page, pageSize }, schema.defaultSort, schema.quickSearch),
      readDb(),
    ]).then(([result, snapshot]) => {
      if (cancelled) return
      if (snapshot.ok) setDb(snapshot.data)
      if (!result.ok) {
        setForbidden(result.error.status === 403 ? result.error.message : null)
        setError(result.error.status === 403 ? null : result.error.message)
        setRows([])
        setTotal(0)
      } else {
        setForbidden(null)
        setError(null)
        setRows(result.data.rows)
        setTotal(result.data.total)
      }
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [actor, collection, filters, page, pageSize, revision, schema, search])

  const columns: ColumnsType<DemoRecord> = useMemo(
    () => [
      ...schema.columns.map((column) => ({
        title: column.title,
        dataIndex: column.dataIndex,
        width: column.width,
        render: (value: unknown, record: DemoRecord) => {
          if (column.type === 'status') return <Space wrap><StatusTag value={String(value ?? record.status)} /><PendingSyncTag targetId={record.id} /></Space>
          if (column.type === 'priority') return value ? <PriorityTag value={String(value)} /> : '—'
          if (column.type === 'dateTime') return value ? dayjs(String(value)).format('DD MMM YYYY HH:mm') : '—'
          if (column.type === 'boolean') return value ? 'Yes' : 'No'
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
          <Button icon={<ReloadOutlined />} onClick={() => setFilters({ ...filters })}>Refresh</Button>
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
        <Button onClick={() => setAdvanced((value) => !value)}>{advanced ? 'Hide filters' : 'Advanced filters'}</Button>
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
              onChange={(value) => { setPage(1); setFilters((current) => ({ ...current, [filter.name]: value })) }}
            />
          ))}
          <DatePicker.RangePicker
            onChange={(range) => {
              setPage(1)
              setFilters((current) => ({
                ...current,
                dateFrom: range?.[0] ? range[0].startOf('day').toISOString() : undefined,
                dateTo: range?.[1] ? range[1].endOf('day').toISOString() : undefined,
              }))
            }}
          />
          <Select
            allowClear
            placeholder="Department / team"
            style={{ width: 200 }}
            options={scopeOptions}
            onChange={(value) => {
              setPage(1)
              setFilters((current) => ({ ...current, departmentId: value }))
            }}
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
                  if (column.type === 'dateTime') return value ? dayjs(String(value)).format('DD MMM YYYY HH:mm') : '—'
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
  return (
    <Select
      allowClear
      mode={type === 'multiSelect' ? 'multiple' : undefined}
      placeholder={label}
      style={{ minWidth: 180 }}
      options={options}
      value={value as string}
      onChange={onChange}
    />
  )
}
