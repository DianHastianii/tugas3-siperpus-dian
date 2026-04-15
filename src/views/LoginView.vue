<template>
  <div style="text-align: center; margin-top: 50px">
    <h2>Login</h2>

    <!-- INPUT -->
    <input v-model="username" placeholder="Username" /><br /><br />
    <input v-model="password" type="password" placeholder="Password" /><br /><br />

    <!-- BUTTON -->
    <button @click="login">Login</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// STATE
const username = ref('')
const password = ref('')
const router = useRouter()

// FUNCTION LOGIN
function login() {
  if (username.value === 'admin' && password.value === '123') {
    alert('Login berhasil!')
    router.push('/dashboard') // 🔥 pindah ke dashboard
  } else {
    alert('Username atau password salah!')
  }
}
</script>

<style scoped>
input {
  padding: 8px;
  width: 200px;
}

button {
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
}
</style>
