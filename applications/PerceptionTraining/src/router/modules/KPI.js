/*
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2022-03-01 14:57:28
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \WEB_FrontEnd\data-management-system\src\router\modules\KPI.js
 */
import mainApp from '@/App.vue'
import layout from '@/layout'

import createNewKpi from '@/views/KPI/createKPI/index.vue'
import filechoose from '@/views/KPI/createKPI/filechoose.vue'
import tasks from '@/views/perceptionTraining/kpiAndalgorithm/index.vue'
import algorithmalgorithm from '@/views/KPI/algorithm/index.vue'



const Perception_trainingMgt = {
  path: '/PerceptionTraining',
  component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'perceptionTraining',
  redirect: '/PerceptionTraining/algorithmalgorithm', //默认算法注册表
  meta: {
    title: 'perceptionTraining',
    roles: ['研发','销售'],
    icon: 'perceptionTraining'
  },
  children: [
    {
      path: 'createNewKpi',
      component: createNewKpi,
      name: 'createNewKpi',
      hidden:true,
      redirect: '/PerceptionTraining/createNewKpi/filechoose',
      meta: { title: 'createNewKpi', roles: ['研发','销售'], noCache: true },
      children:[
        {
          path: 'filechoose',
          component: filechoose,
          name: 'filechoose',
          meta: { title: 'filechoose', roles: ['研发','销售'], noCache: true },
        }
      ]
    },
    {
      path: 'algorithmalgorithm',//算法注册表
      component: algorithmalgorithm,
      name: 'algorithmalgorithm',
      hidden: false,
      meta: { title: 'algorithmalgorithm', roles: ['研发','销售'], noCache: true }
    },
    {
      path: 'tasks',//执行算法和KPI
      component: tasks,
      name: 'tasks',
      hidden: false,
      meta: { title: 'tasks', roles: ['研发','销售'], noCache: true }
    },
  ]
}

export default Perception_trainingMgt
