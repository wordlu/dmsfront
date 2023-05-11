
//场景标注及审核
import mainApp from '@/App.vue'
import layout from '@/layout'

import batch from '@/views/sceneLabeling/index.vue' //test
import tripList from '@/views/sceneLabeling/evaluating/evaluating'  //test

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
    {
      path: 'batch',
      component:batch,
      name: 'batch',
      meta: { title: 'batch', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'tripList',
      component:tripList,
      name: 'tripList',
      meta: { title: 'tripList', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
  ]
}

export default scenario
