import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import dataSetList from '../views/dataSet/list'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: layout,
    redirect: '/dataSet/dataSetList/',
  },{
    path: '/dataSet',
    component: layout,
    redirect: '/dataSet/dataSetList/',
    children:[
      {
        path: 'dataSetList/:id',
        name: 'dataSetList',
        component: dataSetList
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
