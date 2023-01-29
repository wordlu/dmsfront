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

import kpiList from '@/views/KPI/KPIList/KPIList.vue'
import ObjListDetails from '@/views/KPI/components/details'
import createNewKpi from '@/views/KPI/createKPI/index.vue'
import filechoose from '@/views/KPI/createKPI/filechoose.vue'
import algorithmAndalgorithmList from '@/views/KPI/kpiAndalgorithm/algorithmAndalgorithmList.vue'
import algorithmalgorithm from '@/views/KPI/algorithm/registry.vue'
import algorithmPerceptionToPerform from '@/views/KPI/algorithmPerceptionToPerform/perform.vue'
import algorithmPerceptionResult from '@/views/KPI/algorithmPerceptionResult/results.vue'

const KPInew = {
  path: '/kpiMeasurement',
  component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'KPI',
  redirect: '/kpiMeasurement/KpiList',
  meta: {
    title: 'KPI',
    roles: ['研发','销售'],
    icon: 'KPI'
  },
  children: [
    {
      path: 'kpiList',
      component: kpiList,
      name: 'sensorEvaluation_taskList',
      hidden: false,
      meta: { title: 'sensorEvaluation_taskList', roles: ['研发','销售'], noCache: true }
    },{
      path: 'ObjListDetails/:id',
      component: ObjListDetails,
      name: 'ObjListDetails',
      hidden: false,
      meta: { title: 'ObjListDetails', roles: ['研发','销售'], noCache: true }
    },{
      path: 'createNewKpi',
      component: createNewKpi,
      name: 'createNewKpi',
      hidden:true,
      redirect: '/kpiMeasurement/createNewKpi/filechoose',
      meta: { title: 'createNewKpi', roles: ['研发','销售'], noCache: true },
      children:[
        {
          path: 'filechoose',
          component: filechoose,
          name: 'filechoose',
          meta: { title: 'filechoose', roles: ['研发','销售'], noCache: true },
        }
      ]
    },{
      path: 'algorithmAndalgorithmList',//执行算法和KPI
      component: algorithmAndalgorithmList,
      name: 'algorithmAndalgorithmList',
      hidden: false,
      meta: { title: 'algorithmAndalgorithmList', roles: ['研发','销售'], noCache: true }
    },{
      path: 'algorithmalgorithm',//算法注册表
      component: algorithmalgorithm,
      name: 'algorithmalgorithm',
      hidden: false,
      meta: { title: 'algorithmalgorithm', roles: ['研发','销售'], noCache: true }
    },
    {
      path: 'algorithmPerceptionToPerform',//集合KPI算法执行 AlgorithmToPerform
      component: algorithmPerceptionToPerform,
      name: 'algorithmPerceptionToPerform',
      hidden: false,
      meta: { title: 'algorithmPerceptionToPerform', roles: ['研发','销售'], noCache: true }
    },
    {
      path: 'algorithmPerceptionResult',//感知集合KPI结果
      component: algorithmPerceptionResult,
      name: 'algorithmPerceptionResult',
      hidden: false,
      meta: { title: 'algorithmPerceptionResult', roles: ['研发','销售'], noCache: true }
    },
  ]
}

export default KPInew
