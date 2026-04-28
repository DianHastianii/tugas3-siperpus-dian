<template>
  <div>
    <!-- NAVBAR -->
    <nav class="navbar">
      <h2>📚 SiPerpus</h2>

      <div class="menu">
        <RouterLink to="/">Beranda</RouterLink>
        <RouterLink to="/katalog">Katalog</RouterLink>
        <RouterLink to="/login">Login</RouterLink>
      </div>
    </nav>

    <!-- ISI HALAMAN -->
    <RouterView />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial;
}

.navbar {
  background: #2d6cdf;
  color: white;
  padding: 15px 30px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu a {
  color: white;
  margin-left: 20px;
  text-decoration: none;
}

.menu a:hover {
  text-decoration: underline;
}
</style>
