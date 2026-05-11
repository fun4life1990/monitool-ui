import axios from 'axios'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use(config => {
  const auth = useAuthStore()
  if (auth.token) {
    config.headers.set('Authorization', `Bearer ${auth.token}`)
  }
  config.headers.set('Accept', 'application/json')
  return config
})

api.interceptors.response.use(
  response => response,
  async error => {
    const status = error?.response?.status
    if (status === 401) {
      const auth = useAuthStore()
      auth.clear()
      if (router.currentRoute.value.meta.requiresAuth) {
        await router.push({ path: '/login', query: { redirect: router.currentRoute.value.fullPath } })
      }
    }
    throw error;
  },
)
