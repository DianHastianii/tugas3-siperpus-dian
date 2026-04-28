<template>
  <div class="container">
    <h1 class="title">📚 SiPerpus</h1>
    <p class="subtitle">Daftar Buku Tersedia</p>

    <div class="grid">
      <div class="card" v-for="(buku, index) in books" :key="index">
        <h3>{{ buku.judul }}</h3>
        <p><strong>Penulis:</strong> {{ buku.penulis }}</p>
        <p><strong>Tahun:</strong> {{ buku.tahun }}</p>
        <button class="btn">Detail</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      books: [
        { judul: 'Laskar Pelangi', penulis: 'Andrea Hirata', tahun: 2005 },
        { judul: 'Bumi', penulis: 'Tere Liye', tahun: 2014 },
        { judul: 'Dilan 1990', penulis: 'Pidi Baiq', tahun: 2014 },
        { judul: 'Harry Potter', penulis: 'J.K. Rowling', tahun: 1997 },
      ],
    }
  },
}
</script>

<style scoped>
.container {
  padding: 20px;
  text-align: center;
}

.title {
  font-size: 28px;
  font-weight: bold;
}

.subtitle {
  margin-bottom: 20px;
  color: #666;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: left;
}

.card h3 {
  margin-bottom: 10px;
}

.btn {
  margin-top: 10px;
  padding: 6px 12px;
  border: none;
  background: #4f46e5;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.btn:hover {
  background: #3730a3;
}
</style>
