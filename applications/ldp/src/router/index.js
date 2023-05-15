import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
// saic02account
import mainApp from '@/App.vue'
import layout from '@/layout'
// import scenario from './modules/scenario'
// import sceneLabeling from './modules/sceneLabelling'
// import ObjectLibrary from './modules/ObjectLibrary'

// import HIL from './modules/HIL'
import redirect from '@/views/redirect/index'
import login from '@/views/login/index'
import authredirect from '@/views/login/auth-redirect'
import pagenull from '@/views/error-page/404'
import pageerror from '@/views/error-page/401'


// import scenarioDetails from '@/views/scenario/Detailspage/index'
// import objectLiraryInfo from '@/views/ObjectLibrary/objectLiraryInfo'
// import scenarioTaskPipeline from '@/views/scenario/sceneMining'
// import Pretreatment from '@/views/Pretreatment/index'
// import calibration from '@/views/calibration/index'
// import calibrationSystem from '@/views/calibration/blank'
// import sceneReview from '@/router/modules/sceneReview'

import labelingPlatform from './modules/labelingPlatform' //标注

export const constantRoutes = [
  {
    path: '/redirect',
    component:  window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path*',
        component: redirect
      }
    ]
  },
  {
    path: '/login',
    component: login,
    hidden: true
  },
  {
    path: '/auth-redirect',
    component:authredirect,
    hidden: true
  },
  {
    path: '/404',
    component:pagenull,
    hidden: true
  },
  {
    path: '/401',
    component:pageerror,
    hidden: true
  },
  {
    path: '/',
    component:  window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/labelingPlatform',
    // children: [
    //   {
    //     path: 'dashboard',
    //     component: () => import('@/views/dashboard/index'),
    //     name: 'Dashboard',
    //     meta: { title: 'dashboard', icon: 'dashboard', affix: true }
    //   }
    // ]
  },
  // ObjectLibrary,
  // scenario,
  // sceneLabeling,
  labelingPlatform,
  // HIL,
  // sceneReview,



  // {
  //   path: '/scenarioManage/scenarioDetails/:id',
  //   component:scenarioDetails,
  //   hidden: true,
  //   name:'Detailspage',
  //   meta: { title: 'Detailspage', noCache: true, breadcrumb: false }
  // },
  // {
  //   path: '/scenarioManage/scenarioSearchResultDetail/:id',
  //   component:scenarioDetails,
  //   hidden: true,
  //   name:'scenarioSearchResultDetail',
  //   meta: { title: 'scenarioSearchResultDetail', noCache: true, breadcrumb: false }
  // },
  // {
  //   path: '/objectLibraryManage/objectDetails/:id',
  //   component:objectLiraryInfo,
  //   hidden: true,
  //   name:'objectLiraryInfo',
  //   meta: { title: 'objectLiraryInfo', noCache: true, breadcrumb: false }
  // },
  // {
  //   path: '/pipelineManage',
  //   component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  //   name: 'Pretreatment',
  //   redirect: '/Pipeline',
  //   meta: {
  //     title: 'Pretreatment',
  //     roles: ['研发','销售','客户','数据平台'],
  //     icon: 'analysis'
  //   },
  //   children: [
  //     {
  //       path: 'Pipeline',
  //       component:Pretreatment,
  //       name: 'Pipeline',
  //       meta: { title: 'Pipeline', noCache: true,roles: ['研发','销售','客户','数据平台'] }
  //     },{
  //       path: 'scenarioTaskPipeline',
  //       component:scenarioTaskPipeline,
  //       name: 'scenarioTaskPipeline',
  //       meta: { title: 'scenarioTaskPipeline', noCache: true,roles: ['研发','销售','客户','数据平台'] }
  //     }
  //   ]
  // },

  // //标定工具
  // {
  //   path: '/SensorCalibration',
  //   component:  window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  //   meta: { roles: ['标定','研发'] },
  //   redirect: '/SensorCalibration/SensorCalibrationList',
  //   children: [
  //     {
  //       path: 'SensorCalibrationList',
  //       component: calibration,
  //       name: 'calibration',
  //       meta: { title: 'calibration', roles: ['标定','研发'], icon: 'calibration', noCache: true }
  //     }
  //   ]
  // },
  // //新标签页面打开标定工具
  // {
  //   path: '/calibration/system',
  //   component: calibrationSystem,
  //   hidden:true,
  //   meta: { roles: ['标定','研发'], noCache: true}
  // },
]

/**
 * asyncRoutes
 * the routes that need to be dynamically loaded based on user roles
 */
export const asyncRoutes = [
  // 404 page must be placed at the end !!!
  { path: '*',  redirect: '/404', hidden: true }
]
console.log(process.env.VUE_APP_BASE_API,'process.env.VUE_APP_BASE_API')

let baseU;
if (process.env.VUE_APP_BASE_API =='/site1'||process.env.VUE_APP_BASE_API =='/site2') {
  baseU =  window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/labelingPlatform/` : '/labelingPlatform/'
}else{
  baseU = ''
}

const createRouter = () => new Router({
  mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  base: baseU,
  routes: constantRoutes
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
