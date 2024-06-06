import { createRouter, createWebHistory } from 'vue-router'
import layout from '@/layout/index.vue'
import kpiManageList from '@/views/scene/list.vue'
import kpiManageInfo from '@/views/scene/Info.vue'
import kpiManageStatisticInfo from '@/views/scene/statisticsInfo.vue'
import statisticsInfoTruthValue from '@/views/scene/statisticsInfoTruthValue.vue'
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
      },
      {
        path: 'kpiManageInfo/:id',
        name: 'kpiManageInfo',
        component: kpiManageStatisticInfo
      },
      {
        path: 'kpiManageInfoTruthValue/:id',
        name: 'statisticsInfoTruthValue',
        component: statisticsInfoTruthValue
      },
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  routes
})

export default router
