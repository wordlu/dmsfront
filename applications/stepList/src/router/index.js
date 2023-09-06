import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import stepList from '../views/script/list'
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
        path: 'stepShowList/:id',
        name: 'stepList',
        component: stepList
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
