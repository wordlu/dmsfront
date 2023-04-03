import { login, logout, getInfo,ResetToken, counters } from '@/api/user'
import { getToken, setToken, removeToken } from '@/utils/auth'
import router, { resetRouter } from '@/router'
import Cookies from 'js-cookie'
import axios from 'axios';
import $api from '@/jsonapi/api'

const state = {
  token: getToken(),
  name: '',
  avatar: '',
  introduction: '',
  roles: [],
  menuList:[],
  isNewTask:false,
  counters:[],
  System_id:null,
  webConfigure:{},
  communication:''
}

const mutations = {
  SET_TOKEN: (state, token) => {
    state.token = token
  },
  SET_INTRODUCTION: (state, introduction) => {
    state.introduction = introduction
  },
  SET_NAME: (state, name) => {
    state.name = name
  },
  SET_AVATAR: (state, avatar) => {
    state.avatar = avatar
  },
  SET_ROLES: (state, roles) => {
    state.roles = roles
  },
  SET_MENULIST:(state,menuList)=>{
    state.menuList = menuList
  },
  IS_NEW_TASK:(state,NewTask)=>{
    state.isNewTask = NewTask
  },
  SET_COUNTERS_INFO:(state,counters)=>{
    state.get_counters_info = counters
  },
  SET_SYSTEM_ID:(state,counters)=>{
    state.get_counters_info = counters
  },
  SET_WEB_CONFIGURE:(state,config)=>{
    state.webConfigure = config
  },
  SET_COMMUNICATION:(state,config)=>{
    state.communication = config
  }
}

const actions = {
  // 用户登录
  login({ commit }, userInfo) {
    const { account, password , system , department , ststemPrefix } = userInfo
    return new Promise((resolve, reject) => {
      login({ account: account, password: password
        ,department:department
      }).then(response => {
        const data = response
        Cookies.set('SET_SYSTEM_PREFIX', ststemPrefix)
        //获取权限信息存入本地
        localStorage.setItem('roles', JSON.stringify({roles:data.functions}))
        const roles= localStorage.getItem('roles')
        Cookies.set('name', data.name)
        Cookies.set('creater_id', data.creater_id)
        //获取token
        Cookies.set('Token', data.token)
        Cookies.set('update_time', data.update_time)
        Cookies.set('refresh_token', data.refresh_token)
        Cookies.set('USER_ID', data.id)
        //同步到全局变量
        commit('SET_ROLES', JSON.parse(roles))
        commit('SET_TOKEN', data.token)
        resolve(JSON.parse(roles))
      }).catch(error => {
        reject(error)
      })
    })
  },
  pageCounter({ commit }, pageInfo){
    const { pageName, pageUrl } = pageInfo
    return new Promise((resolve, reject) => {
      counters({name:pageName}).then(response=>{
        //存储页面访问记录
        // this.counters.push(response)
        // commit('SET_COUNTERS_INFO', this.counters)
      }).catch(error => {
        reject(error)
      })
    })
  },
  // 获取用户信息
  getInfo({ commit, state }) {
    return new Promise((resolve, reject) => {
      commit('SET_ROLES', localStorage.getItem('roles'))
      resolve(localStorage.getItem('roles'))
      // getInfo({token:state.token}).then(response => {
      //   const data = response
      //   const roles = data.route
      //   // const { roles, name, avatar, introduction } = data
      //   commit('SET_ROLES', JSON.parse(roles))
      //   resolve(JSON.parse(roles))
      // }).catch(error => {
      //   reject(error)
      // })
    })
  },
  // user logout
  logout({ commit, state, dispatch }) {
    return new Promise((resolve, reject) => {
      // logout(state.token).then(() => {
        commit('SET_TOKEN', '')
        commit('SET_ROLES', [])
        Cookies.remove('Token')
        Cookies.remove('refresh_token')
        resetRouter()
        dispatch('tagsView/delAllViews', null, { root: true })
        resolve('logout')
      // }).catch(error => {
      //   reject(error)
      // })
    })
  },

  // 重置登录状态
  resetToken({ commit,dispatch },refresh_token) {
    return new Promise((resolve, reject) => {
      login({ refresh_token: refresh_token }).then(async response => {
        const data = response
        //获取权限信息存入本地
        localStorage.setItem('roles',JSON.stringify({roles:data.functions}))
        const roles= localStorage.getItem('roles')
        Cookies.set('name',data.name)
        Cookies.set('creater_id',data.creater_id)
        //获取token
        Cookies.set('Token', data.token)
        Cookies.set('update_time',data.update_time)
        Cookies.set('refresh_token', data.refresh_token)
        //同步到全局变量
        commit('SET_ROLES', JSON.parse(roles))
        commit('SET_TOKEN', data.token)
        resolve(JSON.parse(roles))
      }).catch(error => {
        reject(error)
      })
    })
  },
  // dynamically modify permissions
  changeRoles({ commit, dispatch }) {
    return new Promise(async resolve => {
      await dispatch('resetToken',Cookies.get('refresh_token'))

      const roles = localStorage.getItem('roles')

      resetRouter()

      // generate accessible routes map based on roles
      const accessRoutes = await dispatch('permission/generateRoutes', roles, { root: true })

      // dynamically add accessible routes
      router.addRoutes(accessRoutes)

      // reset visited views and cached views
      dispatch('tagsView/delAllViews', null, { root: true })

      resolve('权限重置')
    })
  },
  //获取前端配置
  getConfigure({ commit, dispatch }){
    return new Promise(async (resolve,reject) => {
      axios('/front_end_configure/').then(res=>{
        commit('SET_WEB_CONFIGURE', res.data)
        Cookies.set('WEB_CONFIGURE',JSON.stringify(res.data))
        resolve(res.data)
      }).catch(error => {
        reject(error)
      })
    })
  },
  //获取前端配置
  getConfigure_sql({ commit, dispatch }){
    return new Promise(async (resolve,reject) => {
      // /micro_frontend/client/1/micro_frontend_conf/
      $api['findAll'](`/client/1/micro_frontend_conf`,{}).then(res=>{
        resolve(res.data)
      })
    })
  },
  //获取子应用的返回值
  getCommunication({ commit, dispatch },info){
    return new Promise(async resolve => {
      const { msg } = info
      if(msg == 'closeSelectedTag'){
        await dispatch('tagsView/delView', router.currentRoute, { root: true })
        commit('SET_COMMUNICATION', msg)
      }
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
