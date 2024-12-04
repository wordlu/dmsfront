import { createRouter, createWebHistory } from 'vue-router'
import layout from '@/layout/index.vue'
import scenelist from '@/views/scene/list.vue'
import sceneLibInfo from '@/views/scene/Info.vue'
// import sceneLibInfo from '@/views/scene/sceneInfo.vue'
import visualization from '@/views/scene/visualization.vue'
const routerHistory = createWebHistory()

const routes = [
  {
    path: '/project',
    component: layout,
    children:[
      {
        path: 'sceneLibList/:id',
        name: 'sceneLibList',
        component: scenelist
      },{
        path: 'sceneLibInfo/:id',
        name: 'sceneLibInfo',
        component: sceneLibInfo
      },{
        path: 'sceneLibrary/visualization/:dataset/:app_name/:starttime/:endtime',
        name: 'visualization',
        component: visualization
      }
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  routes
})

export default router
