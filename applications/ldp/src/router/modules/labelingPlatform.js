
//场景标注及审核
import mainApp from '@/App.vue'
import layout from '@/layout'

// import batch from '@/views/sceneLabeling/index.vue' //test
// import tripList from '@/views/sceneLabeling/evaluating/evaluating'  //test

import batch from '@/views/label/batch/index.vue'
import batchDetail from '@/views/label/batchDetail/index.vue' //批次详情
import tripDetail from '@/views/label/tripDetail/index.vue'
import substepDetail from '@/views/label/substepDetail/index.vue'
import errorDetail from '@/views/label/errorDetail/index.vue'
import myTaskList from '@/views/label/myTaskList/index.vue'
import fileList from '@/views/label/batchFileList/index'


const scenario = {
  path: '/labelingPlatform',//父级菜单
  component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'labelingPlatform',
  redirect: '/labelingPlatform/batch',
  meta: {
    title: 'labelingPlatform',
    icon: 'labelingPlatform',
    roles: ['市场','销售','研发','客户','数据平台']
  },
  children: [
    // 项目-批次
    { 
      path: 'batch',
      component:batch,
      name: 'batch',
      meta: { title: 'batch', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      // path: '/batchDetail/:id',批次详情
      path: 'batchDetail',
      component:batchDetail,
      name: 'batchDetail',
      meta: { title: 'batchDetail', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'tripDetail',//trip详情
      component:tripDetail,
      name: 'tripDetail',
      meta: { title: 'tripDetail', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'substepDetail/:id',//子步骤详情
      component:substepDetail,
      name: 'substepDetail',
      meta: { title: 'substepDetail', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'errorDetail/:id',//错误详情
      component:errorDetail,
      name: 'errorDetail',
      meta: { title: 'errorDetail', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'fileList',
      component:fileList,
      name: 'fileList',
      meta: { title: 'fileList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'myTaskList',//我的任务
      component:myTaskList,
      name: 'myTaskList',
      meta: { title: 'myTaskList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
  ]
}

export default scenario
