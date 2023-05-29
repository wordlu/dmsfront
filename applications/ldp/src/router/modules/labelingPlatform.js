
//场景标注及审核
import mainApp from '@/App.vue'
import layout from '@/layout'

// import batch from '@/views/sceneLabeling/index.vue' //test
// import tripList from '@/views/sceneLabeling/evaluating/evaluating'  //test

import batch from '@/views/label/batch/index.vue'
import tripDetail from '@/views/label/tripDetail/index.vue'
import batchDetail from '@/views/label/batchDetail/index.vue' //批次详情


import fileList from '@/views/label/index'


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
    // 批次
    {
      path: 'batch',
      component:batch,
      name: 'batch',
      meta: { title: 'batch', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'tripDetail',
      component:tripDetail,
      name: 'tripDetail',
      meta: { title: 'tripDetail', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'fileList',
      component:fileList,
      name: 'fileList',
      meta: { title: 'fileList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      // path: '/batchDetail/:id',
      path: 'batchDetail',
      component:batchDetail,
      name: 'batchDetail',
      meta: { title: 'batchDetail', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'fileList',
      component:fileList,
      name: 'fileList',
      meta: { title: 'fileList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'fileList',
      component:fileList,
      name: 'fileList',
      meta: { title: 'fileList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'fileList',
      component:fileList,
      name: 'fileList',
      meta: { title: 'fileList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
  ]
}

export default scenario
