import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import scriptList from '../views/script/list'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: layout,
    redirect: '/script/scriptList/',
  },{
    path: '/script',
    component: layout,
    redirect: '/script/scriptList/',
    children:[
      {
        path: 'scriptList/:id',
        name: 'scriptList',
        component: scriptList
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
