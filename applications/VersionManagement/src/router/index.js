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
// 主页
import moduleDetail from '@/views/version/moduleDetail'
import moduleList from '@/views/version/moduleList.vue'
import versionManage from '@/views/version/versionManage.vue'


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
    redirect: '/versionManage',
    // children: [
    //   {
    //     path: 'dashboard',
    //     component: () => import('@/views/dashboard/index'),
    //     name: 'Dashboard',
    //     meta: { title: 'dashboard', icon: 'dashboard', affix: true }
    //   }
    // ]
  },{
    path: '/versionManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    name: 'Pretreversionatment',
    redirect: '/versionManage/moduleList',
    meta: {
      title: 'version',
      roles: ['研发','销售','客户','数据平台'],
      icon: 'analysis'
    },
    children: [
      {
        path: 'detail/:id',
        component:moduleDetail,
        name: 'detail',
        meta: { title: '模块详情页', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      {
        path: 'moduleList',
        component:moduleList,
        name: 'moduleList',
        meta: { title: '模块列表页', noCache: true,roles: ['研发','销售','客户','数据平台'] }
      },
      {
        path: 'manage',
        component:versionManage,
        name: 'manage',
        meta: { title: '项目版本管理列表页', noCache: true,roles: ['研发','销售','客户','数据平台'] }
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

let baseU
if (process.env.VUE_APP_BASE_API =='/site1'||process.env.VUE_APP_BASE_API =='/site2') {
  baseU = window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/project/` : '/Version_FrontEnd/'
}else{
  baseU = window.__POWERED_BY_QIANKUN__ ? `/project/` : '/project/'
}

const createRouter = () => new Router({
  mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  base: baseU,
  routes: constantRoutes,
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
