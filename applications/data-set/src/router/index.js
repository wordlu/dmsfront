import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import dataSetList from '../views/dataSet/list'
import visualization from '../views/dataSet/visualization.vue'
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
        path: 'dataSetList/:id',
        name: 'dataSetList',
        component: dataSetList
      },{
        path: 'dataSet/visualization/:dataset/:app_name',
        name: 'visualization',
        component: visualization
      }
    ]
  },
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
