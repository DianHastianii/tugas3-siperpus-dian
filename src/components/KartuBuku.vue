<template>
  <div class="bg-white shadow-md rounded-xl p-4 w-56 hover:scale-105 transition">
    <h3 class="text-lg font-bold text-gray-800 mb-2">
      {{ buku.judul }}
    </h3>

    <p class="text-sm text-gray-600 mb-4">
      {{ buku.penulis }}
    </p>

    <button
      @click="keDetail"
      class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 w-full"
    >
      Detail
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  buku: Object,
})

const router = useRouter()

function keDetail() {
  router.push(`/detail/${props.buku.id}`)
}
</script>
