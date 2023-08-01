import { createRouter, createWebHistory } from 'vue-router'
import layout from '@/layout/index.vue'
import kpiManageList from '@/views/scene/list.vue'
import kpiManageInfo from '@/views/scene/Info.vue'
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
        path: 'kpiManageList/:id',
        name: 'kpiManageList',
        component: kpiManageList
      },{
        path: 'kpiManageInfo/:id',
        name: 'kpiManageInfo',
        component: kpiManageInfo
      },
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  routes
})

export default router
