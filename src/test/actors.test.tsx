import { cleanup, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ACTORS } from '../auth/actors'
import { Root } from '../Root'
import { MENUS } from '../nav/menus'
import { resetDb } from '../store/db'

vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts')
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: ReactNode }) => <div style={{ width: 640, height: 280 }}>{children}</div>,
  }
})

describe('actor dashboards and sidebars', () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    sessionStorage.clear()
    resetDb()
    window.history.pushState({}, '', '/')
  })

  afterEach(() => {
    cleanup()
  })

  it.each(ACTORS.map((actor) => [actor.id, actor.title] as const))('renders %s without a runtime error', async (actorId, title) => {
    const errors: string[] = []
    const spy = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args.map(String).join(' '))
    })
    localStorage.setItem('workzenx.demo.actor', actorId)
    render(<Root />)
    const heading = actorId === 'employee' ? 'My Day' : `${title} dashboard`
    expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument()
    for (const item of MENUS[actorId]) {
      expect(screen.getAllByText(item.label).length).toBeGreaterThan(0)
    }
    expect(errors.filter((line) => !line.includes('width(0)') && !line.includes('height(0)'))).toEqual([])
    spy.mockRestore()
  })
})
