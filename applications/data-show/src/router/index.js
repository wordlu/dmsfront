import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import sceneView from '../views/sceneView/index'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: layout,
    redirect: '/dataShow/sceneView/',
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

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
