import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/public/LoginView.vue'
import ReportsView from '@/views/private/reports/ReportsView.vue'
import { JwtInterceptor } from '@/components/core/interceptors/jwt.interceptor'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { requiresAuth: false },
    },
    {
      path: '/private/reports',
      name: 'reports',
      component: ReportsView,
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const requiresAuth = to.meta.requiresAuth
  const hasToken = JwtInterceptor.hasToken() && !JwtInterceptor.isTokenExpired()

  if (requiresAuth && !hasToken) {
    next({ name: 'login' })
  } else if (to.name === 'login' && hasToken) {
    next({ name: 'reports' })
  } else {
    next()
  }
})

export default router
