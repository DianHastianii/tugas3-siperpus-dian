import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Katalog from '../views/Katalog.vue'
import Login from '../views/Login.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/katalog', component: Katalog },
  { path: '/login', component: Login },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
