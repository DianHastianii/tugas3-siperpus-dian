<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-xl shadow-md w-96">
      <h1 class="text-2xl font-bold mb-6 text-center">Login SiPerpus</h1>

      <form @submit.prevent="handleLogin">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="w-full border p-3 rounded mb-4"
        />

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full border p-3 rounded mb-4"
        />

        <button class="w-full bg-blue-600 text-white py-3 rounded">Login</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')

function handleLogin() {
  if (email.value === 'admin@siperpus.id' && password.value === 'admin123') {
    authStore.login({
      name: 'Admin',
      email: email.value,
    })

    router.push('/dashboard')
  } else {
    alert('Email atau password salah')
  }
}
</script>
