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
import Pretreatment from '@/views/Pretreatment/index' //流水线




// 线上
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
  },
  {
    path: '/pipelineManage/:id',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    // component:Pretreatment,
    name: 'Pretreatment',
    // redirect: '/pipelineManage/innoviz',
    meta: {
      title: 'Pretreatment',
      roles: ['研发','销售','客户','数据平台'],
      icon: 'analysis'
    },
    children: [
      {
        path: '',
        component:Pretreatment,
        // name: 'road',
        // meta: { title: 'roadList', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      // {
      //   path: 'innoviz',
      //   component:Pretreatment,
      //   name: 'innoviz',
      //   meta: { title: 'innoviz流水线', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      // },
      // {
      //   path: 'ShanghaiH7Innoviz',
      //   component:Pretreatment,
      //   name: 'ShanghaiH7Innoviz',
      //   meta: { title: 'ShanghaiH7Innoviz流水线', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      // },

    ],

  }
]
// 本地
export const Routeslocal = [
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
  },
  {
    path: '/pipelineManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    // component:Pretreatment,
    name: 'Pretreatment',
    redirect: '/pipelineManage/h7List',//整个 Routeslocal 都为本地数据
    meta: {
      title: 'Pretreatment',
      roles: ['研发','销售','客户','数据平台'],
      icon: 'analysis'
    },
    children: [
      {
        path: '/road',
        component:Pretreatment,
        name: 'road',
        meta: { title: 'road', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      {
        path: 'Innoviz',
        component:Pretreatment,
        name: 'Innoviz',
        meta: { title: 'innoviz流水线', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      {
        path: 'h7List',
        component:Pretreatment,
        name: 'h7List',
        meta: { title: 'ShanghaiH7Innoviz流水线', noCache: true,roles: ['研发','销售','客户','数据平台'] }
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
  base: window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/sm/` : '/common_pipeline_frontend/',
  routes: window.__POWERED_BY_QIANKUN__  ? constantRoutes : Routeslocal
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
