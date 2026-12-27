export type JourneyMode = 'guided' | 'explore'

export type JourneyState = {
  mode: JourneyMode
  scenario: string
  step: number
  paused: boolean
  recordId: string | null
}

const KEY = 'workzenx.demo.journey'

export function readJourney(): JourneyState {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(KEY) || '') as JourneyState
    if (parsed && (parsed.mode === 'guided' || parsed.mode === 'explore')) return parsed
  } catch {
    /* start fresh */
  }
  return { mode: 'explore', scenario: 'clean-harbor', step: 0, paused: false, recordId: null }
}

export function writeJourney(state: JourneyState): void {
  sessionStorage.setItem(KEY, JSON.stringify(state))
}

export function rememberJourneyRecord(recordId: string | null): void {
  const current = readJourney()
  writeJourney({ ...current, recordId })
}

const VIEW_KEY = 'workzenx.demo.readinessViews'

export function recordReadinessView(scenario: string, businessId: string): void {
  const current = readReadinessViews()
  current[`${scenario}:${businessId}`] = new Date().toISOString()
  localStorage.setItem(VIEW_KEY, JSON.stringify(current))
}

export function readReadinessViews(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(VIEW_KEY) || '{}') as Record<string, string>
  } catch {
    return {}
  }
}

export function readinessViewed(scenario: string, businessId: string): boolean {
  return Boolean(readReadinessViews()[`${scenario}:${businessId}`])
}
