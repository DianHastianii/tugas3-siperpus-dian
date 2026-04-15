<template>
  <div style="text-align: center; margin-top: 50px">
    <h1>Dashboard</h1>
    <p>Selamat datang di SiPerpus 🎉</p>

    <button @click="logout">Logout</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function logout() {
  router.push('/')
}
</script>
