import Vue from 'vue'
import VueRouter from 'vue-router'
import dataSetList from '../views/dataSet/list'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'dataSetList',
    component: dataSetList
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
