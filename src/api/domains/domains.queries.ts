import type { UpdateDomainRequestDto } from './dto/requests/update-domain-request.dto'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, type MaybeRefOrGetter, toValue } from 'vue'
import { queryKeys } from '@/api/_shared/query-keys'
import { domainsApi } from './domains.api'

export function useDomainsQuery(page: MaybeRefOrGetter<number>) {
  return useQuery({
    queryKey: computed(() => queryKeys.domains.list(page)),
    queryFn: () => domainsApi.list({ page: toValue(page) }),
    placeholderData: prev => prev,
  })
}

export function useDomainQuery(id: MaybeRefOrGetter<number | null | undefined>) {
  return useQuery({
    queryKey: computed(() => queryKeys.domains.detail(toValue(id) ?? 0)),
    queryFn: () => domainsApi.get(toValue(id)!),
    enabled: computed(() => !!toValue(id)),
  })
}

export function useCreateDomainMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: domainsApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.domains.all }),
  })
}

export function useUpdateDomainMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, body }: { id: number, body: UpdateDomainRequestDto }) =>
      domainsApi.update(id, body),
    onSuccess: domain => {
      qc.setQueryData(queryKeys.domains.detail(domain.id), domain)
      qc.invalidateQueries({ queryKey: queryKeys.domains.lists() })
    },
  })
}

export function useDeleteDomainMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: domainsApi.delete,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.domains.all }),
  })
}
