<template>
  <div class="home">
    <h1>Selamat Datang di SiPerpus 📚</h1>
    <p>Aplikasi perpustakaan digital sederhana</p>

    <div class="buttons">
      <RouterLink to="/katalog">
        <button>Lihat Katalog</button>
      </RouterLink>

      <RouterLink to="/login">
        <button class="outline">Login</button>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.home {
  text-align: center;
  margin-top: 50px;
}

button {
  padding: 10px 15px;
  margin: 10px;
  border: none;
  background: #2d6cdf;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.outline {
  background: white;
  border: 1px solid #2d6cdf;
  color: #2d6cdf;
}
</style>
