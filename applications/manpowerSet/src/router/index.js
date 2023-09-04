import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import manpowerSet from '../views/manpower/list'
import scriptInfo from '../views/manpower/scriptInfo.vue'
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
        path: 'manpowerSet/:id',
        name: 'manpowerSet',
        component: manpowerSet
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
  routes
})

export default router
