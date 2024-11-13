import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
import mainApp from '@/App.vue'
// import layout from '@/layout'
import redirect from '@/views/redirect/index'
import login from '@/views/login/index'
import authredirect from '@/views/login/auth-redirect'
import pagenull from '@/views/error-page/404'
import pageerror from '@/views/error-page/401'
import dailyReview from '@/views/daily/review'
import dailyList from '@/views/daily/list'
import dailyStatistics from '@/views/daily/statistics'
import dailyStatisticsPro from '@/views/daily/statisticspro'
import dailyStatisticsWork from '@/views/daily/statisticswork'
import dailyStatisticsDeperson from '@/views/daily/statisticsdepartmentperson.vue'
// import statisticsBackup from '@/views/daily/statistics-backup.vue'
import porjectList from '@/views/projectManage/list'
import porjectDetails from '@/views/projectManage/details'
import secporjectDetails from '@/views/projectManage/secdetails'
import personneList from '@/views/projectManage/personne'
import secprojectList from '@/views/projectManage/secproject'
import personal from '@/views/personal/personal'
import myreview from '@/views/personal/myreview'
import mysubmitreview from '@/views/personal/mysubmitreview'


export const constantRoutes = [
  {
    path: '/redirect',
    // component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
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
    redirect: '/dailyReport',
  },
  {
    path: '/dailyReport',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/dailyReport/table',
    name: 'dailyReport',
    meta: { title: 'dailyReport', icon: 'el-icon-s-help' },
    children: [
      {
        path: 'dailyList',
        name: 'dailyList',
        component: dailyList,
        meta: { title: 'dailyReportList', icon: 'dailyReportList' }
      },
      {
        path: 'dailyReview',
        name: 'dailyReview',
        component: dailyReview,
        meta: { title: 'dailyReportReview', icon: 'dailyReportReview' }
      }
    ]
  },
  {
    path: '/projectPersonnelManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/projectPersonnelManage/table',
    name: 'projectPersonnelManage',
    meta: { title: 'projectPersonnelManage', icon: 'el-icon-s-help' },
    children: [
      {
        path: 'porjectList',
        name: 'porjectList',
        component: porjectList,
        meta: { title: 'porjectList', icon: 'porjectList' }
      },
      {
        path: 'porjectDetails/:id',
        name: 'porjectDetails',
        component: porjectDetails,
        meta: { title: 'porjectDetails', icon: 'porjectDetails' }
      },
      {
        path: 'personneList',
        name: 'personneList',
        component: personneList,
        meta: { title: 'personneList', icon: 'personneList' }
      },
      {
        path: 'secprojectList',
        name: 'secprojectList',
        component: secprojectList,
        meta: { title: 'secprojectList', icon: 'secprojectList' }
      },
      {
        path: 'secporjectDetails/:id',
        name: 'secporjectDetails',
        component: secporjectDetails,
        meta: { title: 'secporjectDetails', icon: 'secporjectDetails' }
      },
      {
        path: 'flowManage',
        name: 'flowManage',
        component: secprojectList,
        meta: { title: 'secprojectList', icon: 'secprojectList' }
      }
    ]
  },
  {
    path: '/dailyReportStats',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    name: 'dailyReportStats',
    meta: { title: 'dailyReportStats', icon: 'el-icon-s-help' },
    children: [
      // 旧版图表统计
      // {
      //   path: 'dailyStatistics',
      //   name: 'dailyStatistics',
      //   component: statisticsBackup,
      //   meta: { title: 'statisticsBackup', icon: 'statisticsBackup' }
      // },
      // 工时统计
      {
        path: 'dailyStatisticsDep',
        name: 'dailyStatisticsDep',
        component: dailyStatistics,
        meta: { title: 'dailyStatisticsDep', icon: 'dailyStatisticsDep' }
      },
      // 项目统计
      {
        path: 'dailyStatisticsPro',
        name: 'dailyStatisticsPro',
        component: dailyStatisticsPro,
        meta: { title: 'dailyStatisticsPro', icon: 'dailyStatisticsPro' }
      },
      // 部门统计
      {
        path: 'dailyStatisticsWork',
        name: 'dailyStatisticsWork',
        component: dailyStatisticsWork,
        meta: { title: 'dailyStatisticsWork', icon: 'dailyStatisticsWork' }
      },
      //部门人员统计
      {
        path: 'dailyStatisticsDeperson',
        name: 'dailyStatisticsDeperson',
        component: dailyStatisticsDeperson,
        meta: { title: 'dailyStatisticsDeperson', icon: 'dailyStatisticsDeperson' }
      }
    ]
  },
  {
    path: '/dailyReportMine',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    name: 'dailyReportMine',
    meta: { title: 'dailyReportMine', icon: 'el-icon-s-help' },
    children: [
      {
        path: 'myreview',
        name: 'myreview',
        component: myreview,
        meta: { title: 'myreview', icon: 'myreview' }
      },
      {
        path: 'mysubmitreview',
        name: 'mysubmitreview',
        component: mysubmitreview,
        meta: { title: 'mysubmitreview', icon: 'mysubmitreview' }
      },
      {
        path: 'personal',
        name: 'personal',
        component: personal,
        meta: { title: 'personal', icon: 'personal' }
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
  baseU = window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/dm/` : '/DailyReport_FrontEnd/'
}else{
  baseU = ''
}
const createRouter = () => new Router({
  base:baseU,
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
