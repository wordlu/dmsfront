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

import trainingTaskList from '@/views/perceptionTraining/taskList/index.vue'
import algorithmalgorithm from '@/views/perceptionTraining/algorithm/index.vue'
import trainingParameterRegistry from '@/views/perceptionTraining/trainingParameterRegistry/index.vue'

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
      path: 'algorithmalgorithm',//算法注册表
      component: algorithmalgorithm,
      name: 'algorithmalgorithm',
      hidden: false,
      meta: { title: 'algorithmalgorithm', roles: ['研发','销售'], noCache: true }
    },
    {
      path: 'tasks',//执行算法和KPI
      component: trainingTaskList,
      name: 'trainingTaskList',
      hidden: false,
      meta: { title: 'trainingTaskList', roles: ['研发','销售'], noCache: true }
    },
    {
      path: 'trainingParameterRegistry',//执行算法和KPI
      component: trainingParameterRegistry,
      name: 'trainingParameterRegistry',
      hidden: false,
      meta: { title: 'trainingParameterRegistry', roles: ['研发','销售'], noCache: true }
    },
  ]
}

export default Perception_trainingMgt
