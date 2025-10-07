<template>
  <div class="user-layout">
    <h2>👤 User Area (ID: {{ userId }})</h2>
    <p>This is the main layout for a specific user.</p>

    <nav class="user-nav">
      <router-link :to="{ name: 'UserProfile', params: { id: userId } }">View Profile</router-link>
      |
      <router-link :to="{ name: 'UserPosts', params: { id: userId } }">View Posts</router-link>
    </nav>

    <div class="user-content">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    // Get the dynamic 'id' parameter from the URL
    userId() {
      return this.$route.params.id
    },
  },
  watch: {
    // Watch for changes in the route parameters
    '$route.params.id'(newId, oldId) {
      console.log(`User ID changed from ${oldId} to ${newId}`)
      // You can fetch new user data here if needed
    },
  },
}
</script>

<style>
.user-layout {
  background-color: #eef7ff;
  padding: 20px;
  border-radius: 8px;
}
.user-nav {
  margin: 15px 0;
  padding-bottom: 15px;
  border-bottom: 1px solid #ccc;
}
.user-content {
  background-color: white;
  padding: 15px;
  border-radius: 5px;
}
</style>
