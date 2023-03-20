import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
// saic02account
import mainApp from '@/App.vue'
import layout from '@/layout'
import redirect from '@/views/redirect/index'
import login from '@/views/login/index'
import authredirect from '@/views/login/auth-redirect'
import pagenull from '@/views/error-page/404'
import pageerror from '@/views/error-page/401'
import scenarioTaskPipeline from '@/views/scenario/sceneMining'
import Pretreatment from '@/views/Pretreatment/index'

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
    redirect: '/pipelineManage',
    // children: [
    //   {
    //     path: 'dashboard',
    //     component: () => import('@/views/dashboard/index'),
    //     name: 'Dashboard',
    //     meta: { title: 'dashboard', icon: 'dashboard', affix: true }
    //   }
    // ]
  },{
    path: '/pipelineManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    name: 'Pretreatment',
    redirect: '/pipelineManage/InnovizList',
    meta: {
      title: 'Pretreatment',
      roles: ['研发','销售','客户','数据平台'],
      icon: 'analysis'
    },
    children: [
      {
        path: 'roadList',
        component:Pretreatment,
        name: 'roadList',
        meta: { title: 'roadList', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      {
        path: 'InnovizList',
        component:Pretreatment,
        name: 'InnovizList',
        meta: { title: 'InnovizList', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      {
        path: 'h7List',
        component:Pretreatment,
        name: 'h7List',
        meta: { title: 'sh_Innoviz', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },

    ],

  }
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
const createRouter = () => new Router({
  mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  base: window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/sm/` : '/CommonList/',
  routes: constantRoutes
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
