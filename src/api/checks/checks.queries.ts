import { useQuery } from '@tanstack/vue-query'
import { computed, type MaybeRefOrGetter, toValue } from 'vue'

import { queryKeys } from '@/api/_shared/query-keys'
import { checksApi } from './checks.api'

export function useDomainChecksQuery(
  domainId: MaybeRefOrGetter<number | null | undefined>,
  page: MaybeRefOrGetter<number>,
) {
  return useQuery({
    queryKey: computed(() => queryKeys.checks.list(toValue(domainId) ?? 0, page)),
    queryFn: () => checksApi.listForDomain(toValue(domainId)!, { page: toValue(page) }),
    enabled: computed(() => !!toValue(domainId)),
    placeholderData: prev => prev,
  })
}
