<template>
  <div class="katalog">
    <h1>📚 Katalog Buku</h1>

    <div class="list">
      <div class="card" v-for="buku in books" :key="buku.id">
        <h3>{{ buku.judul }}</h3>
        <p>{{ buku.penulis }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      books: [
        { id: 1, judul: 'Laskar Pelangi', penulis: 'Andrea Hirata' },
        { id: 2, judul: 'Bumi', penulis: 'Tere Liye' },
        { id: 3, judul: 'Negeri 5 Menara', penulis: 'Ahmad Fuadi' },
        { id: 4, judul: 'Dilan 1990', penulis: 'Pidi Baiq' },
        { id: 5, judul: 'Ayat-Ayat Cinta', penulis: 'Habiburrahman El Shirazy' },
        { id: 6, judul: 'Perahu Kertas', penulis: 'Dee Lestari' },
        { id: 7, judul: 'Rectoverso', penulis: 'Dee Lestari' },
        { id: 8, judul: 'Supernova', penulis: 'Dee Lestari' },
        { id: 9, judul: 'Hujan', penulis: 'Tere Liye' },
        { id: 10, judul: 'Rindu', penulis: 'Tere Liye' },
        { id: 11, judul: 'Pulang', penulis: 'Tere Liye' },
        { id: 12, judul: 'Pergi', penulis: 'Tere Liye' },
        { id: 13, judul: 'Harry Potter', penulis: 'J.K. Rowling' },
        { id: 14, judul: 'The Hobbit', penulis: 'J.R.R. Tolkien' },
        { id: 15, judul: 'The Lord of the Rings', penulis: 'J.R.R. Tolkien' },
        { id: 16, judul: 'To Kill a Mockingbird', penulis: 'Harper Lee' },
        { id: 17, judul: '1984', penulis: 'George Orwell' },
        { id: 18, judul: 'The Great Gatsby', penulis: 'F. Scott Fitzgerald' },
        { id: 19, judul: 'Matahari', penulis: 'Tere Liye' },
        { id: 20, judul: 'Bulan', penulis: 'Tere Liye' },
      ],
    }
  },
}
</script>

<style scoped>
.katalog {
  padding: 20px;
}

.list {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.card {
  border: 1px solid #ddd;
  padding: 15px;
  width: 200px;
  border-radius: 10px;
  background: #f9f9f9;
  text-align: center;
  transition: 0.3s;
}

.card:hover {
  transform: scale(1.05);
  background: #eef4ff;
}
</style>
