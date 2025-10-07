// import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [
//     {
//       path: '/',
//       name: 'home',
//       component: HomeView,
//     },
//     {
//       path: '/about',
//       name: 'about',
//       // route level code-splitting
//       // this generates a separate chunk (About.[hash].js) for this route
//       // which is lazy-loaded when the route is visited.
//       component: () => import('../views/AboutView.vue'),
//     },
//   ],
// })

// export default router

// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'

// --- Import all your page components ---
import Home from '../views/HomeView.vue'
import About from '../views/AboutView.vue'
import Login from '../views/Login.vue'
import User from '../views/User.vue'
import UserProfile from '../views/UserProfile.vue'
import UserPosts from '../views/UserPosts.vue'
import NotFound from '../views/NotFound.vue'

// --- Define your routes ---
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    // --- DYNAMIC PARAMS & NESTED ROUTES ---
    // The path '/user/:id' has a dynamic parameter ':id'
    path: '/user/:id',
    name: 'User',
    component: User, // The parent component for nesting
    meta: {
      requiresAuth: true, // This route requires authentication
    },
    // The 'children' array defines the nested routes
    children: [
      {
        // UserProfile will be rendered inside User's <router-view>
        // when the path is /user/:id/profile
        path: 'profile',
        name: 'UserProfile',
        component: UserProfile,
      },
      {
        // UserPosts will be rendered inside User's <router-view>
        // when the path is /user/:id/posts
        path: 'posts',
        name: 'UserPosts',
        component: UserPosts,
      },
    ],
  },
  {
    // --- CATCH ALL 404 ROUTE ---
    // This will match anything that the routes above didn't
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// --- NAVIGATION GUARD ---
// This function runs before every single navigation.
router.beforeEach((to, from, next) => {
  // Check for a fake token in local storage
  const isLoggedIn = !!localStorage.getItem('user-token')

  // Check if the route the user is trying to access requires authentication
  if (to.meta.requiresAuth && !isLoggedIn) {
    // If it does and they are not logged in, redirect them to the login page.
    // 'next' is the function that resolves the navigation hook.
    console.log('You are not logged in. Redirecting to /login')
    next({ name: 'Login' })
  } else {
    // Otherwise, let them proceed.
    next()
  }
})

export default router
