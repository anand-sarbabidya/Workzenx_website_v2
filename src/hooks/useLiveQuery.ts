import { useEffect, useState } from 'react'

export function useLiveQuery<T>(loader: () => Promise<T>, deps: unknown[]): { loading: boolean; data: T | null; error: string | null } {
  const key = JSON.stringify(deps)
  const [state, setState] = useState<{ key: string; data: T | null; error: string | null }>({ key: '', data: null, error: null })

  useEffect(() => {
    let cancelled = false
    loader()
      .then((value) => {
        if (cancelled) return
        setState({ key, data: value, error: null })
      })
      .catch((reason: unknown) => {
        if (cancelled) return
        setState({ key, data: null, error: reason instanceof Error ? reason.message : 'The request failed.' })
      })
    return () => {
      cancelled = true
    }
    // The caller owns the dependency list. `key` serializes it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const settled = state.key === key
  return {
    loading: !settled,
    data: settled ? state.data : null,
    error: settled ? state.error : null,
  }
}
