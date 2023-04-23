import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
// saic02account
import mainApp from '@/App.vue'
import layout from '@/layout'
import KPI from './modules/KPI'

export const constantRoutes = [
  {
    path: '/redirect',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path*',
        component: () => import('@/views/redirect/index')
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },
  {
    path: '/auth-redirect',
    component: () => import('@/views/login/auth-redirect'),
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/error-page/404'),
    hidden: true
  },
  {
    path: '/401',
    component: () => import('@/views/error-page/401'),
    hidden: true
  },
  {
    path: '/',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: 'kpiMeasurement',
  },
  KPI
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
  baseU = window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/kpi/` : '/Kpi_FrontEnd/'
}else{
  baseU = window.__POWERED_BY_QIANKUN__ ? `/kpi/` : ''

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
