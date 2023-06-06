import Vue from 'vue'
import VueRouter from 'vue-router'
import layout from '../layout'
import projectlist from '../views/project/projectlist'
import projectInfo from '../views/projectInfo/info'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    component: layout,
    redirect: '/project/projectlist',
  },{
    path: '/project',
    component: layout,
    children:[
      {
        path: 'projectlist',
        name: 'projectlist',
        component: projectlist
      },
      {
        path: 'projectInfo/:id',
        name: 'projectInfo',
        component: projectInfo
      }
    ]
  },
]

const router = new VueRouter({
  mode: 'history',
  // base: process.env.BASE_URL,
  routes
})

export default router
