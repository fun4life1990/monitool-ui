import type { UserDto } from '@/api/auth/dto/responses/user.dto'
import { useLocalStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const token = useLocalStorage<string | null>('monitool.token', null)
  const user = ref<UserDto | null>(null)
  const isAuthenticated = computed(() => !!token.value)

  function setSession(newToken: string, newUser: UserDto) {
    token.value = newToken
    user.value = newUser
  }

  function setUser(newUser: UserDto | null) {
    user.value = newUser
  }

  function clear() {
    token.value = null
    user.value = null
  }

  return { token, user, isAuthenticated, setSession, setUser, clear }
})
