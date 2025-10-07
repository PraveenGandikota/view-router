<template>
  <div>
    <h1>🔒 Login Page</h1>
    <p>You must "log in" to see the protected user pages.</p>
    <button @click="login">Login Now</button>
  </div>
</template>

<script>
export default {
  methods: {
    login() {
      // In a real app, you would verify a username/password.
      // Here, we just set a fake token to simulate being logged in.
      localStorage.setItem('user-token', '12345-abcde')
      console.log('User has been logged in.')

      // Redirect the user to the dashboard or home page after login.
      this.$router.push({ name: 'Home' })
    },
  },
}
</script>
