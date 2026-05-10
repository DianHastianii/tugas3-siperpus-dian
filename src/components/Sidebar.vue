<template>
  <div class="w-64 min-h-screen bg-gray-800 text-white p-5">
    <h1 class="text-2xl font-bold mb-8">SiPerpus</h1>

    <nav class="flex flex-col gap-4">
      <RouterLink to="/dashboard" class="hover:bg-gray-700 p-3 rounded"> Dashboard </RouterLink>

      <RouterLink to="/katalog" class="hover:bg-gray-700 p-3 rounded"> Katalog Buku </RouterLink>

      <button @click="logout" class="bg-red-500 p-3 rounded mt-5">Logout</button>
    </nav>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>
