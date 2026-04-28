import { createRouter, createWebHistory } from 'vue-router'

// Import semua halaman
import Home from '../views/Home.vue'
import Katalog from '../views/Katalog.vue'
import Login from '../views/Login.vue'
import Detail from '../views/Detail.vue'

const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/katalog',
    component: Katalog,
  },
  {
    path: '/login',
    component: Login,
  },
  {
    path: '/detail/:id',
    component: Detail,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
