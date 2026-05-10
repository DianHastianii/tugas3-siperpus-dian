<template>
  <div class="flex">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Content -->
    <div class="flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 class="text-3xl font-bold mb-2">Dashboard SiPerpus</h1>

      <p class="mb-6">Selamat datang, {{ user?.name || 'User' }}</p>

      <!-- Tombol Tambah Buku -->
      <div class="mb-4">
        <button
          v-if="isLoggedIn"
          @click="showForm = !showForm"
          class="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Tambah Buku
        </button>
      </div>

      <!-- FORM TAMBAH -->
      <div v-if="showForm" class="bg-white p-4 rounded shadow mb-6">
        <input v-model="newBook.title" placeholder="Judul Buku" class="border p-2 w-full mb-2" />

        <input v-model="newBook.author" placeholder="Penulis" class="border p-2 w-full mb-2" />

        <button @click="addBook" class="bg-green-500 text-white px-4 py-2 rounded">Simpan</button>
      </div>

      <!-- LIST BUKU -->
      <div class="grid gap-4">
        <div
          v-for="(book, index) in books"
          :key="index"
          class="bg-white p-4 rounded shadow flex justify-between"
        >
          <div>
            <h2 class="font-bold">{{ book.title }}</h2>
            <p class="text-sm text-gray-600">{{ book.author }}</p>
          </div>

          <!-- HAPUS -->
          <button
            v-if="isLoggedIn"
            @click="deleteBook(index)"
            class="bg-red-500 text-white px-3 py-1 rounded"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Sidebar from '@/components/Sidebar.vue'

/* ===== USER DUMMY (BIAR TOMBOL MUNCUL DULU) ===== */
const user = ref({
  name: 'Dian',
})

const isLoggedIn = computed(() => !!user.value)

/* ===== DATA BUKU ===== */
const books = ref([
  { title: 'Laskar Pelangi', author: 'Andrea Hirata' },
  { title: 'Bumi', author: 'Tere Liye' },
])

/* ===== FORM ===== */
const showForm = ref(false)

const newBook = ref({
  title: '',
  author: '',
})

/* ===== FUNCTION TAMBAH ===== */
function addBook() {
  if (!newBook.value.title || !newBook.value.author) return

  books.value.push({
    title: newBook.value.title,
    author: newBook.value.author,
  })

  newBook.value.title = ''
  newBook.value.author = ''
  showForm.value = false
}

/* ===== DELETE ===== */
function deleteBook(index) {
  books.value.splice(index, 1)
}
</script>
