import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../pages/LoginPage.vue'),
    meta: { requiresAuth: false, hideForAuth: true }
  },
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('../pages/DashboardPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/users',
        name: 'users',
        component: () => import('../pages/users/UsersListPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/users/create',
        name: 'users-create',
        component: () => import('../pages/users/UserCreatePage.vue'),
        meta: { requiresAuth: true, requiresAdmin: true }
      },
      {
        path: '/users/:id',
        name: 'users-view',
        component: () => import('../pages/users/UserViewPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/users/:id/edit',
        name: 'users-edit',
        component: () => import('../pages/users/UserEditPage.vue'),
        meta: { requiresAuth: true, requiresAdmin: true }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth
  const hideForAuth = to.meta.hideForAuth
  const requiresAdmin = to.meta.requiresAdmin

  // If the route requires authentication and user is not authenticated
  if (requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login' })
    return
  }

  // If the route should be hidden for authenticated users (like login page)
  if (hideForAuth && authStore.isAuthenticated) {
    next({ name: 'dashboard' })
    return
  }

  // If the route requires admin role and user is not admin
  if (requiresAdmin && !authStore.isAdmin) {
    next({ name: 'dashboard' })
    return
  }

  next()
})

export default router

