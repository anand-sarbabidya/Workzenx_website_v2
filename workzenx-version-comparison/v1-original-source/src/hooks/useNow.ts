import { useState } from 'react'

export function useNowIso(): string {
  const [now] = useState(() => new Date().toISOString())
  return now
}
