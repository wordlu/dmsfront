import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import scriptList from '../views/script/list'
import scriptInfo from '../views/script/scriptInfo.vue'
import scriptIde from '../views/ide/index.vue'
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
        path: 'scriptList/:id',
        name: 'scriptList',
        component: scriptList
      },
      {
        path: 'scriptInfo/:id',
        name: 'scriptInfo',
        component: scriptInfo
      },
      {
        path: 'scriptIde/:id',
        name: 'scriptIde',
        component: scriptIde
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
