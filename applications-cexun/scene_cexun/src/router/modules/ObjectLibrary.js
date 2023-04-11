import mainApp from '@/App.vue'
import layout from '@/layout'
import objectLibrarySearch from '@/views/ObjectLibrary/search'
import objectLibrary from '@/views/ObjectLibrary/management'

const ObjectLibrary = {
  path: '/objectLibraryManage',
  component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'ObjectLibrary',
  redirect: '/objectLibraryManage/objectLibrarySearch',
  meta: {
    title: 'ObjectLibrary',
    icon: 'analysis',
    roles: ['市场','销售','研发','客户','数据平台']
  },
  children: [
    {
      path: 'objectLibrarySearch',
      component:objectLibrarySearch,
      name: 'ObjectLibrary_search',
      meta: { title: 'ObjectLibrary_search', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    },
    {
      path: 'objectLibrary',
      component:objectLibrary,
      name: 'ObjectLibrary_management',
      meta: { title: 'ObjectLibrary_management', noCache: true,roles: ['市场','销售','研发','客户','数据平台'] }
    }
  ]
}

export default ObjectLibrary