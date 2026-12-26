import { MenuFoldOutlined, MenuUnfoldOutlined, ReloadOutlined } from '@ant-design/icons'
import { Alert, App, Button, Drawer, Grid, Layout, Menu, Select, Skeleton, Space, Typography } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ACTORS } from '../auth/actors'
import { GlobalSearch } from '../components/GlobalSearch'
import { QaToolbar } from '../components/QaToolbar'
import { TestFlowsDrawer } from '../components/TestFlowsDrawer'
import { useActor } from '../context/AppContext'
import { clearFlowSession, ensureBaseline } from '../demo/flows'
import { MENUS } from '../nav/menus'
import { actorScopeLabel, readDb } from '../services/api'
import type { ActorId, DemoDb } from '../types/domain'
import { message } from '../ui/message'

const { Header, Sider, Content } = Layout

function CardLoading() {
  return <Skeleton active paragraph={{ rows: 8 }} />
}

export function AppShell() {
  const { actor, setActorId, resetDemo, revision, cacheReady, forbidden } = useActor()
  const { modal } = App.useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const screens = Grid.useBreakpoint()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [flowsOpen, setFlowsOpen] = useState(false)
  const [db, setDb] = useState<DemoDb | null>(null)
  useEffect(() => {
    readDb().then((result) => {
      if (!result.ok) return
      setDb(result.data)
      ensureBaseline(result.data)
    })
  }, [revision, actor.id])
  const items = MENUS[actor.id]
  const selected = items.find((item) => item.path !== '/' && location.pathname.startsWith(item.path))?.key ?? 'dashboard'
  const mobile = !screens.lg

  const menu = useMemo(
    () => (
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selected]}
        items={items.map((item) => ({
          key: item.key,
          label: <Link to={item.path} onClick={() => setMobileOpen(false)}>{item.label}</Link>,
        }))}
      />
    ),
    [items, selected],
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {!mobile ? (
        <Sider collapsible collapsed={collapsed} trigger={null} width={268}>
          <div className="brand">
            <span className="brand-mark">WZ</span>
            {!collapsed ? (
              <div>
                <strong>WorkzenX</strong>
                <div className="brand-tag">One Platform. Every Operation.</div>
              </div>
            ) : null}
          </div>
          {menu}
        </Sider>
      ) : null}
      <Layout>
        <Header className="topbar">
          <Space>
            <Button
              type="text"
              className="icon-btn"
              icon={mobile ? <MenuUnfoldOutlined /> : collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => (mobile ? setMobileOpen(true) : setCollapsed((value) => !value))}
            />
            <div className="actor-switch">
              <Typography.Text className="topbar-label">Actor</Typography.Text>
              <Select
                value={actor.id}
                style={{ minWidth: mobile ? 180 : 280 }}
                onChange={(value) => {
                  setActorId(value as ActorId)
                  navigate('/')
                  message.success(`Switched to ${ACTORS.find((item) => item.id === value)?.title}`)
                }}
                options={ACTORS.map((item) => ({
                  value: item.id,
                  label: `${item.title} · ${item.scope}`,
                }))}
              />
            </div>
          </Space>
          <Space wrap>
            <GlobalSearch compact={mobile} />
            <Button onClick={() => setFlowsOpen(true)}>Test Flows</Button>
            <div className="scope-chip">{actor.name} · {db ? actorScopeLabel(actor, db.collections.sites) : actor.scopeMeaning}</div>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                modal.confirm({
                  title: 'Reset demo data?',
                  content: 'This restores the seeded Harborline workspace and clears changes saved in this browser.',
                  okText: 'Reset demo data',
                  onOk: () => {
                    clearFlowSession()
                    resetDemo()
                    message.success('Demo data restored')
                    navigate('/')
                  },
                })
              }}
            >
              Reset Demo Data
            </Button>
          </Space>
        </Header>
        <Content className="content">
          {!cacheReady ? <CardLoading /> : forbidden ? <Alert type="warning" showIcon message="Access denied" description={forbidden} /> : <Outlet />}
        </Content>
        <QaToolbar />
      </Layout>
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} placement="left" styles={{ body: { padding: 0, background: '#12302E' } }}>
        <div className="brand"><span className="brand-mark">WZ</span><strong style={{ color: 'white' }}>WorkzenX</strong></div>
        {menu}
      </Drawer>
      <TestFlowsDrawer open={flowsOpen} onClose={() => setFlowsOpen(false)} />
    </Layout>
  )
}
