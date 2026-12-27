import { Alert, Button, Card, Col, DatePicker, Empty, Row, Select, Space, Statistic, Table, Typography } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useActor } from '../context/actorContext'
import { buildReports, reportCsv, type ReportFilters } from '../reports/model'
import { downloadCsv, labelsFor, listForReport, readDb } from '../services/api'
import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'
import { message } from '../ui/message'

const COLORS = ['#128C1E', '#3DDC55', '#3D5A80', '#8C4A3A', '#6B7F5A', '#7A5C8A']

function dhakaToday(): Dayjs {
  return dayjs(new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 10))
}

export function ReportsSuitePage() {
  const { actor, revision } = useActor()
  const queryKey = `${actor.id}:${revision}`
  const [loaded, setLoaded] = useState<{ key: string; error: string | null; db: DemoDb | null; bags: Partial<Record<CollectionName, DemoRecord[]>> }>({ key: '', error: null, db: null, bags: {} })
  const loading = loaded.key !== queryKey
  const error = loaded.error
  const db = loaded.db
  const bags = loaded.bags
  const [range, setRange] = useState<[Dayjs, Dayjs]>(() => {
    const today = dhakaToday()
    return [today.subtract(6, 'day'), today]
  })
  const [siteId, setSiteId] = useState('ALL')
  const [departmentId, setDepartmentId] = useState('ALL')

  useEffect(() => {
    let cancelled = false
    const collections: CollectionName[] = ['employees', 'departments', 'sites', 'attendanceRecords', 'attendanceCorrections', 'rooms', 'housekeepingAssignments', 'workOrders', 'assets', 'tasks', 'meetings', 'locations']
    Promise.all([readDb(), ...collections.map((collection) => listForReport(actor, collection))]).then(([database, ...results]) => {
      if (cancelled) return
      const failed = [database, ...results].find((item) => !item.ok)
      if (failed && !failed.ok) {
        setLoaded({ key: queryKey, error: failed.error.message, db: null, bags: {} })
        return
      }
      const next: Partial<Record<CollectionName, DemoRecord[]>> = {}
      collections.forEach((collection, index) => {
        const result = results[index]
        next[collection] = result?.ok ? result.data : []
      })
      setLoaded({ key: queryKey, error: null, db: database.ok ? database.data : null, bags: next })
    })
    return () => { cancelled = true }
  }, [actor, queryKey, revision])

  const filters: ReportFilters = useMemo(() => ({
    from: range[0].format('YYYY-MM-DD'),
    to: range[1].format('YYYY-MM-DD'),
    siteId,
    departmentId,
  }), [range, siteId, departmentId])
  const sections = useMemo(() => buildReports({
    actor,
    filters,
    employees: bags.employees ?? [],
    departments: bags.departments ?? [],
    attendance: bags.attendanceRecords ?? [],
    corrections: bags.attendanceCorrections ?? [],
    rooms: bags.rooms ?? [],
    assignments: bags.housekeepingAssignments ?? [],
    workOrders: bags.workOrders ?? [],
    assets: bags.assets ?? [],
    tasks: bags.tasks ?? [],
    meetings: bags.meetings ?? [],
    locations: bags.locations ?? [],
  }), [actor, bags, filters])

  if (loading) return <Card loading />
  if (error) return <Alert type="warning" showIcon title="Reports unavailable" description={error} />

  const exportCsv = () => {
    downloadCsv(`workzenx-reports-${actor.id}.csv`, reportCsv(sections))
    message.success('Report CSV downloaded')
  }

  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }} className="report-suite record-detail">
      <div className="print-only">
        <Typography.Title level={3} style={{ marginBottom: 0 }}>WorkzenX reports</Typography.Title>
        <Typography.Paragraph type="secondary">One Platform. Every Operation. · {actor.title} · {filters.from} to {filters.to}</Typography.Paragraph>
      </div>
      <div className="page-head">
        <div>
          <Typography.Title level={3}>Reports</Typography.Title>
          <Typography.Paragraph type="secondary">Figures follow {actor.title} scope ({actor.scope}). Filters apply to the rows this actor is allowed to see.</Typography.Paragraph>
        </div>
        <Space wrap className="no-print">
          <Button onClick={exportCsv}>Export CSV</Button>
          <Button type="primary" onClick={() => window.print()}>Print / Save PDF</Button>
        </Space>
      </div>
      <Space wrap className="no-print">
        <DatePicker.RangePicker value={range} onChange={(value) => { if (value?.[0] && value[1]) setRange([value[0], value[1]]) }} />
        <Select value={siteId} onChange={setSiteId} style={{ minWidth: 220 }} options={[{ value: 'ALL', label: 'All sites in scope' }, ...(bags.sites ?? []).map((row) => ({ value: row.id, label: db ? labelsFor(db, 'sites', row.id) : row.title }))]} />
        <Select value={departmentId} onChange={setDepartmentId} style={{ minWidth: 220 }} options={[{ value: 'ALL', label: 'All departments in scope' }, ...(bags.departments ?? []).map((row) => ({ value: row.id, label: db ? labelsFor(db, 'departments', row.id) : row.title }))]} />
      </Space>
      {sections.map((section) => (
        <Card key={section.key} title={section.title}>
          <Row gutter={[16, 16]}>
            {section.stats.map((stat) => (
              <Col xs={12} md={6} key={stat.label}><Statistic title={stat.label} value={stat.value} formatter={(value) => typeof value === 'number' ? new Intl.NumberFormat('en-GB').format(value) : String(value)} /></Col>
            ))}
          </Row>
          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            {section.charts.map((chart) => (
              <Col xs={24} lg={12} key={chart.title}>
                <Typography.Text strong>{chart.title}</Typography.Text>
                <div style={{ height: 260 }}>
                  {chart.data.length === 0 ? <Empty description="No rows match these filters." /> : (
                    <ResponsiveContainer width="100%" height="100%">
                      {chart.kind === 'pie' ? (
                        <PieChart>
                          <Pie data={chart.data} dataKey="value" nameKey="name" outerRadius={90} label>
                            {chart.data.map((point, index) => <Cell key={point.name} fill={COLORS[index % COLORS.length]} />)}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      ) : chart.kind === 'line' ? (
                        <LineChart data={chart.data}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis allowDecimals={false} />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="value" name="Present" stroke="#128C1E" />
                          <Line type="monotone" dataKey="late" name="Late" stroke="#C9842A" />
                          <Line type="monotone" dataKey="absent" name="Absent" stroke="#8C4A3A" />
                        </LineChart>
                      ) : (
                        <BarChart data={chart.data}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" hide={chart.data.length > 6} />
                          <YAxis allowDecimals={false} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#128C1E" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  )}
                </div>
              </Col>
            ))}
          </Row>
          <Table
            style={{ marginTop: 16 }}
            rowKey={(row) => `${row.Ref}-${row.Record ?? row.Employee ?? row.Assignment}`}
            dataSource={section.rows}
            pagination={{ pageSize: 8 }}
            scroll={{ x: true }}
            locale={{ emptyText: 'No detail rows for these filters.' }}
            columns={Object.keys(section.rows[0] ?? { Ref: '' }).map((key) => ({ title: key, dataIndex: key }))}
          />
        </Card>
      ))}
    </Space>
  )
}
