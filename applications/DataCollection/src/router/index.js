import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
// saic02account
import mainApp from '@/App.vue'
import layout from '@/layout'
import Pretreatment from './modules/Pretreatment'
// import jupyter from './modules/jupyter'

import redirect from '@/views/redirect/index'
import login from '@/views/login/index'
import authredirect from '@/views/login/auth-redirect'
import pagenull from '@/views/error-page/404'
import pageerror from '@/views/error-page/401'
import vehicle from '@/views/resources/vehicle/vehicle'
import device from '@/views/resources/sensor/sensor'
import route from '@/views/resources/route/route'
import mapBox from '@/views/datamap/mapBox'
import collectionPlan from '@/views/collectionPlan/index'
import collectionPlanInfo from '@/views/collectionPlan/planInfo'
import collectionTask from '@/views/collectionTask/index'
import collectionTaskInfo from '@/views/collectionTask/taskInfo'
import collectionTrip from '@/views/collectionTrip/index'
import collectionTripInfo from '@/views/collectionTrip/tripInfo'
import fileManagement from '@/views/fileManagement/index'
import documentRetrieval from '@/views/documentRetrieval/hierarchy'
import dataAnalysis from '@/views/jupyter/index'
import disk from '@/views/disk/disk'
import cleanUpDisk from '@/views/disk/cleanUpDisk'
import fileDirTree from "@/views/fileDirTree/fileDirTree"; //文件目录树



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
    path: '/resourcesManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/resourcesManage/vehicleManage',
    meta: { title: 'resourceManagement',roles: ['市场','销售','研发','数据平台'], icon: 'ziyuan', noCache: true },
    children: [
      {
        path:'vehicle',
        component:vehicle,
        // hidden: true,
        name: 'vehicleManage',
        meta: { title: 'vehicle' , roles: ['市场','销售','研发','数据平台']},
      },
      {
        path:'device',
        component:device,
        // hidden: true,
        name: 'deviceManage',
        meta: { roles: ['市场','销售','研发','数据平台'], title: 'sensor' },
      },
      {
        path:'route',
        component:route,
        // hidden: true,
        name: 'route',
        meta: { roles: ['市场','销售','研发','数据平台'], title: 'route' },
      }
    ]
  },
  // {
  //   path: '/storeSpace',
  //   component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  //   redirect: '/storeSpace/storeSpaceList',
  //   meta: { title: 'storeSpace',roles: ['市场','销售','研发','数据平台'], icon: 'ziyuan', noCache: true },
  //   children: [
  //     {
  //       path:'storeSpaceList',
  //       component:disk,
  //       // hidden: true,
  //       name: 'storeSpaceList',
  //       meta: { title: 'storeSpaceList' , roles: ['市场','销售','研发','数据平台']},
  //     },
  //     {
  //       path:'clearSpaceList/:id',
  //       component:cleanUpDisk,
  //       hidden: true,
  //       name: 'clearSpaceList',
  //       meta: { title: 'clearSpaceList' , roles: ['市场','销售','研发','数据平台']},
  //     }
  //   ]
  // },
  // {
  //   path: '/fileDirTree', //文件目录树
  //   component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  //   redirect: '/fileDirTree/fileDirTreeList',
  //   meta: { title: 'resourceManagement',roles: ['市场','销售','研发','数据平台'], icon: 'ziyuan', noCache: true },
  //   children: [
  //     {
  //       path:'fileDirTreeList',
  //       component:fileDirTree, //mport fileDirTree from "@/views/fileDirTree/fileDirTree";
  //       // hidden: true,
  //       name: 'fileDirTreeList',
  //       meta: { title: 'fileDirTreeList' , roles: ['市场','销售','研发','数据平台']},
  //     }
  //   ]
  // },
  {
    path: '/notClassified',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/notClassified/dataMap',
    meta: { title: 'notClassified',roles: ['市场','销售','研发','数据平台'], icon: 'ziyuan' },
    children: [
      {
        path: 'dataMap',
        component:mapBox,
        name: 'mapBox',
        // hidden: true,
        meta: { title: 'mapBox', roles: ['市场','销售','研发','数据平台'], icon: 'map', noCache: true }
      },
      {
        path: '/notClassified/dataAnalysis',
        component:dataAnalysis,
        name: 'dataAnalysis',
        meta: {
          title: 'dataAnalysis',
          roles: ['研发','销售','客户','数据平台'],
          icon: 'analysis'
        }
      },
      {
        path: 'dataLeveInfo',
        component:documentRetrieval,
        // component: ()=>import('@/views/documentRetrieval/hierarchy'),
        name: 'documentRetrieval',
        meta: { title: 'documentRetrieval', roles: ['市场','销售','研发','客户','数据平台'], noCache: true , breadcrumb: false }
      }
    ]
  },
  {
    path: '/dataCollectionManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/dataCollectionManage/collectionPlan',
    alwaysShow: true, // will always show the root menu
    name: 'taskmanagement',
    meta: {
      title: 'taskmanagement',
      roles: ['市场','销售','研发','数据平台'],
      icon: 'task',
    },
    children: [
      {
        path: 'collectionPlan',
        component:collectionPlan,
        name: 'collectionPlan',
        meta: {
          title: 'collectionPlan',
          roles: ['市场','销售','研发','数据平台'],
        }
      },{
        path: 'collectionPlanInfo/:id',
        component:collectionPlanInfo,
        name: 'collectionPlaninfo',
        hidden: true,
        meta: {
          title: 'collectionPlaninfo',
          roles: ['市场','销售','研发','数据平台'],
        }
      },{
        path: 'collectionTask',
        component:collectionTask,
        name: 'collectionTask',
        meta: {
          title: 'collectionTask',
          roles: ['市场','销售','研发','数据平台'],
        }
      },{
        path: 'collectionTaskInfo/:id',
        component:collectionTaskInfo,
        name: 'collectionTaskinfo',
        hidden: true,
        meta: {
          title: 'collectionTaskinfo',
          roles: ['市场','销售','研发','数据平台'],
        }
      },
    ]
  },
  {
    path: '/FileManage',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/FileManage/collectionTrip',
    alwaysShow: true, // will always show the root menu
    name: 'taskmanagement',
    meta: {
      title: 'FileManage',
      roles: ['市场','销售','研发','数据平台'],
      icon: 'task',
    },
    children: [
      {
        path: 'collectionTrip',
        component:collectionTrip,
        name: 'collectionTrip',
        meta: {
          title: 'collectionTrip',
          roles: ['市场','销售','研发','数据平台'],
        },
      },{
        path: 'collectionTripInfo/:id',
        component:collectionTripInfo,
        name: 'collectionTrip_info',
        hidden: true,
        meta: {
          title: 'collectionTrip_info',
          roles: ['市场','销售','研发','数据平台'],
        },
      },{
        path: 'file',
        component:fileManagement,
        name: 'fileManagement',
        meta: {
          title: 'fileManagement',
          roles: ['市场','销售','研发','数据平台'],
        },
      },{
        path:'storeSpaceList',
        component:disk,
        name: 'storeSpaceList',
        meta: { title: 'storeSpaceList' , roles: ['市场','销售','研发','数据平台']},
      },
      {
        path:'clearSpaceList/:id',
        component:cleanUpDisk,
        hidden: true,
        name: 'clearSpaceList',
        meta: { title: 'clearSpaceList' , roles: ['市场','销售','研发','数据平台']},
      },{
        path:'fileDirTreeList',
        component:fileDirTree, //mport fileDirTree from "@/views/fileDirTree/fileDirTree";
        name: 'fileDirTreeList',
        meta: { title: 'fileDirTreeList' , roles: ['市场','销售','研发','数据平台']},
      }
    ]
  },
  {
    path: '/dataLeveInfo',
    component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
    redirect: '/dataLeveInfo/scenarioFileSearch',
    alwaysShow: true, // will always show the root menu
    name: 'dataLeveInfo',
    meta: {
      title: 'dataLeveInfo',
      roles: ['市场','销售','研发','客户','数据平台'],
      icon: 'data',
    },
    children: [
      {
        path: 'documentRetrieval',
        component:documentRetrieval,
        // component: ()=>import('@/views/documentRetrieval/hierarchy'),
        name: 'documentRetrieval',
        meta: { title: 'documentRetrieval', roles: ['市场','销售','研发','客户','数据平台'], noCache: true , breadcrumb: false }
      }
    ]
  },
  Pretreatment,
  // jupyter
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
  baseU = window.__POWERED_BY_QIANKUN__ ? `${process.env.VUE_APP_BASE_API}/dm/` : '/DataCollection_FrontEnd/'
}else{
  baseU = window.__POWERED_BY_QIANKUN__ ? `/dm/` : ''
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
