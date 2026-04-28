<template>
  <div class="detail">
    <h1>📖 Detail Buku</h1>

    <p><b>ID Buku:</b> {{ id }}</p>

    <button @click="$router.back()">Kembali</button>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id
</script>

<style scoped>
.detail {
  padding: 20px;
}

button {
  margin-top: 20px;
  padding: 10px;
}
</style>
