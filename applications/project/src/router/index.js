import { createRouter, createWebHistory } from 'vue-router'
import layout from '../layout'
import projectlist from '../views/project/projectlist'
import projectInfo from '../views/projectInfo/info'
import projectFlow from '../views/flow/index'
import projectFlowHistory from '../views/flow/history'
import projectTruthValueFlowHistory from '../views/flow/truthValueHistory'
import flowEdit from '../views/flow/flowEdit'

const routerHistory = createWebHistory()

const routes = [
  {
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
      },
      {
        path: 'flowEdit/:id',
        name: 'flowEdit',
        component: flowEdit
      },
      {
        path: 'projectTruthValueFlowHistory/:id',
        name: 'projectTruthValueFlowHistory',
        component: projectTruthValueFlowHistory
      },
    ]
  },
]

const router = new createRouter({
  history: routerHistory,
  routes
})

export default router;
