import Vue from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import layout from '../layout'
import projectlist from '../views/project/projectlist'
import projectInfo from '../views/projectInfo/info'
import projectFlow from '../views/flow/index'
import projectFlowHistory from '../views/flow/history'

const routerHistory = createWebHistory()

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
        path: 'projectlist',
        name: 'projectlist',
        component: projectlist
      },
      {
        path: 'projectInfo/:id',
        name: 'projectInfo',
        component: projectInfo
      },
      {
        path: 'projectFlow/:id',
        name: 'projectFlow',
        component: projectFlow
      },
      {
        path: 'projectFlowHistory/:id',
        name: 'projectFlowHistory',
        component: projectFlowHistory
      }
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  // base: process.env.BASE_URL,
  routes
})

export default router
