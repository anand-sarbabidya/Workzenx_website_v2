import { useEffect, useState } from 'react'

export function useLiveQuery<T>(loader: () => Promise<T>, deps: unknown[]): { loading: boolean; data: T | null; error: string | null } {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    loader()
      .then((value) => {
        if (cancelled) return
        setData(value)
        setError(null)
        setLoading(false)
      })
      .catch((reason: unknown) => {
        if (cancelled) return
        setError(reason instanceof Error ? reason.message : 'The request failed.')
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
    // The caller owns the dependency list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { loading, data, error }
}
