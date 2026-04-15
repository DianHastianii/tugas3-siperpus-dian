<template>
  <div class="home">
    <!-- HERO -->
    <section class="hero">
      <h1 class="title">📚 SiPerpus</h1>
      <h2 class="subtitle">Sistem Informasi Perpustakaan Digital</h2>
      <p class="desc">
        Kelola koleksi buku, anggota, dan peminjaman dalam satu platform modern berbasis Vue.js 3.
      </p>

      <div class="buttons">
        <button class="btn primary">Jelajahi Katalog</button>
        <button class="btn outline">Masuk Akun</button>
      </div>
    </section>

    <!-- STATISTIK -->
    <section class="stats">
      <h2>Statistik Koleksi</h2>
      <p class="sub">Data perpustakaan saat ini</p>

      <div class="cards">
        <div class="card">
          <h3>📚</h3>
          <p class="number">1247</p>
          <p>Total Buku</p>
        </div>

        <div class="card">
          <h3>👥</h3>
          <p class="number">328</p>
          <p>Anggota Aktif</p>
        </div>

        <div class="card">
          <h3>📥</h3>
          <p class="number">89</p>
          <p>Dipinjam</p>
        </div>

        <div class="card">
          <h3>✅</h3>
          <p class="number">1158</p>
          <p>Buku Tersedia</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup></script>

<style scoped>
.home {
  text-align: center;
}

/* HERO */
.hero {
  margin-top: 40px;
}

.title {
  font-size: 40px;
  font-weight: bold;
}

.subtitle {
  color: #2563eb;
  margin-top: 10px;
}

.desc {
  margin: 10px 0 20px;
  color: #555;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.btn {
  padding: 10px 18px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.primary {
  background: #2563eb;
  color: white;
}

.outline {
  border: 1px solid #2563eb;
  background: transparent;
  color: #2563eb;
}

/* STATISTIK */
.stats {
  margin-top: 50px;
}

.sub {
  color: #777;
  margin-bottom: 20px;
}

.cards {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.card {
  width: 150px;
  padding: 20px;
  border-radius: 10px;
  background: white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.number {
  font-size: 24px;
  font-weight: bold;
  margin: 10px 0;
}
</style>
