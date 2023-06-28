import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import connectorList from '../views/connectorList'
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    component: layout,
    redirect: '/connector/connectorList/',
  }, {
    path: '/connector',
    component: layout,
    redirect: '/connector/connectortList/',
    children:[
      {
        path: 'connectorList/:id',
        name: 'connector',
        component: connectorList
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
