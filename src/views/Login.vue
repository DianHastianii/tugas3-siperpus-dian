<template>
  <div class="login">
    <h1>Login</h1>

    <input v-model="username" placeholder="Username" />
    <input v-model="password" type="password" placeholder="Password" />

    <button @click="login">Masuk</button>

    <p v-if="error" style="color: red">{{ error }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      error: '',
    }
  },
  methods: {
    login() {
      if (this.username === 'admin' && this.password === '123') {
        alert('Login berhasil!')
        this.$router.push('/')
      } else {
        this.error = 'Username atau password salah!'
      }
    },
  },
}
</script>

<style scoped>
.login {
  text-align: center;
  margin-top: 50px;
}

input {
  display: block;
  margin: 10px auto;
  padding: 10px;
  width: 200px;
}

button {
  padding: 10px 15px;
  background: #2d6cdf;
  color: white;
  border: none;
  border-radius: 6px;
}
</style>
