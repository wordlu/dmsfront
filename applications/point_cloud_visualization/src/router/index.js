import { createRouter, createWebHistory } from 'vue-router'
import layout from '../layout/index.vue';
import visualization from '../view/visualization/index.vue'

const routes = [
  {  path: '/' , redirect: '/visualization' },
  {
    path: '/visualization',
    name: 'visualization',
    component:visualization,
  }
]
const router = createRouter({
  history: createWebHistory('/bevfront'),
  routes
})

export default router;