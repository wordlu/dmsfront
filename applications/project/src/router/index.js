import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/project/home'
import projectInfo from '../views/projectInfo/info'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },{
    path: '/projectInfo/:id',
    name: 'projectInfo',
    component: projectInfo
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
