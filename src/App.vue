<template>
  <div>
    <nav class="navbar">
      <h2>SiPerpus</h2>

      <div class="menu">
        <router-link to="/" class="nav-btn">Beranda</router-link>
        <router-link to="/katalog" class="nav-btn">Katalog</router-link>
        <router-link to="/login" class="nav-btn">Masuk Akun</router-link>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background: #eee;
}

.menu a {
  margin-left: 10px;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 8px;
}

.nav-btn {
  background: #3b82f6;
  color: white;
}
</style>
