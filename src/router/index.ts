import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/views/Layout/index.vue'
import LifePhoto from '@/views/LifePhoto/index.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Layout,
    },
    {
      path: '/life/photo',
      name: 'life-photo',
      component: LifePhoto,
    },
  ],
})

export default router
