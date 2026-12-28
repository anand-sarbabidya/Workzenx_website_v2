import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Root } from '../Root'
import { resetDb } from '../store/db'

vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts')
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: ReactNode }) => <div style={{ width: 640, height: 280 }}>{children}</div>,
  }
})

describe('demo guide and dashboard drill-downs', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb()
    window.history.pushState({}, '', '/')
  })

  afterEach(() => {
    cleanup()
  })

  it('shows the welcome guide on first visit and keeps it dismissed', async () => {
    const user = userEvent.setup()
    render(<Root />)
    const dialog = await screen.findByRole('dialog')
    expect(dialog).toHaveTextContent('Welcome to WorkzenX')
    expect(dialog).toHaveTextContent('One Platform. Every Operation.')
    expect(within(dialog).getByText(/14 actors/)).toBeInTheDocument()
    expect(within(dialog).getByText(/Test Flows/)).toBeInTheDocument()
    expect(within(dialog).getByText(/Mobile View/)).toBeInTheDocument()
    expect(within(dialog).getByText(/Dev \/ QA/)).toBeInTheDocument()
    expect(within(dialog).getByText(/Reset Demo Data/)).toBeInTheDocument()
    expect(within(dialog).getByText('Download zip').closest('a')).toHaveAttribute('href', '/workzenx_compiled_app.zip')
    await user.click(within(dialog).getByText('Start exploring'))
    expect(localStorage.getItem('workzenx.ui.welcome')).toBe('seen')
    cleanup()
    render(<Root />)
    expect(await screen.findByRole('heading', { name: 'Company Admin dashboard' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps global search closed after it is dismissed', async () => {
    const user = userEvent.setup()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    render(<Root />)
    expect(await screen.findByRole('heading', { name: 'Company Admin dashboard' })).toBeInTheDocument()
    const trigger = screen.getByLabelText('Search records')
    act(() => trigger.focus())
    expect(screen.queryByLabelText('Search query')).not.toBeInTheDocument()
    await user.click(trigger)
    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    act(() => trigger.focus())
    expect(dialog).toHaveClass('ant-zoom-leave')
    await user.keyboard('{Enter}')
    expect(screen.getByRole('dialog')).not.toHaveClass('ant-zoom-leave')
  })

  it('switches the header theme between dark and light', async () => {
    const user = userEvent.setup()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    render(<Root />)
    expect(await screen.findByRole('heading', { name: 'Company Admin dashboard' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toHaveTextContent('Light')
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toHaveTextContent('Dark')
  })

  it('opens the pending approvals list from the dashboard card', async () => {
    const user = userEvent.setup()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    render(<Root />)
    expect(await screen.findByRole('heading', { name: 'Company Admin dashboard' })).toBeInTheDocument()
    await user.click(screen.getByText('Pending approvals'))
    expect(await screen.findByRole('heading', { name: 'Approvals' })).toBeInTheDocument()
    expect(window.location.search).toContain('status=PENDING')
    expect(screen.getByText(/status: PENDING/)).toBeInTheDocument()
  })
})
