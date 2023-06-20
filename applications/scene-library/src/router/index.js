import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layout/index.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Layout,
      redirect: '/sceneLibList',
    },
    {
      path: '/sceneLibList',
      name: 'sceneLibList',
      component: () => import('@/views/scene/list.vue')
    }
  ]
})
console.log(router)

export default router
