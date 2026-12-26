import { useLiveQuery } from './useLiveQuery'
import type { ApiResult } from '../types/domain'

export function useApiResult<T>(loader: () => Promise<ApiResult<T>>, deps: unknown[]) {
  const query = useLiveQuery(loader, deps)
  return {
    loading: query.loading || (!query.data && !query.error),
    error: query.error ?? (query.data && !query.data.ok ? query.data.error.message : null),
    status: query.data && !query.data.ok ? query.data.error.status : null,
    data: query.data?.ok ? query.data.data : null,
  }
}
