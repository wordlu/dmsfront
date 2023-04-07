import { login, logout, getInfo, ResetToken } from "@/api/user";
import { getToken, setToken, removeToken } from "@/utils/auth";
import router, { resetRouter } from "@/router";
import axios from 'axios';
import Cookies from "js-cookie";

const state = {
  token: getToken(),
  name: "",
  avatar: "",
  introduction: "",
  roles: [],
  menuList: [],
  isNewTask: false,
  webConfigure:{}
};

const mutations = {
  SET_TOKEN: (state, token) => {
    state.token = token;
  },
  SET_INTRODUCTION: (state, introduction) => {
    state.introduction = introduction;
  },
  SET_NAME: (state, name) => {
    state.name = name;
  },
  SET_AVATAR: (state, avatar) => {
    state.avatar = avatar;
  },
  SET_ROLES: (state, roles) => {
    state.roles = roles;
  },
  SET_MENULIST: (state, menuList) => {
    state.menuList = menuList;
  },
  IS_NEW_TASK: (state, NewTask) => {
    state.isNewTask = NewTask;
  },
  SET_WEB_CONFIGURE:(state,config)=>{
    state.webConfigure = config
  }
};

const actions = {
  // 用户登录
  // login({ commit }, userInfo) {
  //   const { user_name, password } = userInfo
  //   return new Promise((resolve, reject) => {
  //     login({ user_name: user_name, password: password }).then(response => {
  //       const data = response
  //       const roles= data.route
  //       sessionStorage.setItem('corporation',roles[0])
  //       commit('SET_TOKEN', data.token)
  //       // setToken(data.token)
  //       sessionStorage.setItem('Token', data.token)
  //       sessionStorage.setItem('refresh_token', data.refresh_token)
  //       resolve()
  //     }).catch(error => {
  //       reject(error)
  //     })
  //   })
  // },
  // 用户登录
  login({ commit }, userInfo) {
    const { account, password } = userInfo;
    return new Promise((resolve, reject) => {
      login({ account: account, password: password })
        .then(response => {
          const data = response;
          sessionStorage.setItem("roles", "研发");
          const roles = sessionStorage.getItem("roles");
          sessionStorage.setItem("name", data.name);
          sessionStorage.setItem("Token", data.token);
          sessionStorage.setItem("update_time", data.update_time);
          sessionStorage.setItem("refresh_token", data.refresh_token);
          // commit('SET_ROLES', ['研发'])
          commit("SET_TOKEN", data.token);
          resolve(["研发"]);
        })
        .catch(error => {
          reject(error);
        });
    });
  },
  // 获取用户信息
  getInfo({ commit, state }) {
    return new Promise((resolve, reject) => {
      // getInfo({token:state.token}).then(response => {
      //   const data = response
      //   const roles = data.route
      //   // const { roles, name, avatar, introduction } = data
      commit("SET_ROLES", ["研发"]);
      resolve(["研发"]);
      // }).catch(error => {
      //   reject(error)
      // })
    });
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
  resetToken({ commit },refresh_token) {
    return new Promise((resolve, reject) => {
      login({ refresh_token: refresh_token }).then(response => {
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
        resolve(JSON.parse(roles))
        // location.reload()
      }).catch(error => {
        sessionStorage.removeItem('refresh_token')
        reject(error)
      })
    })
  },
  //前端配置文件
  getConfigure({ commit, dispatch }){
    return new Promise(async (resolve,reject) => {
      axios('/front_end_configure/').then(res=>{
        commit('SET_WEB_CONFIGURE', res.data)
        sessionStorage.setItem('WEB_CONFIGURE',JSON.stringify(res.data))
        resolve()
      }).catch(error => {
        reject(error)
      })
      resolve()
    })
  },

  // 权限切换
  changeRoles({ commit, dispatch }, role) {
    return new Promise(async resolve => {
      const token = role + "-token";
      commit("SET_TOKEN", token);
      resetRouter();
      const accessRoutes = await dispatch("permission/generateRoutes", roles, {
        root: true
      });
      router.addRoutes(accessRoutes);
      dispatch("tagsView/delAllViews", null, { root: true });
      resolve();
    });
  },
  //语言监听自动选取en or ch的字段
  langIsEnOrCh({ commit, dispatch }, language , arg ) {
    
  }
};

export default {
  namespaced: true,
  state,
  mutations,
  actions
};
