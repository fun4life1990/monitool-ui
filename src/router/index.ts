import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

declare module 'vue-router' {
  interface RouteMeta {
    layout?: 'guest' | 'app'
    requiresAuth?: boolean
    guestOnly?: boolean
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/LoginPage.vue'),
    meta: { layout: 'guest', guestOnly: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/pages/RegisterPage.vue'),
    meta: { layout: 'guest', guestOnly: true },
  },
  {
    path: '/',
    redirect: '/domains',
  },
  {
    path: '/domains',
    name: 'domains',
    component: () => import('@/pages/DomainsListPage.vue'),
    meta: { layout: 'app', requiresAuth: true },
  },
  {
    path: String.raw`/domains/:id(\d+)`,
    name: 'domain-detail',
    component: () => import('@/pages/DomainDetailPage.vue'),
    props: route => ({ id: Number(route.params.id) }),
    meta: { layout: 'app', requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(to => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && auth.isAuthenticated) {
    return { path: '/domains' }
  }
  return true
})

export default router
