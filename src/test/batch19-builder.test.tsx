import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Root } from '../Root'
import { loadDb, resetDb } from '../store/db'

describe('solution builder review after activation', () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    sessionStorage.clear()
    resetDb()
    window.history.pushState({}, '', '/solution')
  })

  afterEach(() => {
    cleanup()
  })

  it('keeps the review step open after a confirmed attendance deactivation', async () => {
    const user = userEvent.setup()
    render(<Root />)
    expect(await screen.findByRole('heading', { name: /Solution builder/ })).toBeInTheDocument()
    for (let index = 0; index < 4; index += 1) {
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    expect(await screen.findByText('Step 5 of 5')).toBeInTheDocument()
    const card = (await screen.findByText(/MOD-031 · Attendance/)).closest('.ant-card')
    expect(card).toBeTruthy()
    await user.click(within(card as HTMLElement).getByRole('button', { name: 'Deactivate' }))
    await user.click(await screen.findByRole('button', { name: 'Confirm deactivation' }))
    expect(await screen.findByText('MOD-031 is Inactive.')).toBeInTheDocument()
    expect(screen.getByText('Step 5 of 5')).toBeInTheDocument()
    expect(screen.getByText(/MOD-031 · Attendance/)).toBeInTheDocument()
    const business = loadDb().collections.businesses.find((row) => row.companyId === 'co-harborline')
    expect(Array.isArray(business?.activatedModules) ? business.activatedModules.map(String) : []).not.toContain('MOD-031')
  })
})
