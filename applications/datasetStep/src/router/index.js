import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import datasetStep from '../views/script/list'
import scriptInfo from '../views/script/scriptInfo.vue'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: layout,
  },{
    path: '/project',
    component: layout,
    children:[
      {
        path: 'datasetStep',
        name: 'datasetStep',
        component: datasetStep
      },
      {
        path: 'scriptInfo',
        name: 'scriptInfo',
        component: scriptInfo
      },
    ]
  },
]

const router = new VueRouter({
  mode: 'history',
  // base: process.env.BASE_URL,
  routes
})

export default router
