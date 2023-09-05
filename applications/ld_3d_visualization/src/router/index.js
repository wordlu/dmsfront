import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import sceneView from '@/views/sceneView'
import perceptionEvaluation from '@/views/perceptionEvaluation/IndicatorCalculation'
import layout from '@/layout'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    redirect: '/perceptionEvaluation/3dView',
  },
  {
    path: '/perceptionEvaluation',
    name: 'perceptionEvaluation',
    component:layout,
    children:[
      {
        path: '3dView',
        name: '3dView',
        component: perceptionEvaluation
      },
    ]
  },{
    path: '/dataShow',
    component: layout,
    redirect: '/dataShow/sceneView/',
    children:[
      {
        path: 'sceneView/:id',
        name: 'sceneView',
        component: sceneView
      },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
