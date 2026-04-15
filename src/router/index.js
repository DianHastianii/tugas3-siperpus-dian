import { createRouter, createWebHistory } from 'vue-router'

// Import semua view
import HomeView from '../views/HomeView.vue'
import KatalogView from '../views/KatalogView.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'

// Daftar route
const routes = [
  {
    path: '/',
    component: HomeView,
  },
  {
    path: '/katalog',
    component: KatalogView,
  },
  {
    path: '/login',
    component: LoginView,
  },
  {
    path: '/dashboard',
    component: DashboardView,
  },
]

// Buat router
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
