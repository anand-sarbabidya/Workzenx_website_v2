import {
  CheckSquareOutlined,
  HomeOutlined,
  InboxOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  SunOutlined,
  ThunderboltOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Alert, App, Button, Drawer, Dropdown, Grid, Layout, Menu, Select, Skeleton, Space, Switch, Typography } from 'antd'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ACTORS, actorHas } from '../auth/actors'
import { GlobalSearch } from '../components/GlobalSearch'
import { PersonMark } from '../components/PersonMark'
import { QaToolbar } from '../components/QaToolbar'
import { GuidedJourney } from '../components/GuidedJourney'
import { TestFlowsDrawer } from '../components/TestFlowsDrawer'
import { WelcomeGuide } from '../components/WelcomeGuide'
import { useActor } from '../context/actorContext'
import { isMobileActor, useUi } from '../context/uiState'
import { clearFlowSession, ensureBaseline } from '../demo/flows'
import { writeJourney } from '../demo/journey'
import { applyAttendanceOnlySelection, loadConfiguredHarborFixture, loadHarborShortFixture } from '../store/harborFixtures'
import { loadSession } from '../store/db'
import { MENUS } from '../nav/menus'
import { actorScopeLabel, isOfflineMode, listCached, readDb, readOfflineQueue, restoreBackup, subscribeOffline } from '../services/api'
import { routeAccess } from '../auth/access'
import { ForbiddenView, MissingView } from '../components/ForbiddenView'
import type { ActorId, DemoDb } from '../types/domain'
import { message } from '../ui/message'
import { BusinessSwitcher } from '../components/BusinessSwitcher'
import { loadHarborOperationsFixture } from '../store/housekeepingConfig'
import { resolveWorkContext } from '../store/context'

const { Header, Sider, Content } = Layout

function CardLoading() {
  return <Skeleton active paragraph={{ rows: 8 }} />
}

const FIELD_TABS: Record<string, Array<{ key: string; label: string; path: string; icon: ReactNode }>> = {
  employee: [
    { key: 'day', label: 'My Day', path: '/', icon: <HomeOutlined /> },
    { key: 'work', label: 'Work', path: '/m/tasks', icon: <CheckSquareOutlined /> },
    { key: 'quick', label: 'Quick Action', path: '', icon: <ThunderboltOutlined /> },
    { key: 'inbox', label: 'Inbox', path: '/inbox', icon: <InboxOutlined /> },
    { key: 'me', label: 'Me', path: '/me', icon: <UserOutlined /> },
  ],
  housekeeping_staff: [
    { key: 'day', label: 'My Day', path: '/', icon: <HomeOutlined /> },
    { key: 'work', label: 'Work', path: '/hk/rooms', icon: <CheckSquareOutlined /> },
    { key: 'quick', label: 'Quick Action', path: '', icon: <ThunderboltOutlined /> },
    { key: 'inbox', label: 'Inbox', path: '/inbox', icon: <InboxOutlined /> },
    { key: 'me', label: 'Me', path: '/me', icon: <UserOutlined /> },
  ],
  facility_technician: [
    { key: 'day', label: 'My Day', path: '/', icon: <HomeOutlined /> },
    { key: 'work', label: 'Work', path: '/fac/work', icon: <CheckSquareOutlined /> },
    { key: 'quick', label: 'Quick Action', path: '', icon: <ThunderboltOutlined /> },
    { key: 'inbox', label: 'Inbox', path: '/inbox', icon: <InboxOutlined /> },
    { key: 'me', label: 'Me', path: '/me', icon: <UserOutlined /> },
  ],
}

const QUICK_ACTIONS: Record<string, Array<{ label: string; path: string }>> = {
  employee: [
    { label: 'Clock in / out', path: '/clock' },
    { label: 'Request attendance correction', path: '/attendance/correct' },
    { label: 'New service request', path: '/m/serviceRequests/new' },
  ],
  housekeeping_staff: [
    { label: 'Open today’s rooms', path: '/hk/rooms' },
    { label: 'Log lost and found', path: '/m/lostFound/new' },
    { label: 'Shift handover', path: '/hk/handover' },
  ],
  facility_technician: [
    { label: 'Scan asset', path: '/fac/scan' },
    { label: 'My work orders', path: '/fac/work' },
    { label: 'Open assigned assets', path: '/m/assets' },
  ],
}

function tabActive(path: string, pathname: string, actorId: string): boolean {
  if (!path) return false
  if (path === '/') return pathname === '/'
  if (actorId === 'employee' && path === '/m/tasks') return pathname.startsWith('/m/tasks') || pathname.startsWith('/m/serviceRequests')
  if (actorId === 'housekeeping_staff' && path === '/hk/rooms') return pathname.startsWith('/hk/')
  if (actorId === 'facility_technician' && path === '/fac/work') return pathname.startsWith('/fac/work')
  if (path === '/me') return pathname === '/me' || pathname === '/profile'
  return pathname.startsWith(path)
}

export function AppShell() {
  const { actor, setActorId, resetDemo, startScenario, revision, cacheReady, forbidden, scenario, storageError } = useActor()
  const { themeMode, setThemeMode, mobilePreview, setMobilePreview } = useUi()
  const { modal } = App.useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const screens = Grid.useBreakpoint()
  const [collapsed, setCollapsed] = useState(false)
  const [actorSwitching, setActorSwitching] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [flowsOpen, setFlowsOpen] = useState(false)
  const [quickOpen, setQuickOpen] = useState(false)
  const [db, setDb] = useState<DemoDb | null>(null)
  const [queued, setQueued] = useState(readOfflineQueue().length)
  const [offline, setOffline] = useState(isOfflineMode())
  useEffect(() => subscribeOffline(() => {
    setQueued(readOfflineQueue().length)
    setOffline(isOfflineMode())
  }), [])
  useEffect(() => {
    readDb().then((result) => {
      if (!result.ok) return
      setDb(result.data)
      ensureBaseline(result.data)
    })
  }, [revision, actor.id])
  if (actorSwitching && location.pathname === '/') setActorSwitching(false)
  const businessId = resolveWorkContext(actor, db ?? undefined).businessId
  const activeModules = db?.collections.businesses.find((row) => row.id === businessId)?.activatedModules
  const folioOn = Boolean(db && (actor.companyId === 'co-harborline' || (Array.isArray(activeModules) && activeModules.map(String).includes('MOD-005'))))
  const session = loadSession()
  const operationalMenu = session?.kind === 'operational'
    ? (actor.permissions.includes('reservations.manage')
      ? [{ key: 'dashboard', label: 'Home', path: '/' }, { key: 'reservations', label: 'Reservation workspace', path: '/reservations' }]
      : [{ key: 'dashboard', label: 'Home', path: '/' }])
    : null
  const items = (operationalMenu ?? MENUS[actor.id]).filter((item) => item.path !== '/folio/charge-types' || folioOn)
  const selected = items.find((item) => item.path !== '/' && location.pathname.startsWith(item.path))?.key ?? (location.pathname === '/' ? 'dashboard' : '')
  const narrow = !screens.lg
  const compactHeader = narrow || !screens.xxl
  const fieldMobile = mobilePreview && isMobileActor(actor.id)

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

  const confirmScenario = (next: 'clean' | 'harborline' | 'harbor') => {
    modal.confirm({
      title: next === 'clean' ? 'Start clean onboarding?' : next === 'harbor' ? 'Start Harbor hotel configuration?' : 'Return to the Harborline demo?',
      content: next === 'clean'
        ? 'This loads only Amina Rahman, the seeded plans, and a draft catalog. The Harborline workspace stays recoverable by returning to that scenario.'
        : next === 'harbor'
          ? 'Labeled Harbor scenario. Nadia Islam is signed in. Harbor Court is not configured yet. River stays empty. Harborline rooms are not loaded.'
          : 'This opens the saved copy of the chosen scenario when one exists. Other scenario drafts stay in this browser. Reset Demo Data clears only the confirmed scenario.',
      okText: next === 'clean' ? 'Start clean onboarding' : next === 'harbor' ? 'Start Harbor' : 'Return to Harborline',
      onOk: () => {
        clearFlowSession()
        startScenario(next)
        navigate(next === 'clean' ? '/m/tenants' : next === 'harbor' ? '/solution' : '/')
      },
    })
  }

  const confirmReset = () => {
    modal.confirm({
      title: 'Reset demo data?',
      content: scenario === 'clean'
        ? 'This restores the clean onboarding scenario only: Amina Rahman, seeded plans, and a draft catalog. Harborline demo data is not loaded.'
        : scenario === 'harbor'
          ? 'This restores the Harbor hotel configuration scenario. Harborline demo data is not loaded.'
          : 'This restores the seeded Harborline workspace and clears changes saved in this browser.',
      okText: 'Reset demo data',
      okButtonProps: { danger: true },
      onOk: () => {
        clearFlowSession()
        resetDemo()
        message.success('Demo data restored')
        navigate('/')
      },
    })
  }

  const actorSelect = (
    <Select
      value={actor.id}
      style={{ minWidth: fieldMobile || narrow ? 132 : 220, maxWidth: narrow ? 148 : undefined }}
      aria-label="Actor"
      onChange={(value) => {
        setActorSwitching(true)
        navigate('/')
        setActorId(value as ActorId)
        message.success(`Switched to ${ACTORS.find((item) => item.id === value)?.title}`)
      }}
      options={[
        ...(actor.id === 'first_admin' || actor.purpose === 'Operational account' ? [{ value: actor.id, label: `${actor.name} · signed in` }] : []),
        ...ACTORS.map((item) => ({
          value: item.id,
          label: `${item.title} · ${item.scope}`,
        })),
      ]}
    />
  )

  const themeToggle = (
    <Button
      icon={themeMode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
      aria-label={themeMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
    >
      {themeMode === 'dark' ? 'Light' : 'Dark'}
    </Button>
  )

  const preferenceControls = (
    <Space wrap>
      {themeToggle}
      <Space size={6}>
        <Switch checked={mobilePreview} onChange={setMobilePreview} aria-label="Mobile View" />
        <Typography.Text className={fieldMobile ? undefined : 'topbar-label'}>Mobile View</Typography.Text>
      </Space>
    </Space>
  )

  const drawers = (
    <>
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} placement="left" keyboard focusable={{ trap: true }} styles={{ body: { padding: 0, background: '#0B2412' } }}>
        <div className="brand"><span className="brand-mark">WZ</span><strong style={{ color: 'white' }}>WorkzenX</strong></div>
        {menu}
      </Drawer>
      <Drawer title="Quick Action" placement="bottom" open={quickOpen} onClose={() => setQuickOpen(false)} size={280} destroyOnHidden keyboard focusable={{ trap: true }} getContainer={() => document.querySelector('.phone-frame') ?? document.body}>
        <Space orientation="vertical" style={{ width: '100%' }}>
          {(QUICK_ACTIONS[actor.id] ?? []).map((action) => (
            <Button
              key={action.path}
              block
              size="large"
              onClick={() => {
                setQuickOpen(false)
                navigate(action.path)
              }}
            >
              {action.label}
            </Button>
          ))}
        </Space>
      </Drawer>
      <TestFlowsDrawer open={flowsOpen} onClose={() => setFlowsOpen(false)} />
    </>
  )

  const access = routeAccess(actor, location.pathname)
  const page = storageError
    ? <Alert type="error" showIcon title="Saved demo data could not be read" description={storageError} action={<Button onClick={() => { restoreBackup(); window.location.reload() }}>Restore kept copy</Button>} />
    : (actorSwitching && location.pathname !== '/') || !cacheReady ? <CardLoading /> : access === 'missing' ? <MissingView /> : access === 'forbidden' ? <ForbiddenView /> : forbidden ? <ForbiddenView detail={forbidden} /> : <Outlet />
  const syncChip = queued || offline ? <Typography.Text className="sync-chip">{offline ? 'Offline' : 'Online'} · {queued} pending</Typography.Text> : null
  const unread = actorHas(actor, 'inbox.view') ? listCached(actor, 'notifications').filter((item) => item.status === 'UNREAD').length : 0
  const inboxLink = actorHas(actor, 'inbox.view') ? (
    <Link to="/inbox" className="inbox-count" aria-label={`Inbox, ${unread} unread`}>
      <span>Inbox{unread ? ` ${unread}` : ''}</span>
    </Link>
  ) : null
  const demoTools = (
    <Dropdown
      trigger={['click']}
      menu={{
        items: [
          { key: 'theme', label: themeMode === 'dark' ? 'Light' : 'Dark', onClick: () => setThemeMode(themeMode === 'dark' ? 'light' : 'dark') },
          { key: 'mobile', label: mobilePreview ? 'Turn off Mobile View' : 'Mobile View', onClick: () => setMobilePreview(!mobilePreview) },
          { key: 'clean', label: 'Start clean onboarding', onClick: () => confirmScenario('clean') },
          { key: 'harbor', label: 'Start Harbor hotel configuration', onClick: () => confirmScenario('harbor') },
          { key: 'harborline', label: 'Return to Harborline demo', onClick: () => confirmScenario('harborline') },
          { key: 'fixture', label: 'Load authorized Harbor operations fixture', onClick: () => {
            const result = loadHarborOperationsFixture(actor)
            if (!result.ok) message.error(result.error.message)
            else message.success(String(result.data.fixtureNote))
          } },
          { key: 'short', label: 'Load management fixture one TWIN correction short', onClick: () => {
            const result = loadHarborShortFixture(actor)
            if (!result.ok) message.error(result.error.message)
            else {
              message.success(result.data.note)
              navigate('/hotel/readiness?filter=failed&focus=capacity')
            }
          } },
          { key: 'configured', label: 'Explore configured Harbor', onClick: () => {
            const result = loadConfiguredHarborFixture(actor)
            if (!result.ok) message.error(result.error.message)
            else message.success(String(result.data.fixtureNote ?? 'Configured Harbor loaded.'))
          } },
          { key: 'attendance-only', label: 'Attendance only', onClick: () => {
            const result = applyAttendanceOnlySelection(actor)
            if (!result.ok) message.error(result.error.message)
            else {
              message.success('Labeled attendance-only selection. Hotel prerequisites do not apply.')
              navigate('/readiness')
            }
          } },
          { key: 'guided', label: 'Guided journey', onClick: () => writeJourney({ mode: 'guided', scenario: 'clean-harbor', step: 0, paused: false, recordId: null }) },
          { key: 'explore', label: 'Explore freely', onClick: () => writeJourney({ mode: 'explore', scenario: 'clean-harbor', step: 0, paused: false, recordId: null }) },
          { key: 'flows', label: 'Test Flows', onClick: () => setFlowsOpen(true) },
          { key: 'inbox', label: 'Simulated invitation inbox', onClick: () => navigate('/platform/invitations') },
          { key: 'signin', label: 'Sign in', onClick: () => navigate('/sign-in') },
          { key: 'download', label: 'Download compiled zip', onClick: () => {
            const link = document.createElement('a')
            link.href = '/workzenx_compiled_app.zip'
            link.download = 'workzenx_compiled_app.zip'
            link.click()
          } },
          { key: 'reset', label: 'Reset Demo Data', danger: true, onClick: confirmReset },
        ],
      }}
    >
      <Button>Demo tools</Button>
    </Dropdown>
  )

  if (fieldMobile) {
    const tabs = FIELD_TABS[actor.id] ?? []
    return (
      <div className="phone-stage">
        <div className="phone-toolbar">
          <Space wrap>
            {actorSelect}
            {preferenceControls}
            {syncChip}
            <Button onClick={() => setFlowsOpen(true)}>Test Flows</Button>
            <WelcomeGuide />
            <Button onClick={() => setFlowsOpen(true)}>Test Flows</Button>
          </Space>
        </div>
        <div className="phone-frame" data-testid="phone-frame">
          <header className="phone-header">
            <strong>WorkzenX</strong>
            <GlobalSearch compact />
            <BusinessSwitcher mobile />
            <span className="actor-chip"><PersonMark name={actor.name} size={24} />{actor.name}</span>
          </header>
          <div className="phone-body">{page}</div>
          <nav className="mobile-tabs" aria-label="Field navigation">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={tab.key !== 'quick' && tabActive(tab.path, location.pathname, actor.id) ? 'active' : undefined}
                onClick={() => {
                  if (tab.key === 'quick') setQuickOpen(true)
                  else navigate(tab.path)
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <QaToolbar />
        {drawers}
      </div>
    )
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {!narrow ? (
        <Sider collapsible collapsed={collapsed} trigger={null} width={232}>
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
              icon={narrow ? <MenuUnfoldOutlined /> : collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              aria-label={narrow ? 'Open navigation' : collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => (narrow ? setMobileOpen(true) : setCollapsed((value) => !value))}
            />
            <div className="actor-switch">
              <Typography.Text className="topbar-label">Actor</Typography.Text>
              {actorSelect}
            </div>
          </Space>
          <div className="topbar-trail">
            {narrow ? null : <BusinessSwitcher />}
            {compactHeader ? themeToggle : preferenceControls}
            <GlobalSearch compact={narrow} />
            {inboxLink}
            {syncChip}
            {demoTools}
            <WelcomeGuide />
            <div className="scope-chip"><PersonMark name={actor.name} size={22} />{actor.name} · {db ? actorScopeLabel(actor, db.collections.sites) : actor.scopeMeaning}</div>
          </div>
        </Header>
        {narrow ? <div className="business-bar"><BusinessSwitcher mobile /></div> : null}
        <Content className="content">
          {mobilePreview && !isMobileActor(actor.id) ? (
            <Alert
              type="info"
              showIcon
              style={{ marginBottom: 12 }}
              title="Mobile View is for Employee, Housekeeping Staff, and Facility Technician. Switch to one of those actors to open the field layout."
            />
          ) : null}
          <GuidedJourney />
          {page}
        </Content>
        <QaToolbar />
      </Layout>
      {drawers}
    </Layout>
  )
}
