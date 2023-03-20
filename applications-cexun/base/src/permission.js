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
import { loadMicroApp } from 'qiankun'
import actions from '@/micros/actions'

NProgress.configure({ showSpinner: false }) // NProgress Configuration

const whiteList = ['/login', '/auth-redirect'] // no redirect whitelist
const otherList = ['/forget/password','/forget/emil']


router.beforeEach(async(to, from, next) => {

  // console.log(to.path,'路由守卫');
  actions.setGlobalState({url:to.path});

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

      if (hasRoles && isToken) {
        // if(to.matched.length === 0){
        //   next('/404')
        // }
        next()
        // store.getters.microApp.forEach(item => {
        //   if(to.path.indexOf(item.activeRule) !== -1){
        //     if(isMountApp == item.activeRule){
        //       console.log('==')
        //       next()
        //     }else if(isMountApp !== null){
        //       console.log('!null')
        //       MicroApp.unmount();
        //       setTimeout(()=>{
        //         MicroApp = loadMicroApp(item)
        //         next()
        //         isMountApp = item.activeRule
        //       })
        //     }else if(isMountApp == null){
        //       console.log('null')
        //       MicroApp = loadMicroApp(item)
        //       next()
        //       isMountApp = item.activeRule
        //     }
        //   }else{
        //     next()
        //   }
        // });
      } else {
        try {
          await store.dispatch('operation/getConfigure')
          // 获取用户信息
          const roles  = await store.dispatch('operation/getInfo')
          // 权限筛选动态添加路由
          const accessRoutes = await store.dispatch('permission/generateRoutes', roles)
          // router.matcher = new Router().matcher
          router.addRoutes(accessRoutes)
          next({ ...to, replace: true })
        } catch (error) {
          // 清除token 并返回至 login页
          next(`/login`)
          NProgress.done()
        }
      }
    }
  } else {
    console.log(to.path,'whiteList.indexOf(to.path)')
    /* 没有token*/
    if (whiteList.indexOf(to.path) !== -1) {
      // 是否在免费白名单
      next()
    } else {
      //匹配 otherList 匹配成功可进入，匹配不成功进入login界面
      if(otherList.includes(to.path)){
        next()
        NProgress.done()
      }else{
        // 其他没有访问权限的页面将被重定向到登录页面
        next(`/login`)
        NProgress.done()
      }

    }
  }



})

router.afterEach(() => {
  // finish progress bar
  NProgress.done()

})
