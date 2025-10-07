<template>
  <div class="app-container">
    <nav class="main-nav">
      <router-link to="/">Home</router-link> | <router-link to="/about">About</router-link> |
      <router-link to="/user/123">User 123</router-link> |
      <router-link to="/user/456">User 456</router-link>

      <button @click="handleAuth" class="auth-button">
        {{ isLoggedIn ? 'Logout' : 'Login' }}
      </button>
    </nav>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isLoggedIn: false,
    }
  },
  methods: {
    handleAuth() {
      if (this.isLoggedIn) {
        // Logout logic
        localStorage.removeItem('user-token')
        this.isLoggedIn = false
        // Redirect to home after logout
        this.$router.push({ name: 'Home' })
      } else {
        // Redirect to login page
        this.$router.push({ name: 'Login' })
      }
    },
    updateAuthStatus() {
      this.isLoggedIn = !!localStorage.getItem('user-token')
    },
  },
  // Check auth status when the component is created
  created() {
    this.updateAuthStatus()
    // Watch for route changes to update the button text if user logs in/out on another page
    this.$router.afterEach(() => {
      this.updateAuthStatus()
    })
  },
}
</script>

<style>
/* Add some basic styling for clarity */
body {
  font-family: sans-serif;
  margin: 0;
}
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.main-nav {
  background-color: #f4f4f4;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}
.main-nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
}
.main-nav a.router-link-exact-active {
  color: #42b983;
}
.auth-button {
  margin-left: auto;
  padding: 8px 12px;
  border: none;
  background-color: #42b983;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}
.content {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
}
</style>
