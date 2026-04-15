<!-- src/views/KatalogView.vue -->
<template>
  <div class="katalog-page">
    <div class="page-header">
      <h1>Katalog Buku</h1>
      <p>{{ infoHasil }}</p>
    </div>

    <div class="toolbar">
      <div class="search-wrap">
        <input
          v-model.trim="kataCari"
          type="text"
          placeholder="Cari judul atau penulis..."
          class="input-search"
          @keyup.escape="kataCari = ''"
        />
        <button v-if="kataCari" class="btn-clear" @click="kataCari = ''">✕</button>
      </div>

      <select v-model="filterKategori" class="select-filter">
        <option value="">Semua Kategori</option>
        <option v-for="kat in daftarKategori" :key="kat" :value="kat">
          {{ kat }}
        </option>
      </select>

      <div class="filter-status">
        <button
          v-for="s in statusOptions"
          :key="s.value"
          :class="['btn-status', { aktif: filterStatus === s.value }]"
          @click="filterStatus = s.value"
        >
          {{ s.label }}
        </button>
      </div>
    </div>

    <!-- LOADING -->
    <div v-if="isLoading" class="grid-buku">
      <div v-for="n in 8" :key="n" class="skeleton-kartu"></div>
    </div>

    <!-- KOSONG -->
    <div v-else-if="bukuTerfilter.length === 0" class="state-kosong">
      <p>📭 Tidak ada buku yang cocok dengan pencarian Anda.</p>
      <button @click="resetFilter" class="btn-reset">Reset Filter</button>
    </div>

    <!-- DATA -->
    <div v-else class="grid-buku">
      <div
        v-for="buku in bukuTerfilter"
        :key="buku.id"
        :class="['kartu-buku', { 'kartu-dipinjam': !buku.tersedia }]"
      >
        <h3 class="judul">{{ buku.judul }}</h3>
        <p class="penulis">{{ buku.penulis }}</p>

        <div class="kartu-meta">
          <span class="badge-kategori">{{ buku.kategori }}</span>
          <span class="badge-status" :class="buku.tersedia ? 'tersedia' : 'dipinjam'">
            {{ buku.tersedia ? 'Tersedia' : 'Dipinjam' }}
          </span>
        </div>

        <p class="tahun">{{ buku.tahun }} • {{ buku.penerbit }}</p>

        <div class="kartu-actions">
          <button class="btn-detail" @click="lihatDetail(buku)">Detail</button>
          <button v-if="buku.tersedia" class="btn-pinjam" @click="pinjamBuku(buku.id)">
            Pinjam
          </button>
        </div>
      </div>
    </div>

    <button class="btn-filter-toggle" @click="panelFilterTerbuka = !panelFilterTerbuka">
      {{ panelFilterTerbuka ? 'Sembunyikan' : 'Tampilkan' }} Filter Lanjutan
    </button>

    <div v-show="panelFilterTerbuka" class="panel-filter-lanjutan">
      <h4>Filter Lanjutan</h4>
      <label>Tahun dari:</label>
      <input v-model.number="filterTahunDari" type="number" placeholder="2000" />

      <label>Tahun sampai:</label>
      <input v-model.number="filterTahunSampai" type="number" :placeholder="tahunSekarang" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

const kataCari = ref('')
const filterKategori = ref('')
const filterStatus = ref('semua')
const filterTahunDari = ref(null)
const filterTahunSampai = ref(null)
const panelFilterTerbuka = ref(false)
const isLoading = ref(true) // 🔥 DIUBAH BIAR ADA LOADING
const tahunSekarang = new Date().getFullYear()

const statusOptions = [
  { label: 'Semua', value: 'semua' },
  { label: 'Tersedia', value: 'tersedia' },
  { label: 'Dipinjam', value: 'dipinjam' },
]

const daftarBuku = ref([
  {
    id: 1,
    judul: 'Clean Code',
    penulis: 'Robert C. Martin',
    kategori: 'Teknologi',
    penerbit: 'Prentice Hall',
    tahun: 2008,
    tersedia: true,
  },
  {
    id: 2,
    judul: 'Vue.js 3 for Beginners',
    penulis: 'Simone Cuomo',
    kategori: 'Teknologi',
    penerbit: 'Packt',
    tahun: 2024,
    tersedia: false,
  },
  {
    id: 3,
    judul: 'Learning Vue',
    penulis: 'Maya Shavin',
    kategori: 'Teknologi',
    penerbit: "O'Reilly",
    tahun: 2024,
    tersedia: true,
  },
  {
    id: 4,
    judul: 'Bumi',
    penulis: 'Tere Liye',
    kategori: 'Fiksi',
    penerbit: 'Gramedia',
    tahun: 2014,
    tersedia: true,
  },
  {
    id: 5,
    judul: 'Sapiens',
    penulis: 'Yuval Noah Harari',
    kategori: 'Sejarah',
    penerbit: 'Harper',
    tahun: 2011,
    tersedia: false,
  },
  {
    id: 6,
    judul: 'Atomic Habits',
    penulis: 'James Clear',
    kategori: 'Bisnis',
    penerbit: 'Avery',
    tahun: 2018,
    tersedia: true,
  },
  {
    id: 7,
    judul: 'The Pragmatic Programmer',
    penulis: 'David Thomas',
    kategori: 'Teknologi',
    penerbit: 'Addison-Wesley',
    tahun: 1999,
    tersedia: true,
  },
  {
    id: 8,
    judul: 'Laskar Pelangi',
    penulis: 'Andrea Hirata',
    kategori: 'Fiksi',
    penerbit: 'Bentang',
    tahun: 2005,
    tersedia: false,
  },
])

const daftarKategori = computed(() => [...new Set(daftarBuku.value.map((b) => b.kategori))].sort())

const bukuTerfilter = computed(() => {
  return daftarBuku.value.filter((buku) => {
    const q = kataCari.value.toLowerCase()

    const cocokCari =
      !q || buku.judul.toLowerCase().includes(q) || buku.penulis.toLowerCase().includes(q)

    const cocokKategori = !filterKategori.value || buku.kategori === filterKategori.value

    const cocokStatus =
      filterStatus.value === 'semua' ||
      (filterStatus.value === 'tersedia' && buku.tersedia) ||
      (filterStatus.value === 'dipinjam' && !buku.tersedia)

    const cocokTahun =
      (!filterTahunDari.value || buku.tahun >= filterTahunDari.value) &&
      (!filterTahunSampai.value || buku.tahun <= filterTahunSampai.value)

    return cocokCari && cocokKategori && cocokStatus && cocokTahun
  })
})

const infoHasil = computed(() => {
  const total = daftarBuku.value.length
  const terfilter = bukuTerfilter.value.length

  if (kataCari.value || filterKategori.value || filterStatus.value !== 'semua') {
    return `Menampilkan ${terfilter} dari ${total} buku`
  }
  return `Total ${total} buku dalam koleksi`
})

function resetFilter() {
  kataCari.value = ''
  filterKategori.value = ''
  filterStatus.value = 'semua'
  filterTahunDari.value = null
  filterTahunSampai.value = null
}

function lihatDetail(buku) {
  alert(`Judul: ${buku.judul}\nPenulis: ${buku.penulis}\nTahun: ${buku.tahun}`)
}

function pinjamBuku(id) {
  const buku = daftarBuku.value.find((b) => b.id === id)
  if (buku && buku.tersedia) {
    buku.tersedia = false
    alert(`Buku "${buku.judul}" berhasil dipinjam!`)
  }
}

// 🔥 TAMBAHAN WAJIB BIAR TIDAK KOSONG
onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 500)
})

// 🔥 BONUS DEBUG
watch(kataCari, (val) => {
  console.log('Mencari:', val)
})
</script>
