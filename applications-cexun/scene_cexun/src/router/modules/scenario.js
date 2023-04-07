/*
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2022-02-25 10:20:58
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\router\modules\scenario.js
 */
import mainApp from '@/App.vue'
import layout from '@/layout'

import scenarioDashboard from '@/views/scenario/index'
import scenarioSearch from '@/views/scenario/search'
import scenarioLibrary from '@/views/scenario/scenarioBank'
import scenarioLibraryReview from '@/views/scenario/review'
import scenarioMiningTaskManage from '@/views/scenario/sceneMining'
import timeLine from '@/views/scenario/taskScenario'
import scenarioAnalysis from '@/views/scenario/scenarioAnalysis'
import sceneTreeDisplay from '@/views/scenario/sceneTree'
import customScene from '@/views/scenario/customScene'

const scenario = {
  path: '/scenarioManage',
  component:  window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'scenario',
  redirect: '/scenario/index',
  meta: {
    title: 'scenario',
    icon: 'scenario',
    roles: ['市场','销售','研发','客户','数据平台']
  },
  children: [
    {
      path: 'scenarioDashboard',
      component:scenarioDashboard,
      name: 'scenarioDashbord',
      meta: { title: 'scenarioDashbord', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'scenarioSearch',
      component:scenarioSearch,
      name: 'scenarioSearch',
      meta: { title: 'scenarioSearch', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'scenarioLibrary',
      component:scenarioLibrary,
      name: 'scenarioBank',
      meta: { title: 'scenarioBank', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'customScene',
      component:customScene,
      name: 'customScene',
      meta: { title: 'customScene', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'scenarioLibraryReview',
      component:scenarioLibraryReview,
      name: 'scenarioBankReview',
      meta: { title: 'scenarioBankReview', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'scenarioMiningTaskManage',
      component:scenarioMiningTaskManage,
      name:'scenarioMiningTaskManage',
      meta: { title: 'scenarioMiningTaskManage', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'timeLine',
      component:timeLine,
      name:'taskScenario',
      meta: { title: 'taskScenario', noCache: true, roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'scenarioAnalysis',
      component:scenarioAnalysis,
      name:'scenarioAnalysis',
      meta: { title: 'scenarioAnalysis', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'sceneTreeDisplay',
      component:sceneTreeDisplay,
      name:'sceneTree',
      meta: { title: 'sceneTree', noCache: true,roles: ['市场','销售','研发','数据平台'] }
    }
  ]
}

export default scenario
