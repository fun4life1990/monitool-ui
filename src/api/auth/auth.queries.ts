import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed } from 'vue'

import { queryKeys } from '@/api/_shared/query-keys'
import { useAuthStore } from '@/stores/auth'
import { authApi } from './auth.api'

export function useMeQuery() {
  const auth = useAuthStore()
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authApi.me,
    enabled: computed(() => auth.isAuthenticated),
    staleTime: 5 * 60_000,
  })
}

export function useLoginMutation() {
  const auth = useAuthStore()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: data => {
      auth.setSession(data.token, data.user)
      qc.setQueryData(queryKeys.auth.me, data.user)
    },
  })
}

export function useRegisterMutation() {
  const auth = useAuthStore()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: data => {
      auth.setSession(data.token, data.user)
      qc.setQueryData(queryKeys.auth.me, data.user)
    },
  })
}

export function useLogoutMutation() {
  const auth = useAuthStore()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      auth.clear()
      qc.clear()
    },
  })
}
