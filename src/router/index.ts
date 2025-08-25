import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: import('../views/HomeView.vue'),
    },
    {
      path: '/claim/:id',
      name: 'Claim',
      component: import('../views/ClaimView.vue'),
    },
    {
      path: '/review/:id',
      name: 'Review',
      component: import('../views/ReviewView.vue'),
    },
  ],
})

export default router
