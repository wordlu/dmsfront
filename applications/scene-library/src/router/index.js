import { createRouter, createWebHistory } from 'vue-router'
import layout from '@/layout/index.vue'
import scenelist from '@/views/scene/list.vue'

const routerHistory = createWebHistory()

const routes = [
  {
    path: '/sceneLibrary',
    component: layout,
    children:[
      {
        path: 'sceneLibList/:id',
        name: 'sceneLibList',
        component: scenelist
      },
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  routes
})

export default router
