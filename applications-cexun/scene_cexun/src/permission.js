/*
 * @Author: your name
 * @Date: 2021-07-09 14:48:54
 * @LastEditTime: 2021-12-13 10:32:32
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\permission.js
 */

import router from './router'
import store from './store'
import NProgress from 'nprogress' // progress bar
import 'nprogress/nprogress.css' // progress bar style
import getPageTitle from '@/utils/get-page-title'

NProgress.configure({ showSpinner: false }) // NProgress Configuration

const whiteList = ['/login', '/auth-redirect'] // no redirect whitelist

router.beforeEach(async(to, from, next) => {
  NProgress.start()
  document.title = getPageTitle(to.meta.title)
  const hasToken = 'Admin-Token'
  const isToken = sessionStorage.getItem('Token')

  if (hasToken && isToken) {
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      //判断是否获取到权限
      const hasRoles = store.getters.roles && store.getters.roles.length > 0
      // console.log(hasRoles,'hasRoles')
      if (hasRoles && isToken) {
        next()
      } else {
        try {
          await store.dispatch('user/getConfigure')
          const roles  = await store.dispatch('user/getInfo')
          // 获取用户信息
          // 权限筛选动态添加路由
          console.log('到这了')
          const accessRoutes = await store.dispatch('permission/generateRoutes', roles)
          router.addRoutes(accessRoutes)
          next({ ...to, replace: true })
        } catch (error) {
          // 清除token 并返回至 login页
          // await store.dispatch('user/resetToken')
          next(`/login`)
          NProgress.done()
        }
      }
    }
  } else {

    /* 没有token*/
    if (whiteList.indexOf(to.path) !== -1) {
      // 是否在免费白名单
      next()
    } else {
      // 其他没有访问权限的页面将被重定向到登录页面
      next(`/login`)
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  // finish progress bar
  NProgress.done()
})
