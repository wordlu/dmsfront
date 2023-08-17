import { createRouter, createWebHistory } from 'vue-router'
import layout from '@/layout/index.vue'
import preprocessedList from '@/views/scene/list.vue'
import preprocessedInfo from '@/views/scene/Info.vue'
// import preprocessedStatisticInfo from '@/views/scene/statisticsInfo.vue'
const routerHistory = createWebHistory()

const routes = [
  {
    path: '/',
    name: 'home',
    component: layout,
  },
  {
    path: '/project',
    component: layout,
    children:[
      {
        path: 'preprocessedList/:id',
        name: 'preprocessedList',
        component: preprocessedList
      },
      // {
      //   path: 'preprocessedInfo/:id',
      //   name: 'preprocessedInfo',
      //   component: preprocessedStatisticInfo
      // },
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  routes
})

export default router
