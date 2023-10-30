import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect:'/storage'
  },
  {
    path: '/storage',
    name: 'storage',
    component: () => import('../views/storage.vue')
  },
  {
    path: '/storage/buckets/:id',
    name: 'buckets',
    component: () => import('../views/buckets.vue')
  },
  {
    path: '/storage/buckets/:id/:objectId',
    name: 'objects',
    component: () => import('../views/objects.vue')
  },
  {
    path: '/storage/buckets/:id/:objectId/:name',
    name: 'tags',
    component: () => import('../views/tags.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
