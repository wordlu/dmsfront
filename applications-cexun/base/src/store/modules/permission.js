/*
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2022-01-13 11:32:36
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \data-management-system\src\store\modules\permission.js
 */
import { constantRoutes } from '@/router'
import Layout from '@/layout'
/**
 * Use meta.role to determine if the current user has permission
 * @param roles
 * @param route
 */
function hasPermission(route){
  let roles = ['GET', 'DELETE', 'POST', 'PUT', 'GETS']
  if(route.is_delete == 0){
    if(route.methods){
      return roles.some(role => route.methods.includes(role))
    }else{
      return false
    }
  }else{
    return false
  }
}

function ProcessingRouterparameters(name){
  let newName = null
  if(name.indexOf('/:id') !== -1){
    newName = name.substring(0,name.indexOf('/'))
    return newName;
  }else{
    return name;
  }
}

/**
 * Filter asynchronous routing tables by recursion
 * @param routes asyncRoutes
 * @param roles
 */
//筛选异步路由
export function filterAsyncRoutes(routes) {
  let WEB_CONFIGURE = JSON.parse(sessionStorage.getItem('WEB_CONFIGURE'))
  let res = []
  let systemPath;
  if(sessionStorage.getItem('SET_SYSTEM_ID') == 1){
    systemPath = '/site1'
  }else if(sessionStorage.getItem('SET_SYSTEM_ID') == 2){
    systemPath = '/site2'
  }else{
    systemPath = ''
  }
  console.log(WEB_CONFIGURE,'WEB_CONFIGURE.external_system.systems')
  routes.roles.forEach(route => {
    const tmp = { ...route }
    if(hasPermission(tmp)){
      if(tmp.parent_id == 0){
        if(tmp.url.substring(tmp.url.indexOf('_')+1,tmp.url.lastIndexOf('_')) !== 'user'){
          res.push({
            path: systemPath+'/'+tmp.url.substring(tmp.url.indexOf('_')+1,tmp.url.lastIndexOf('_'))+'/'+tmp.url.substring(tmp.url.lastIndexOf('_')+1),
            component: Layout,
            name: tmp.url,
            meta: { title: tmp.url.substring(tmp.url.lastIndexOf('_')+1), icon: tmp.url.substring(tmp.url.lastIndexOf('_')+1) },
            children: [],
            id:tmp.id
          })
        }else{
          res.push({
            path: '/main'+'/'+tmp.url.substring(tmp.url.indexOf('_')+1,tmp.url.lastIndexOf('_'))+'/'+tmp.url.substring(tmp.url.lastIndexOf('_')+1),
            component: Layout,
            name: tmp.url,
            meta: { title: tmp.url.substring(tmp.url.lastIndexOf('_')+1), icon: tmp.url.substring(tmp.url.lastIndexOf('_')+1) },
            children: [],
            id:tmp.id
          })
        }
      }else{
        if(tmp.url.substring(0,tmp.url.indexOf('_')) == 'webPage'){
          for(let i=0;i<res.length;i++){
            if(res[i].id == tmp.parent_id){
              res[i].children.push({
                path: ''+res[i].path+'/'+tmp.url.substring(tmp.url.lastIndexOf('_')+1),
                name: tmp.url,
                meta: {
                  title: ProcessingRouterparameters(tmp.url.substring(tmp.url.lastIndexOf('_')+1)),
                  icon: ProcessingRouterparameters(tmp.url.substring(tmp.url.lastIndexOf('_')+1))
                },
                id:tmp.id
              })
            }
          }
        }else if(tmp.url.substring(0,tmp.url.indexOf('_')) == '.webPage'){
          for(let i=0;i<res.length;i++){
            if(res[i].id == tmp.parent_id){
              let name = tmp.url.split('.').join('')
              res[i].children.push({
                path: ''+res[i].path+'/'+tmp.url.substring(tmp.url.lastIndexOf('_')+1),
                name: name.indexOf(':') !== -1?name.substring(0,name.indexOf(':')-1):name,
                meta: {
                  title: ProcessingRouterparameters(tmp.url.substring(tmp.url.lastIndexOf('_')+1)),
                  icon: ProcessingRouterparameters(tmp.url.substring(tmp.url.lastIndexOf('_')+1))
                },
                id:tmp.id,
                hidden:true
              })
            }
          }
        }
      }
    }
  });
  console.log(WEB_CONFIGURE.external_system.systems,'WEB_CONFIGURE.external_system.systems')
  if(WEB_CONFIGURE.external_system.systems && WEB_CONFIGURE.external_system.systems.length > 0){
    WEB_CONFIGURE.external_system.systems.forEach((item,index)=>{
      res.push({
        path: item.entry,
        component: Layout,
        name: item.systemName,
        children:[],
        meta: { title: item.systemName, icon: item.systemName },
        type:'external_system'
      })
    })
  }
  for(let i=0;i<res.length;i++){
    if(res[i].children.length > 0){
      for(let j=0;j<res[i].children.length;j++){
        if(!res[i].children[j].hidden || res[i].children == 1){
          res[i].redirect = res[i].children[j].path
          break;
        }else{
        }
      }
    }
  }
  return res
}

const state = {
  routes: [],
  addRoutes: []
}

const mutations = {
  SET_ROUTES: (state, routes) => {
    state.addRoutes = routes
    state.routes = constantRoutes.concat(routes)
  }
}

const actions = {
  // 生成路由
  // @wodelu: TODO
  generateRoutes({ commit }, asyncRoutes) {
    return new Promise(resolve => {
      console.log('generateRoutes 1')
      asyncRoutes = JSON.parse(asyncRoutes)
      let accessedRoutes;
      if(asyncRoutes.roles.length !== 0){
        accessedRoutes = filterAsyncRoutes(asyncRoutes)
      }else{
        accessedRoutes = constantRoutes
      }
      
      commit('SET_ROUTES', accessedRoutes)
      resolve(accessedRoutes)
    })
  },
  PermissioniFltering({commit}, roles) {
    return new Promise(resolve => {
      // console.log(roles,'roles')
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
