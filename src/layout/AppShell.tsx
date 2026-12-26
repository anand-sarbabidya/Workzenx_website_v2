import { MenuFoldOutlined, MenuUnfoldOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, Drawer, Grid, Layout, Menu, Modal, Select, Space, Typography, message } from 'antd'
import { useMemo, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ACTORS } from '../auth/actors'
import { useActor } from '../context/AppContext'
import { MENUS } from '../nav/menus'
import { loadDb } from '../store/db'
import { scopeLabel } from '../store/scope'
import type { ActorId } from '../types/domain'

const { Header, Sider, Content } = Layout

export function AppShell() {
  const { actor, setActorId, resetDemo } = useActor()
  const location = useLocation()
  const navigate = useNavigate()
  const screens = Grid.useBreakpoint()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const db = loadDb()
  const items = MENUS[actor.id]
  const selected = items.find((item) => item.path !== '/' && location.pathname.startsWith(item.path))?.key ?? 'dashboard'
  const mobile = !screens.md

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
            <div className="scope-chip">{actor.name} · {scopeLabel(actor, db.collections.sites)}</div>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                Modal.confirm({
                  title: 'Reset demo data?',
                  content: 'This restores the seeded Harborline workspace and clears changes saved in this browser.',
                  okText: 'Reset demo data',
                  onOk: () => {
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
          <Outlet />
        </Content>
      </Layout>
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} placement="left" styles={{ body: { padding: 0, background: '#12302E' } }}>
        <div className="brand"><span className="brand-mark">WZ</span><strong style={{ color: 'white' }}>WorkzenX</strong></div>
        {menu}
      </Drawer>
    </Layout>
  )
}
