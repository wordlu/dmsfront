import Vue from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import layout from '../layout'

const routerHistory = createWebHistory()

const routes = [
  {
    path: '/tagLibrary',
    component: layout,
    children:[
      {
        path: 'taglist',
        name: 'taglist',
        component: projectlist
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
