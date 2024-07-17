import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import overviewVue from '@/views/overview.vue'
// import dataSetList from '../views/dataSet/list'
import stepList from '../views/script/list'
import kpiList from '@/views/kpiList/list'
Vue.use(VueRouter)

const routes = [
  {
    path: '/sceneLibraryProject',
    component: layout,
    children:[
      {
        path: 'overview',
        name: 'overview',
        component: overviewVue
      },
      {
        path: 'tasklists',
        name: 'tasklists',
        component: kpiList
      },
      {
        path: 'governancetasks',
        name: 'governancetasks',
        component: stepList
      }
    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
