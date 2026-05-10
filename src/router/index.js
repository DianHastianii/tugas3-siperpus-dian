import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/Home.vue'
import KatalogView from '../views/Katalog.vue'
import DetailBukuView from '../views/Detail.vue'
import LoginView from '../views/Login.vue'
import DashboardView from '../views/DashboardView.vue'
import NotFound from '../views/NotFound.vue'

import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },

  {
    path: '/katalog',
    name: 'katalog',
    component: KatalogView,
  },

  {
    path: '/katalog/:id',
    name: 'detail-buku',
    component: DetailBukuView,
  },

  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },

  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router
