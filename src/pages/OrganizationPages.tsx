import { Alert, Button, Card, Col, Descriptions, Form, Input, Row, Select, Space, Switch, Table, Tabs, Tree, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { allowedBusinesses, resolveWorkContext, selectBusiness } from '../store/context'
import { loadDb } from '../store/db'
import { BUSINESS_TYPES, createBusiness, createHarborSite, moveLocation, removeSite, saveCompanyProfile, saveLocation, siteCount, TIMEZONES } from '../store/organization'
import { message } from '../ui/message'

function denied() {
  return <Alert type="warning" showIcon title="Access denied" description="Organization setup is available to the company administrator." />
}

export function TenantCompanySetupPage() {
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  void revision
  const db = loadDb()
  const admin = db.collections.tenantAdmins.find((row) => row.id === actor.userId)
  const tenant = db.collections.tenants.find((row) => row.id === admin?.tenantId || row.companyId === actor.companyId)
  const company = db.collections.companies.find((row) => row.id === (actor.companyId ?? tenant?.companyId))
  const legal = db.collections.legalEntities.find((row) => row.companyId === company?.id)
  if (!actorHas(actor, 'core.tenant.configure')) return denied()
  if (!tenant) return <Alert type="warning" showIcon title="No tenant" description="This account is not linked to a tenant." />
  return (
    <Card>
      <Typography.Title level={3}>Company setup</Typography.Title>
      <Typography.Paragraph type="secondary">
        {String(company?.displayName ?? company?.title ?? tenant.title)} · tenant {tenant.ref}. Company, legal entity, business, site, and workspace stay separate records.
      </Typography.Paragraph>
      {tenant.status !== 'ACTIVE' ? <Alert type="warning" showIcon title="Tenant is not Active" description="Save the company profile after the tenant is Active." /> : null}
      <Form
        layout="vertical"
        initialValues={{
          displayName: company?.displayName ?? company?.tradeName ?? '',
          timezone: company?.timezone ?? undefined,
          legalEntityName: legal?.name ?? '',
          organizationStructureEnabled: company?.organizationStructureEnabled === true,
        }}
        onFinish={(values) => {
          const result = saveCompanyProfile(actor, values)
          if (!result.ok) {
            message.error(result.error.message)
            return
          }
          message.success('Company profile saved')
          navigate('/company/overview')
        }}
      >
        <Form.Item name="displayName" label="Company name" rules={[{ required: true, whitespace: true, message: 'Enter a company name.' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="timezone" label="Timezone" rules={[{ required: true, message: 'Select a listed IANA timezone.' }]}>
          <Select options={TIMEZONES.map((value) => ({ value, label: value }))} />
        </Form.Item>
        <Form.Item name="legalEntityName" label="Legal entity name">
          <Input />
        </Form.Item>
        <Form.Item name="organizationStructureEnabled" label="Enable organization structure" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Button type="primary" htmlType="submit" disabled={tenant.status !== 'ACTIVE'}>Save company</Button>
      </Form>
    </Card>
  )
}

export function CompanyOverviewPage() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const company = db.collections.companies.find((row) => row.id === actor.companyId)
  const legal = db.collections.legalEntities.find((row) => row.companyId === company?.id)
  const tenant = db.collections.tenants.find((row) => row.companyId === company?.id)
  if (!actorHas(actor, 'core.tenant.configure')) return denied()
  if (!company) return <Alert type="info" showIcon title="Company profile not saved" description="Save company setup before creating a business." action={<Link to="/company">Open company setup</Link>} />
  return (
    <Card>
      <Typography.Title level={3}>Company overview</Typography.Title>
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="Company">{String(company.displayName ?? company.title)}</Descriptions.Item>
        <Descriptions.Item label="Tenant">{tenant ? `${tenant.ref} · ${tenant.title}` : '—'}</Descriptions.Item>
        <Descriptions.Item label="Legal entity">{legal ? String(legal.name) : 'Not recorded'}</Descriptions.Item>
        <Descriptions.Item label="Timezone">{String(company.timezone ?? '—')}</Descriptions.Item>
        <Descriptions.Item label="Organization structure">{company.organizationStructureEnabled ? 'On' : 'Off'}</Descriptions.Item>
      </Descriptions>
      <Space style={{ marginTop: 16 }}>
        <Link to="/company"><Button>Edit company</Button></Link>
        <Link to="/businesses/new"><Button type="primary">Create business</Button></Link>
      </Space>
    </Card>
  )
}

export function BusinessListPage() {
  const { actor, revision } = useActor()
  void revision
  const [search, setSearch] = useState('')
  const [type, setType] = useState<string>()
  const [state, setState] = useState<string>()
  const [page, setPage] = useState(1)
  const db = loadDb()
  if (!actorHas(actor, 'core.tenant.configure')) return denied()
  const rows = allowedBusinesses(actor, db).filter((row) => {
    const name = String(row.title).toLowerCase()
    if (search && !name.includes(search.toLowerCase()) && !String(row.ref).toLowerCase().includes(search.toLowerCase())) return false
    if (type && row.businessType !== type) return false
    if (state && row.status !== state) return false
    return true
  })
  const pageSize = 25
  const visible = rows.slice((page - 1) * pageSize, page * pageSize)
  return (
    <div>
      <Typography.Title level={3}>Businesses</Typography.Title>
      <Typography.Paragraph type="secondary">Business type is a label. It does not activate a module bundle. Incomplete hotel, restaurant, and attendance setup stays labeled as setup.</Typography.Paragraph>
      <Space wrap style={{ marginBottom: 12 }}>
        <Input.Search aria-label="Search businesses by name" placeholder="Search name" onSearch={setSearch} allowClear />
        <Select allowClear placeholder="Type" style={{ width: 180 }} options={BUSINESS_TYPES.map((value) => ({ value, label: value }))} onChange={setType} />
        <Select allowClear placeholder="State" style={{ width: 160 }} options={[{ value: 'SETUP', label: 'Setup' }, { value: 'ACTIVE', label: 'Active' }]} onChange={setState} />
        <Link to="/businesses/new"><Button type="primary">Create business</Button></Link>
      </Space>
      {rows.length === 0 ? <Alert type="info" showIcon title="No businesses yet" description="Create the first business after the company profile is saved." /> : null}
      <Table
        rowKey="id"
        dataSource={visible}
        pagination={{ current: page, pageSize, total: rows.length, onChange: setPage }}
        columns={[
          { title: 'Name', dataIndex: 'title', render: (value, row) => <Link to={`/businesses/${row.id}`}>{value}</Link> },
          { title: 'Type', dataIndex: 'businessType' },
          { title: 'Status', dataIndex: 'status' },
          { title: 'Workspace', dataIndex: 'workspaceState' },
          { title: 'Sites', render: (_, row) => <Link to={`/businesses/${row.id}`}>{siteCount(row.id)}</Link> },
          { title: 'Last change', dataIndex: 'updatedAt' },
        ]}
      />
    </div>
  )
}

export function BusinessCreatePage() {
  const { actor } = useActor()
  const navigate = useNavigate()
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const sites = db.collections.sites.filter((row) => row.companyId === actor.companyId && (!context.businessId || row.businessId === context.businessId))
  if (!actorHas(actor, 'core.tenant.configure')) return denied()
  return (
    <Card>
      <Typography.Title level={3}>Create business</Typography.Title>
      <Typography.Paragraph type="secondary">Hotel, Restaurant, Software, Attendance only, and Other are labels. Choosing a type does not activate modules. Hotel operations stay incomplete until a later batch.</Typography.Paragraph>
      <Form layout="vertical" onFinish={(values) => {
        const result = createBusiness(actor, values)
        if (!result.ok) {
          message.error(result.error.message)
          return
        }
        message.success(`${result.data.title} created in Setup`)
        navigate(`/businesses/${result.data.id}`)
      }}>
        <Form.Item name="name" label="Business name" rules={[{ required: true, whitespace: true }]}><Input /></Form.Item>
        <Form.Item name="businessType" label="Business type" rules={[{ required: true }]}>
          <Select options={BUSINESS_TYPES.map((value) => ({ value, label: value }))} />
        </Form.Item>
        <Form.Item name="localCode" label="Local business code"><Input placeholder="Optional. The same code may be reused in another business." /></Form.Item>
        <Form.Item name="siteId" label="Existing site">
          <Select allowClear options={sites.map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} />
        </Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">Save business</Button>
          <Button onClick={() => navigate('/businesses')}>Cancel</Button>
        </Space>
      </Form>
    </Card>
  )
}

export function BusinessDetailPage({ setup = false }: { setup?: boolean }) {
  const { id = '' } = useParams()
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const business = allowedBusinesses(actor, db).find((row) => row.id === id)
  if (!business) return <Alert type="warning" showIcon title="Business unavailable" description="This business is not in the current account’s active memberships." />
  const workspace = db.collections.workspaces.find((row) => row.businessId === business.id)
  const sites = db.collections.sites.filter((row) => row.businessId === business.id)
  const context = resolveWorkContext(actor, db)
  return (
    <Card>
      <Typography.Title level={3}>{setup ? `Configure workspace · ${business.title}` : String(business.title)}</Typography.Title>
      <Typography.Paragraph>
        {business.ref} · {String(business.businessType)} · business {String(business.status)} · workspace {String(workspace?.state ?? business.workspaceState)}
      </Typography.Paragraph>
      {context.businessId !== business.id ? <Alert type="info" showIcon title="Switch to this business" description="Open records only after this business is the current context." action={<Button onClick={() => { selectBusiness(actor, business.id); window.location.assign(`/businesses/${business.id}`) }}>Switch</Button>} /> : null}
      {sites.length === 0 ? <Alert type="info" showIcon title={`${business.title} has no sites yet`} description="Add a site in this business. Records from another business are not shown here." /> : null}
      <p>Sites in this business: {sites.length}</p>
      <p>Active business modules: {Array.isArray(business.activatedModules) ? business.activatedModules.length : 0}</p>
      <p>Readiness: {String(business.readiness ?? 'INCOMPLETE')}</p>
      <Space>
        <Link to="/m/sites/new"><Button>New site</Button></Link>
        <Link to="/organization"><Button>Organization</Button></Link>
        <Link to={`/businesses/${business.id}/setup`}><Button>Configure workspace</Button></Link>
      </Space>
    </Card>
  )
}

export function OrganizationExplorerPage() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const businesses = allowedBusinesses(actor, db)
  const [selected, setSelected] = useState<string>(context.businessId ?? businesses[0]?.id ?? '')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<string[]>(businesses.map((row) => row.id))
  const [parentId, setParentId] = useState<string | null>(null)
  const [moveParent, setMoveParent] = useState<string | null>(null)
  const company = db.collections.companies.find((row) => row.id === actor.companyId)
  const legal = db.collections.legalEntities.find((row) => row.companyId === company?.id)
  const tree = useMemo(() => businesses.filter((business) => !query || String(business.title).toLowerCase().includes(query.toLowerCase())).map((business) => ({
    key: business.id,
    title: `${business.title} · business`,
    children: db.collections.sites.filter((site) => site.businessId === business.id).map((site) => ({
      key: site.id,
      title: `${site.title} · site`,
      children: db.collections.locations.filter((location) => location.siteId === site.id && location.businessId === business.id && (!location.parentId)).map((location) => ({
        key: location.id,
        title: `${location.title} · ${String(location.locationType ?? 'location')}`,
        children: db.collections.locations.filter((child) => child.parentId === location.id).map((child) => ({
          key: child.id,
          title: `${child.title} · ${String(child.locationType ?? 'location')}`,
        })),
      })),
    })),
  })), [businesses, db, query])

  const site = db.collections.sites.find((row) => row.id === selected)
  const business = businesses.find((row) => row.id === selected) ?? businesses.find((row) => row.id === site?.businessId)
  const location = db.collections.locations.find((row) => row.id === selected)
  const membership = db.collections.memberships.find((row) => row.businessId === (business?.id ?? context.businessId) && row.userId === actor.userId)

  if (!actorHas(actor, 'core.tenant.configure')) return denied()

  return (
    <div>
      <Typography.Title level={3}>Organization</Typography.Title>
      <Typography.Paragraph type="secondary">
        Company {String(company?.displayName ?? company?.title ?? '—')} · Legal entity {String(legal?.name ?? 'Not recorded')} · Business labels stay distinct. Property mapping is not placed in this tree.
      </Typography.Paragraph>
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Input.Search aria-label="Search organization" value={query} onChange={(event) => setQuery(event.target.value)} />
          <Tree
            treeData={tree}
            expandedKeys={expanded}
            onExpand={(keys) => setExpanded(keys.map(String))}
            selectedKeys={selected ? [selected] : []}
            onSelect={(keys) => { if (keys[0]) setSelected(String(keys[0])) }}
          />
        </Col>
        <Col xs={24} md={16}>
          <Card title={site ? String(site.title) : business ? String(business.title) : location ? String(location.title) : 'Select a node'}>
            <Typography.Paragraph>
              Role {membership ? String(membership.role) : actor.id === 'company_admin' || actor.id === 'first_admin' ? 'Company administrator' : 'No membership'} · Scope {membership ? String(membership.scope) : 'Tenant setup'}
            </Typography.Paragraph>
            <Tabs
              items={[
                {
                  key: 'overview',
                  label: 'Overview',
                  children: site ? (
                    <Descriptions column={1} size="small">
                      <Descriptions.Item label="Timezone">{String(site.timezone)}</Descriptions.Item>
                      <Descriptions.Item label="Address">{String(site.address || 'Not recorded')}</Descriptions.Item>
                      <Descriptions.Item label="Locations">{db.collections.locations.filter((row) => row.siteId === site.id).length}</Descriptions.Item>
                      <Descriptions.Item label="Currency">{String(site.currency ?? '—')}</Descriptions.Item>
                    </Descriptions>
                  ) : <Typography.Text>{business ? `${business.title} · ${String(business.workspaceState)}` : 'Select a business or site.'}</Typography.Text>,
                },
                {
                  key: 'locations',
                  label: 'Locations',
                  children: (
                    <Space orientation="vertical" style={{ width: '100%' }}>
                      {site ? <Typography.Text>Add location starts with {site.title}.</Typography.Text> : <Typography.Text>Select a site to add a location.</Typography.Text>}
                      <Form layout="vertical" onFinish={(values) => {
                        if (!site) return
                        const result = saveLocation(actor, { title: values.title, locationType: values.locationType, parentId: parentId, siteId: site.id, isActive: values.isActive !== false })
                        if (!result.ok) message.error(result.error.message)
                        else message.success('Location saved')
                      }}>
                        <Form.Item name="title" label="Location name" rules={[{ required: true }]}><Input /></Form.Item>
                        <Form.Item name="locationType" label="Type" initialValue="Building">
                          <Select options={['Building', 'Floor', 'Area'].map((value) => ({ value, label: value }))} />
                        </Form.Item>
                        <Form.Item label="Parent">
                          <Select allowClear value={parentId ?? undefined} onChange={(value) => setParentId(value ?? null)} options={db.collections.locations.filter((row) => row.siteId === site?.id).map((row) => ({ value: row.id, label: row.title }))} />
                        </Form.Item>
                        <Form.Item name="isActive" label="Active" valuePropName="checked" initialValue={true}><Switch /></Form.Item>
                        <Button type="primary" htmlType="submit" disabled={!site}>Add location</Button>
                      </Form>
                      {location ? (
                        <Form layout="vertical" onFinish={() => {
                          const result = moveLocation(actor, location.id, moveParent)
                          if (!result.ok) message.error(result.error.message)
                          else message.success('Location moved')
                        }}>
                          <Typography.Paragraph>Move {location.title}. Old path stays until you confirm.</Typography.Paragraph>
                          <Select allowClear placeholder="New parent" style={{ width: '100%' }} value={moveParent ?? undefined} onChange={(value) => setMoveParent(value ?? null)} options={db.collections.locations.filter((row) => row.siteId === location.siteId && row.id !== location.id).map((row) => ({ value: row.id, label: row.title }))} />
                          <Typography.Paragraph>Preview: {String(location.parentId ?? 'site root')} → {moveParent ?? 'site root'}</Typography.Paragraph>
                          <Button htmlType="submit">Confirm move</Button>
                        </Form>
                      ) : null}
                      {site ? <Button danger onClick={() => {
                        const result = removeSite(actor, site.id)
                        if (!result.ok) message.error(result.error.message)
                        else message.success('Site removed')
                      }}>Remove site</Button> : null}
                    </Space>
                  ),
                },
                { key: 'people', label: 'People', children: <Typography.Text>{membership ? `${membership.title}` : 'No people are assigned in this business yet.'}</Typography.Text> },
                { key: 'history', label: 'History', children: <Typography.Text>History stays inside the current business. Switching business does not reopen a previous restricted record.</Typography.Text> },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export function HarborSitePage() {
  const { actor } = useActor()
  const navigate = useNavigate()
  if (!actorHas(actor, 'core.tenant.configure')) return denied()
  return (
    <Card>
      <Typography.Title level={3}>New site</Typography.Title>
      <Form layout="vertical" initialValues={{ timezone: 'Asia/Dhaka', currency: 'BDT' }} onFinish={(values) => {
        const result = createHarborSite(actor, values)
        if (!result.ok) {
          message.error(result.error.message)
          return
        }
        message.success('Site saved')
        navigate('/organization')
      }}>
        <Form.Item name="siteCode" label="Site code" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="name" label="Site name" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="timezone" label="Timezone" rules={[{ required: true }]}><Select options={TIMEZONES.map((value) => ({ value, label: value }))} /></Form.Item>
        <Form.Item name="currency" label="Currency"><Input /></Form.Item>
        <Form.Item name="address" label="Address"><Input.TextArea /></Form.Item>
        <Button type="primary" htmlType="submit">Save site</Button>
      </Form>
    </Card>
  )
}
