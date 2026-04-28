<template>
  <nav class="navbar">
    <h2>📚 SiPerpus</h2>

    <div>
      <RouterLink to="/">Beranda</RouterLink>
      <RouterLink to="/katalog">Katalog</RouterLink>
      <RouterLink to="/login">Login</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: #2d6cdf;
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
}
</style>
