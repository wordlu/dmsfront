import { login, logout, getInfo,ResetToken, counters } from '@/api/user'
import { getToken, setToken, removeToken } from '@/utils/auth'
import router, { resetRouter } from '@/router'
import axios from 'axios';
import Cookies from 'js-cookie'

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
  microApp:[
    {
      name: "dm",
      entry: "/site1/DataCollection_FrontEnd/",
      container: "#Appmicro",
      activeRule: "/site1/dm"
    },
    {
      name: "sm",
      entry: "/site1/Scene_FrontEnd/",
      container: "#Appmicro",
      activeRule: "/site1/sm"
    },
    {
      name: "kpi",
      entry: "/site1/Kpi_FrontEnd/",
      container: "#Appmicro",
      activeRule: "/site1/kpi"
    }
  ],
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
    const { account, password , system , department } = userInfo
    return new Promise((resolve, reject) => {
      login({ account: account, password: password
        ,department:department
      }).then(response => {
        const data = response
        //获取权限信息存入本地
        sessionStorage.setItem('roles',JSON.stringify({roles:data.functions}))
        const roles= sessionStorage.getItem('roles')
        sessionStorage.setItem('name',data.name)
        sessionStorage.setItem('creater_id',data.creater_id)
        //获取token
        sessionStorage.setItem('Token', data.token)
        sessionStorage.setItem('update_time',data.update_time)
        sessionStorage.setItem('refresh_token', data.refresh_token)
        sessionStorage.setItem('SET_SYSTEM_ID',system)
        sessionStorage.setItem('USER_ID',data.id)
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
      commit('SET_ROLES', sessionStorage.getItem('roles'))
      resolve(sessionStorage.getItem('roles'))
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
        sessionStorage.removeItem('Token')
        sessionStorage.removeItem('refresh_token')
        sessionStorage.clear();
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
        sessionStorage.setItem('roles',JSON.stringify({roles:data.functions}))
        const roles= sessionStorage.getItem('roles')
        sessionStorage.setItem('name',data.name)
        sessionStorage.setItem('creater_id',data.creater_id)
        //获取token
        sessionStorage.setItem('Token', data.token)
        sessionStorage.setItem('update_time',data.update_time)
        sessionStorage.setItem('refresh_token', data.refresh_token)
        // sessionStorage.setItem('SET_SYSTEM_ID',system)
        //同步到全局变量
        commit('SET_ROLES', JSON.parse(roles))
        commit('SET_TOKEN', data.token)

        // resetRouter()

        // // generate accessible routes map based on roles
        // const accessRoutes = await dispatch('permission/generateRoutes', roles, { root: true })

        // // dynamically add accessible routes
        // router.addRoutes(accessRoutes)

        // // reset visited views and cached views
        // dispatch('tagsView/delAllViews', null, { root: true })

        resolve(JSON.parse(roles))
        // location.reload()
      }).catch(error => {
        reject(error)
      })
    })
  },
  // dynamically modify permissions
  changeRoles({ commit, dispatch }) {
    return new Promise(async resolve => {
      await dispatch('resetToken',sessionStorage.getItem('refresh_token'))

      const roles = sessionStorage.getItem('roles')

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
    return new Promise(async resolve => {
      axios('/front_end_configure/').then(res=>{
        commit('SET_WEB_CONFIGURE', res.data)
        sessionStorage.setItem('WEB_CONFIGURE',JSON.stringify(res.data))
        resolve(res.data)
      }).catch(error => {
        reject(error)
      })
      resolve()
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
