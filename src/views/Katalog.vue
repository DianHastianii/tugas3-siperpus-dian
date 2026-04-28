<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6 text-center">📚 Katalog Buku</h1>

    <div class="flex flex-wrap gap-6 justify-center">
      <KartuBuku v-for="buku in books" :key="buku.id" :buku="buku" />
    </div>
  </div>
</template>

<script setup>
import KartuBuku from '@/components/KartuBuku.vue'

const books = [
  { id: 1, judul: 'Laskar Pelangi', penulis: 'Andrea Hirata' },
  { id: 2, judul: 'Bumi', penulis: 'Tere Liye' },
  { id: 3, judul: 'Negeri 5 Menara', penulis: 'Ahmad Fuadi' },
  { id: 4, judul: 'Dilan 1990', penulis: 'Pidi Baiq' },
  { id: 5, judul: 'Hujan', penulis: 'Tere Liye' },
]
</script>
