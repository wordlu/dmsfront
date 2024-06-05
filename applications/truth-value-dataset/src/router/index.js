import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import dataSetList from '../views/dataSet/list'
import stepList from '../views/script/list'
// import visualization from '../views/dataSet/visualization.vue'
Vue.use(VueRouter)

const routes = [
  {
    path: '/truthValueDataset',
    component: layout,
    children:[
      {
        path: 'dataSetList/:id',
        name: 'dataSetList',
        component: dataSetList
      },{
        path: 'task/:id',
        name: 'stepList',
        component: stepList
      },
      {
        path: 'kpi/:id',
        name: 'stepList',
        component: stepList
      }
    ]
  },
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
