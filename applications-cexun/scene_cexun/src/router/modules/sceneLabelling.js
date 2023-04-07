/*
 * @Author: your name
 * @Date: 2021-09-22 17:03:09
 * @LastEditTime: 2022-02-25 10:21:14
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\router\modules\sceneLabelling.js
 */
//场景标注及审核
import mainApp from '@/App.vue'
import layout from '@/layout'
import sceneAnnotation from '@/views/sceneLabeling/index.vue'
import sceneReview from '@/views/sceneLabeling/evaluating/evaluating'

const scenario = {
  path: '/sceneAnnotationReview',
  component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'sceneLabeling',
  redirect: '/scene/labeling',
  meta: {
    title: 'sceneLabeling',
    icon: 'labeling',
    roles: ['市场','销售','研发','客户','数据平台']
  },
  children: [
    {
      path: 'sceneAnnotation',
      component:sceneAnnotation,
      name: 'labeling',
      meta: { title: 'labeling', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },{
      path: 'sceneReview',
      component:sceneReview,
      name: 'evaluating',
      meta: { title: 'evaluating', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    }
  ]
}

export default scenario
