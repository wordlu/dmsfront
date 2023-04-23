import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
// saic02account
import mainApp from '@/App.vue'
import layout from '@/layout'
// import jupyter from './modules/jupyter'

import redirect from '@/views/redirect/index'
import login from '@/views/login/index'
import authredirect from '@/views/login/auth-redirect'
import pagenull from '@/views/error-page/404'
import pageerror from '@/views/error-page/401'
import perceptionSet from '@/views/perceptionSet/index'
import perceptionSetPipline from '@/views/perceptionSet/perceptionSetPipline'

import perceptionSetInfo from '@/views/perceptionSet/psInfo'
import perceptionSceneDetail from '@/views/perceptionSet/psSceneInfo'

import perceptionRelativePosition from '@/views/perceptionSet/PerceptionResult/RelativePosition.vue'

export const constantRoutes = [
  {
    path: '/redirect',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path*',
        component:redirect
      }
    ]
  },
  {
    path: '/login',
    component:login,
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
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        component: () => import('@/views/dashboard/index'),
        name: 'Dashboard',
        meta: { title: 'dashboard', icon: 'dashboard', affix: true }
      }
    ]
  },
  {
    path: '/perceptionSet',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/perceptionSet/perceptionList',
    meta: { title: 'notClassified',roles: ['市场','销售','研发','数据平台'], icon: 'ziyuan' },
    children: [
      {
        path: 'perceptionList',
        component:perceptionSet,
        name: 'perceptionList',
        // hidden: true,
        meta: { title: 'perceptionList', roles: ['市场','销售','研发','数据平台'], icon: 'map', noCache: true }
      },
      {
        path: 'perceptionSceneDetail/:id',
        component:perceptionSceneDetail,
        name: 'perceptionSceneDetail',
        // hidden: true,
        meta: { title: 'perceptionSceneDetail', roles: ['市场','销售','研发','数据平台'], icon: 'map', noCache: true }
      },
      {
        path: 'perceptionDetail/:id',
        component:perceptionSetInfo,
        name: 'perceptionDetail',
        // hidden: true,
        meta: { title: 'perceptionDetail', roles: ['市场','销售','研发','数据平台'], icon: 'map', noCache: true }
      },
      {
        path: 'perceptionRelativePosition/:id',//九宫格
        component: perceptionRelativePosition,
        name: 'perceptionRelativePosition',
        hidden: false,
        meta: { title: 'perceptionRelativePosition', roles: ['研发','销售'], noCache: true }
      },
      {
        path: 'perceptionFlow',
        component:perceptionSetPipline,
        name: 'perceptionFlow',
        // hidden: true,
        meta: { title: 'perceptionFlow', roles: ['市场','销售','研发','数据平台'], icon: 'map', noCache: true }
      },
    ]
  },
]

/**
 * asyncRoutes
 * the routes that need to be dynamically loaded based on user roles
 */
export const asyncRoutes = [

  // 404 page must be placed at the end !!!
  { path: '*',  redirect: '/404', hidden: true }
]
// const originalPush = Router.prototype.push
// Router.prototype.push = function push() {
//     return originalPush.call(this, location).catch((err) => { return err })
// }

let baseU
if (process.env.VUE_APP_BASE_API =='/site1'||process.env.VUE_APP_BASE_API =='/site2') {
  baseU = window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/ps/` : '/PerceptionSet_FrontEnd/'
}else{
  baseU = window.__POWERED_BY_QIANKUN__ ? `/ps/` : ''
}

const createRouter = () => new Router({
  base: baseU,
  mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
