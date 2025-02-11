import { ssoLogin, login, getFrontendConfigs, fetchComponentsAction} from '@/api/user'
import { getToken } from '@/utils/auth'
import router, { resetRouter } from '@/router'
import Cookies from 'js-cookie'
import axios from 'axios';
import jsonApiStore from '@/jsonapi/lib/store'
import { api } from '@/jsonapi/api'
import $systemApi from '@/jsonapi/system'
import store from '@/store';
import { Message } from "element-ui";
import $pyQt from '@/pyQt/main'
import Layout1 from '@/layout'
import Layout2 from '@/layouts/layout2'
import Layout3 from '@/layouts/layout3'
import Layout5 from '@/layouts/layout5'
import Layout6 from '@/layouts/layout6'
import i18n from '@/lang'
import Vue from 'vue'
import { error } from 'jquery';
import keycloakInfo from '@/utils/setKeycloak'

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
  communication:'',
  microApp:[],
  registerMicroApps:[ //修改子框架
    // {
    //   name: "dm",
    //   entry: "http://localhost:9527/DataCollection_FrontEnd/",
    //   container: "#Appmicro",
    //   activeRule: "/DataCollection_FrontEnd",
    //   props:{}
    // },
    // {
    //   name: "ps",
    //   entry: "http://localhost:9533",
    //   container: "#Appmicro",
    //   activeRule: [],
    //   props:{}
    // },
    // {
    //   name: "sm",
    //   entry: "/Scene_FrontEnd/",
    //   container: "#Appmicro",
    //   activeRule: [],
    //   props:{}
    // },
    // {
    //   name: "kpi",
    //   entry: "http://localhost:9566/Kpi_FrontEnd/",
    //   container: "#Appmicro",
    //   activeRule: ["/kpi"],
    //   props:{}
    // },
    // {
    //   name: "pt",
    //   entry: "/Perception_training_management/",
    //   container: "#Appmicro",
    //   activeRule: ["/pt"],
    //   props:{}
    // },
    // {
    //   name: "pm_cexun",
    //   entry: "/cexun_pipeline_front_end/",
    //   container: "#Appmicro",
    //   activeRule: [],
    //   props:{}
    // },
    // {
    //   name: "pm_common",
    //   entry: "/common_pipeline_frontend/",
    //   container: "#Appmicro",
    //   type:'pipeline',
    //   defaultRule:'/sm/pipelineManage',
    //   activeRule: [],
    //   props:{}
    // },
    // {
    //   name: "version",
    //   entry: "/Version_FrontEnd/",
    //   container: "#Appmicro",
    //   activeRule: ["/project/versionManage"],
    //   props:{}
    // },
    // {
    //   // 算法感知评测
    //   name: "scriptPerceptualEvaluation",
    //   entry: "http://localhost:8087/apps/scriptPerceptualEvaluation",
    //   container: "#Appmicro",
    //   activeRule: [],
    //   props:{}
    // },
    // {
    //   name: "lable",//标注
    //   entry: "http://localhost:9985/Labeling_Platform/",
    //   container: "#Appmicro",
    //   activeRule: [],
    //   props:{}
    // },
    {
      // 日报
      name: "dailyReport",
      entry: "http://localhost:9333/DailyReport_FrontEnd/",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 项目
      name: "project",
      entry: "http://localhost:9081/apps/project",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 数据集
      name: "dataSet",
      entry: "http://localhost:9080/apps/dataSet",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 算法
      name: "script",
      entry: "http://localhost:9082/apps/script",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    // {
    //   name: "dataShow",
    //   entry: "http://localhost:8083/apps/dataShow",
    //   container: "#Appmicro",
    //   activeRule: [],
    //   props:{}
    // },
    {
      // 场景库
      name: "sceneLibrary",
      entry: "http://localhost:8084/apps/sceneLibrary",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // KPI
      name: "kpiManage",
      entry: "http://localhost:8084/apps/kpiManage/",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 真值库
      name: "preprocessed",
      entry: "http://localhost:9085/apps/preprocessed/",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 连接器
      name: "connector",
      entry: "http://localhost:8085/apps/connector",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 标签库
      name: "tagLibrary",
      entry: "http://localhost:8086/apps/tagLibrary",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 步骤列表
      name: "stepList",
      entry: "http://localhost:8088/apps/stepList/",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 标注 人员管理
      name: "manpowerSet",
      entry: "http://localhost:8090/apps/manpowerSet",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 标注 項目配置
      name: "projectConfig",
      entry: "http://localhost:8089/apps/projectConfig",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 标注 数据集
      name: "datasetStep",
      entry: " http://localhost:8091/apps/datasetStep",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 标注 任务管理
      name: "taskManage",
      entry: "http://localhost:8092/apps/taskManage",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 标注 工效统计
      name: "ergonomicStatistic",
      entry: "http://localhost:8093/apps/ergonomicStatistic",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 真值系统 数据集
      name: "truthValueDataset",
      entry: "http://localhost:8100/apps/truthValueDataset",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 场景库产品
      name: "sceneLibraryProject",
      entry: "http://localhost:8101/apps/sceneLibraryProject",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 场景库产品-存储管理
      name: "datastore",
      entry: "http://localhost:8094/apps/datastore",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 场景库产品-数据资产
      name: "dataasset",
      entry: "http://localhost:8095/apps/dataasset",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
    {
      // 场景库产品-数据治理
      name: "governance",
      entry: "http://localhost:8083/apps/governance",
      container: "#Appmicro",
      activeRule: [],
      props:{}
    },
  ],
  localeData_route_zh:{
    route:{}
  },
  localeData_route_en:{
    route:{}
  },
  communicationInfo:[],//显示隐藏相关
  Layouts:{
    layout1:Layout1,
    layout2:Layout2,
    layout3:Layout3,
    layout5: Layout5,
    layout6: Layout6,
  }
}

const mutations = {
  SET_MICROAPP: (state, microApp) => {
    state.microApp = microApp
  },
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
  },
  SET_COMMUNICATIONINFO:(state,config)=>{
    state.communicationInfo = config
  },
}

const actions = {
  // localhost用户登录
  login({ commit }, params) {
    let { account , password , department , systemId } = params
    return new Promise((resolve, reject) => {
      ssoLogin({
        // account: account,
        // password:password,
        // department:department
        client_id: keycloakInfo.client_name,
        username: account,
        password: password
      }).then(response => {
        const data = response
        const options = {
          domain: window.server.domain,
          path: "/",
        }
        const currentAccess = data.auth_info.resource_access[keycloakInfo.client_name]
        if(!currentAccess){
          store.dispatch('operation/logout').then(() => {
            Message({
              message: '该账号没有该系统的权限',
              type: 'error',
              duration: 2000,
              onClose: () => {location.href = keycloakInfo.logout}
            })
          })
          reject('该账号没有该系统的权限')
        }
        const currentRoles = currentAccess.roles.toString()
        //标注需要
        Cookies.set('roles', currentRoles, options)
        Cookies.set('account', data.auth_info.preferred_username, options)
        Cookies.set('Token', 'Bearer '+data.access_token, options) //日报SSO
        Cookies.set('refresh_token', data.refresh_token, options)
        // Cookies.set('systemId', systemId, options)

        Cookies.set('account', data.auth_info.preferred_username)
        Cookies.set('Token', 'Bearer '+data.access_token) //日报SSO
        Cookies.set('refresh_token', data.refresh_token)
        // Cookies.set('projectId', window.server.client_name)
        Cookies.set('roles', currentRoles)


        resolve(data)
      }).catch(error => {
        reject(error)
      })
    })
  },
  // 线上登录
  ssrlogin({ commit }, params) {
    let { code , redirect_uri , systemId } = params
    return new Promise((resolve, reject) => {
      ssoLogin({
        code: code,
        redirect_uri:redirect_uri,
        client_id: keycloakInfo.client_name
      }).then(response => {
        const data = response
        const options = {
          domain: window.server.domain,
          path: "/",
        }
        const currentAccess = data.auth_info.resource_access[keycloakInfo.client_name]
        if(!currentAccess){
          store.dispatch('operation/logout').then(() => {
            Message({
              message: '该账号没有该系统的权限',
              type: 'error',
              duration: 2000,
              onClose: () => {location.href = keycloakInfo.logout}
            })
          })
          reject('该账号没有该系统的权限')
        }
        const currentRoles = currentAccess.roles.toString()
         //标注需要
        Cookies.set('roles', currentRoles, options)
        Cookies.set('account', data.auth_info.preferred_username, options)
        Cookies.set('Token', 'Bearer '+data.access_token, options)//日报sso
        Cookies.set('refresh_token', data.refresh_token, options)
        // Cookies.set('systemId', systemId, options)

        Cookies.set('account', data.auth_info.preferred_username)
        Cookies.set('Token', 'Bearer '+data.access_token)//日报sso
        Cookies.set('refresh_token', data.refresh_token)
        // Cookies.set('systemId', systemId)
        // Cookies.set('projectId', window.server.client_name)

        Cookies.set('roles', currentRoles)

        resolve(data)
      }).catch(error => {
        console.log("wodelu:login")
        reject(error)
      })
    })
  },
  // pageCounter({ commit }, pageInfo){
  //   const { pageName, pageUrl } = pageInfo
  //   return new Promise((resolve, reject) => {
  //     counters({name:pageName}).then(response=>{
  //     }).catch(error => {
  //       reject(error)
  //     })
  //   })
  // },
  // 获取用户信息
  getInfo({ commit, state }) {
    return new Promise((resolve, reject) => {
      commit('SET_ROLES', Cookies.get('roles'))
      resolve(Cookies.get('roles'))
    })
  },
  // user logout
  logout({ commit, state, dispatch }) {
    return new Promise((resolve, reject) => {
      const options = {
        domain: window.server.domain,
        path: "/",
      }
      Cookies.remove('Token',options)
      Cookies.remove('refresh_token',options)
      Cookies.remove('systemId',options)
      Cookies.remove('roles',options)
      Cookies.remove('account',options)
      Cookies.remove('frontendArray',options)
      Cookies.remove('projectId',options)
      Cookies.remove('account_cn',options)

      Cookies.remove('Token')
      Cookies.remove('refresh_token')
      Cookies.remove('systemId')
      Cookies.remove('roles')
      Cookies.remove('account')
      Cookies.remove('frontendArray')
      Cookies.remove('projectId')
      Cookies.remove('account_cn')
    resolve('logout')
    })
  },
  // 重置登录状态
  resetToken({ commit },refresh_token) {
    return new Promise((resolve, reject) => {
      ssoLogin({
        refresh_token: refresh_token,
        client_id: keycloakInfo.client_name
       }).then(response => {
        console.log("wodelu:refresh_token")
        const data = response
        //获取权限信息存入本地
        localStorage.setItem('roles',JSON.stringify({roles:data.functions}))
        const roles= localStorage.getItem('roles')
        const options = {
          domain: window.server.domain,
          path: "/",
        }
        Cookies.set('name',data.name,options)
        Cookies.set('creater_id',data.creater_id,options)
        //获取token
        Cookies.set('Token', 'Bearer '+data.access_token,options) //日报sso
        Cookies.set('update_time',data.update_time,options)
        Cookies.set('refresh_token', data.refresh_token,options)

        Cookies.set('name',data.name)
        Cookies.set('creater_id',data.creater_id)
        //获取token
        Cookies.set('Token', 'Bearer '+data.access_token) //日报sso
        Cookies.set('update_time',data.update_time)
        Cookies.set('refresh_token', data.refresh_token)
        //同步到全局变量
        commit('SET_ROLES', JSON.parse(roles))
        commit('SET_TOKEN', data.access_token)
        location.reload()
        resolve(JSON.parse())
      }).catch(error => {
        if(process.env.NODE_ENV !== "development"){
          console.log('刷新退出');
          location.href = keycloakInfo.logout

        }
        reject(error)
      }).finally(()=>{
        console.log('刷新退出fin');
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
        const options = {
          domain: window.server.domain,
          path: "/",
        }
        Cookies.set('WEB_CONFIGURE',JSON.stringify(res.data),options)
        resolve(res.data)
      }).catch(error => {
        reject(error)
      })
    })
  },
  //获取前端配置
  getConfigure_sql({ commit, dispatch },systemId){
    return new Promise(async (resolve,reject) => {
      const cookie_name = 'manager,general,rdvp,presalemanager,depmanager'
      const account = Cookies.get('account')
      getFrontendConfigs().then(async res=>{
        //  日报和标注 获取权限
        const data = {
          LDProject: encodeURI(keycloakInfo.client_name)
        }
        const actionRes = await fetchComponentsAction(data)
        let frontendArray = actionRes.frontend //日报权限列表
        Cookies.set('frontendArray', frontendArray.toString());
        Cookies.set('projectId', window.server.client_name)
        // console.log(frontendArray,'frontendArray');
        if(frontendArray.length<1&&(keycloakInfo.project =='label'||keycloakInfo.client_name =='dailyReport')){
          store.dispatch('operation/logout').then(() => {
            Message({
              message: '无权限请重新登录',
              type: 'error',
              duration: 2000,
              onClose: () => {location.href = keycloakInfo.logout}
            })
          })
          reject('无权限请重新登录')
        }
        //日报和标注 权限结束
        const client = res;
        const accessRoutes = [];
        const micro_app = res.apps;
        const layoutname = res.layout.name;
        let setApps=[];
        let special=[];
        let layout;
        for(let key in state.Layouts){
          if(key == layoutname){
            layout = state.Layouts[key];
          }
        }
        for(let i=0;i<micro_app.length;i++){
          let development;
          let isfind = false;
          setApps[i] = new Object();
          setApps[i].name = micro_app[i].name;
          if(process.env.NODE_ENV === 'development'){
            state.registerMicroApps.forEach((item)=>{
              if(item.name == micro_app[i].name){
                setApps[i].entry = item.entry;
                development = item;
                isfind = true;
              }
            })
          }else{
            setApps[i].entry = "/apps" + micro_app[i].entry;
          }
          setApps[i].proxy = micro_app[i].proxy;
          setApps[i].container = "#Appmicro";
          setApps[i].activeRule = await setRouterPrefix(micro_app[i].menus);
          setApps[i].props = new Object();
          setApps[i].props.router = await setMicroRouter(micro_app[i].menus,layoutname);
          // 动态生成共享api
          jsonApiStore.prefixs.forEach((item)=>{
            setApps[i].props[`${item.api}`] = new api({alias:item.alias})
          })
          setApps[i].props.pyQt = $pyQt;
          
          setApps[i].props.menuList = state.menuList;
          setApps[i].props.icons = Vue.prototype.$icons;
          setApps[i].props.filter = Vue.prototype.$filter;
          // 增加显示隐藏设置的config
          setApps[i].props.setting = state.communicationInfo; // 显示隐藏相关communicationInfo-》setting
        }
        
        for(let i=0;i<setApps.length;i++){
          for(let j=0;j<special.length;j++){
            if(setApps[i].name == special[j].code.split('_')[1]){
              setApps[i].activeRule.push(`/${special[j].menu_code}${special[j].route.indexOf(':') != -1?special[j].route.split(':')[0]:special[j].route}`)
            }
          }
        }

        commit('SET_MICROAPP', setApps)

        async function setRouterPrefix(menu){
          let activeRule = []
          for(let i=0;i<menu.length;i++){
            for(let j=0;j<menu[i].pages.length;j++){
              if(menu[i].pages[j].code.indexOf('_') != -1){
                menu[i].pages[j].menu_code = menu[i].code
                special.push(menu[i].pages[j])
              }else{
                activeRule.push(`/${menu[i].code}${menu[i].pages[j].route.indexOf(':') != -1?menu[i].pages[j].route.split(':')[0]:menu[i].pages[j].route}`)
              }
            }
          }
          return activeRule;
        }

        async function setMicroRouter(menu){
          let router = []
          
          for(let i=0;i<menu.length;i++){
            if(menu[i].pages.length > 0){
              // 日报系统过滤
              if (keycloakInfo.client_name == 'dailyReport') {
                // 菜单设置过滤
                if (!frontendArray.includes(menu[i].menu_policy)) {
                  console.log('判断menu不存在',menu[i].menu_policy);
                  continue;
                }
              }
             // 日报过滤结束

              let tmp ={
                path:`/${menu[i].code}`,
                meta: {
                  title: menu[i].code,
                  icon: menu[i].code,
                  cat: menu[i].cat,
                  policy: menu[i].menuPolicy
                },
                name:menu[i].code,
                children:setPage(menu[i].pages,menu[i].code,menu[i].cat)
              }
              state.localeData_route_zh.route[menu[i].code] = menu[i].cnname
              state.localeData_route_en.route[menu[i].code] = menu[i].name
              router.push(tmp)
              setAccessRoutes(JSON.parse(JSON.stringify(tmp)))
            }
          }
          return router;
        }

        function setAccessRoutes(tmp){
          tmp.component = layout
          for(let i=0;i<tmp.children.length;i++){
            delete tmp.children[i].component;
          }
          if(tmp.meta.cat == 'menu'){
            state.menuList.push(tmp)
          }
          accessRoutes.push(tmp)
        }
        
        function setPage(pages,menu_code,cat){
          let pageRouter = []
          for(let i=0;i<pages.length;i++){
            //  日报系统过滤
            if (keycloakInfo.client_name =='dailyReport') {
              // 菜单设置过滤
              if (!frontendArray.includes(pages[i].page_policy)  ) {
                console.log('判断page无权限',pages[i].page_policy);
                continue;
              }else{
                console.log('判断page有权限',pages[i].page_policy);
              }
            }
            // 日报过滤结束
            pageRouter.push(
              {
                path:`/${menu_code}${pages[i].route}`,
                component_path: `@${pages[i].uri}`,
                name: `${pages[i].code}`,
                meta: { title: pages[i].code, icon: pages[i].code, affix: false , cat:cat },
                hidden:pages[i].hidden == 1?false:true,
              }
            )
            state.localeData_route_zh.route[pages[i].code] = pages[i].cnname;
            state.localeData_route_en.route[pages[i].code] = pages[i].name;
          }
          return pageRouter;
        }
        // 特殊项目：日报
        if (keycloakInfo.client_name =='dailyReport') {
          accessRoutes.push(
            {
              path: '/',
              component: layout,
              redirect: '/dailyReport-role/index',
              hidden:true,
              name:'Dashboard'
            }
          )
        }
        // 特殊项目：标注主项目
        else if (window.server.project === 'label') {
          accessRoutes.push(
            {
              path: '/',
              component: layout,
              redirect: '/project/taskManage',
              hidden:true,
              name:'Dashboard'
            }
          )
        }
        // 登录space项目，直接跳转详情页
        else if (window.server.category === 'workspace') {
          accessRoutes.push(
            {
              path: '/',
              component: layout,
              redirect: `/project/projectInfo/${window.server.client_name}`,
              hidden:true,
              name:'Dashboard'
            }
          )
        }
        else{
          let redirectPath = accessRoutes[0].children[0].path
          if (redirectPath.indexOf('/truthValueDataset/dataSetList') > -1) {
            redirectPath = `/truthValueDataset/dataSetList/ORIGIN`
          } else if (accessRoutes.find(it => it.path === '/sceneLibraryProject')) {
            redirectPath = `/sceneLibraryProject/overview`
          }
          accessRoutes.push(
            {
              path: '/',
              component: layout,
              redirect: redirectPath, //@wodelu: 此处跳转默认页面
              hidden:true,
              name:'Dashboard'
            }
          )
        }
        console.log(accessRoutes,'accessRoutes')
        console.log(state.localeData_route_zh,'state.localeData_route_zh')
        await i18n.mergeLocaleMessage('zh', state.localeData_route_zh)
        await i18n.mergeLocaleMessage('en', state.localeData_route_en)
        resolve(accessRoutes)
        //获取权限列表的请求
        // store.dispatch('operation/getActions')
      }).catch((err)=>{
        console.log("err====>",err)
        const options = {
          domain: window.server.domain,
          path: "/",
        }
        Cookies.remove('Token',options)
        Cookies.remove('refresh_token',options)
        Cookies.remove('systemId',options)
        Cookies.remove('roles',options)
        
        Cookies.remove('Token')
        Cookies.remove('refresh_token')
        Cookies.remove('systemId')
        Cookies.remove('roles')
      })
    })
  },
  // getConfigure_sql({ commit, dispatch },systemId){
  //   // 获取action 权限
  //   return new Promise(async (resolve,reject) => {
  //     // const cookie_name = Cookies.get('roles') ? Cookies.get('roles') : ''
  //     const cookie_name = 'manager,general,rdvp,presalemanager,depmanager'
  //     // $systemApi['findConfig']('client',systemId,['micro_frontend_conf'],cookie_name).then(async res=>{
  //     $systemApi['findSSOConfig']('client',systemId,['micro_frontend_conf'],cookie_name,keycloakInfo.client_name).then(async res=>{
  //       // 日报和标注 获取权限
  //       const data = {
  //         LDProject: encodeURI(keycloakInfo.client_name)
  //       }
  //       const actionRes = await fetchComponentsAction(data)
  //       let frontendArray = actionRes.frontend //日报权限列表
  //       Cookies.set('frontendArray', frontendArray.toString());
  //       Cookies.set('projectId', window.server.client_name)
  //       // console.log(frontendArray,'frontendArray');
  //       if(frontendArray.length<1&&(keycloakInfo.project =='label'||keycloakInfo.client_name =='dailyReport')){
  //         store.dispatch('operation/logout').then(() => {
  //           Message({
  //             message: '无权限请重新登录',
  //             type: 'error',
  //             duration: 2000,
  //             onClose: () => {location.href = keycloakInfo.logout}
  //           })
  //         })
  //         reject('无权限请重新登录')
  //       }
  //       //日报和标注 权限结束

  //       const client = res.client;
  //       const accessRoutes = [];
  //       const micro_app = res.client.micro_app;
  //       let setApps=[];
  //       let special=[];
  //       let layout;
  //       for(let key in state.Layouts){
  //         if(key == client.layout[0].layout_name){
  //           layout = state.Layouts[key];
  //         }
  //       }
  //       for(let i=0;i<micro_app.length;i++){
  //         let development;
  //         let isfind = false;
  //         setApps[i] = new Object();
  //         setApps[i].name = micro_app[i].app_name;
  //         if(process.env.NODE_ENV === 'development'){
  //           state.registerMicroApps.forEach((item)=>{
  //             if(item.name == micro_app[i].app_name){
  //               setApps[i].entry = item.entry;
  //               development = item;
  //               isfind = true;
  //             }
  //           })
  //         }else{
  //           setApps[i].entry = "/apps" + micro_app[i].entry;
  //         }
  //         setApps[i].proxy = micro_app[i].proxy;
  //         setApps[i].container = "#Appmicro";
  //         setApps[i].activeRule = await setRouterPrefix(micro_app[i].menu);
  //         setApps[i].props = new Object();
  //         setApps[i].props.router = await setMicroRouter(micro_app[i].menu,client.layout[0].layout_name);
  //         // 动态生成共享api
  //         jsonApiStore.prefixs.forEach((item)=>{
  //           setApps[i].props[`${item.api}`] = new api({alias:item.alias})
  //         })
  //         setApps[i].props.pyQt = $pyQt;

  //         setApps[i].props.menuList = state.menuList;
  //         setApps[i].props.icons = Vue.prototype.$icons;
  //         setApps[i].props.filter = Vue.prototype.$filter;
  //         // 增加显示隐藏设置的config
  //         setApps[i].props.setting = state.communicationInfo; // 显示隐藏相关communicationInfo-》setting
  //       }

  //       for(let i=0;i<setApps.length;i++){
  //         for(let j=0;j<special.length;j++){
  //           if(setApps[i].name == special[j].page_code.split('_')[1]){
  //             setApps[i].activeRule.push(`/${special[j].menu_code}${special[j].route.indexOf(':') != -1?special[j].route.split(':')[0]:special[j].route}`)
  //           }
  //         }
  //       }

  //       commit('SET_MICROAPP', setApps)

  //       async function setRouterPrefix(menu){
  //         let activeRule = []
  //         for(let i=0;i<menu.length;i++){
  //           for(let j=0;j<menu[i].page.length;j++){
  //             if(menu[i].page[j].page_code.indexOf('_') != -1){
  //               menu[i].page[j].menu_code = menu[i].menu_code
  //               special.push(menu[i].page[j])
  //             }else{
  //               activeRule.push(`/${menu[i].menu_code}${menu[i].page[j].route.indexOf(':') != -1?menu[i].page[j].route.split(':')[0]:menu[i].page[j].route}`)
  //             }
  //           }
  //         }
  //         return activeRule;
  //       }

  //       async function setMicroRouter(menu){
  //         let router = []

  //         for(let i=0;i<menu.length;i++){
  //           if(menu[i].page.length > 0){
  //             //  日报系统过滤
  //             if (keycloakInfo.client_name =='dailyReport') {
  //                // 菜单设置过滤
  //               if (!frontendArray.includes(menu[i].menu_policy)  ) {
  //                 console.log('判断menu不存在',menu[i].menu_policy);
  //                 continue;
  //               }else{
  //                 console.log('判断menu存在',menu[i].menu_policy);
  //               }
  //             }
  //             // 日报过滤结束
  //             let tmp ={
  //               path:`/${menu[i].menu_code}`,
  //               meta: {
  //                 title: menu[i].menu_code,
  //                 icon: menu[i].menu_code,
  //                 cat: menu[i].cat,
  //                 policy: menu[i].menu_policy,
  //                 index:menu[i].index
  //               },
  //               name:menu[i].menu_code,
  //               children:setPage(menu[i].page,menu[i].menu_code,menu[i].cat)
  //             }
  //             state.localeData_route_zh.route[menu[i].menu_code] = menu[i].menu_cn_name
  //             state.localeData_route_en.route[menu[i].menu_code] = menu[i].menu_name
  //             router.push(tmp)
  //             setAccessRoutes(JSON.parse(JSON.stringify(tmp)))
  //           }
  //         }
  //         return router;
  //       }

  //       function setAccessRoutes(tmp){
  //         tmp.component = layout
  //         for(let i=0;i<tmp.children.length;i++){
  //           delete tmp.children[i].component;
  //         }
  //         if(tmp.meta.cat == 'menu'){
  //           console.log(tmp,'tmp')
  //           state.menuList.push(tmp)
  //         }
  //         accessRoutes.push(tmp)
  //       }

  //       function setPage(pages,menu_code,cat){
  //         let pageRouter = []
  //         for(let i=0;i<pages.length;i++){
  //           //  日报系统过滤
  //           if (keycloakInfo.client_name =='dailyReport') {
  //             // 菜单设置过滤
  //             if (!frontendArray.includes(pages[i].page_policy)  ) {
  //               console.log('判断page无权限',pages[i].page_policy);
  //               continue;
  //             }else{
  //               console.log('判断page有权限',pages[i].page_policy);
  //             }
  //           }
  //           // 日报过滤结束
  //           pageRouter.push(
  //             {
  //               path:`/${menu_code}${pages[i].route}`,
  //               component_path: `@${pages[i].uri}`,
  //               name: `${pages[i].page_code}`,
  //               meta: { title: pages[i].page_cn_name, icon: pages[i].page_code, affix: false , cat:cat },
  //               hidden:pages[i].hidden == 1?false:true,
  //             }
  //           )
  //           state.localeData_route_zh.route[pages[i].page_code] = pages[i].page_cn_name;
  //           state.localeData_route_en.route[pages[i].page_code] = pages[i].page_name;
  //         }
  //         return pageRouter;
  //       }
  //       // 特殊项目：日报
  //       if (keycloakInfo.client_name =='dailyReport') {
  //         accessRoutes.push(
  //           {
  //             path: '/',
  //             component: layout,
  //             redirect: '/dailyReport-role/index',
  //             hidden:true,
  //             name:'Dashboard'
  //           }
  //         )
  //       }
  //       // 特殊项目：标注主项目
  //       else if (window.server.project === 'label') {
  //         accessRoutes.push(
  //           {
  //             path: '/',
  //             component: layout,
  //             redirect: '/project/taskManage',
  //             hidden:true,
  //             name:'Dashboard'
  //           }
  //         )
  //       }
  //       // 登录space项目，直接跳转详情页
  //       else if (window.server.category === 'workspace') {
  //         accessRoutes.push(
  //           {
  //             path: '/',
  //             component: layout,
  //             redirect: `/project/projectInfo/${window.server.client_name}`,
  //             hidden:true,
  //             name:'Dashboard'
  //           }
  //         )
  //       }
  //       else{
  //         let redirectPath = accessRoutes[0].children[0].path
  //         if (redirectPath.indexOf('/truthValueDataset/dataSetList') > -1) {
  //           redirectPath = `/truthValueDataset/dataSetList/ORIGIN`
  //         } else if (accessRoutes.find(it => it.path === '/sceneLibraryProject')) {
  //           redirectPath = `/sceneLibraryProject/overview`
  //         }
  //         accessRoutes.push(
  //           {
  //             path: '/',
  //             component: layout,
  //             redirect: redirectPath, //@wodelu: 此处跳转默认页面
  //             hidden:true,
  //             name:'Dashboard'
  //           }
  //         )
  //       }
  //       console.log(accessRoutes,'accessRoutes')
  //       await i18n.mergeLocaleMessage('zh', state.localeData_route_zh)
  //       await i18n.mergeLocaleMessage('en', state.localeData_route_en)
  //       resolve(accessRoutes)
  //     }).catch((err)=>{
  //       const options = {
  //         domain: window.server.domain,
  //         path: "/",
  //       }
  //       Cookies.remove('Token',options)
  //       Cookies.remove('refresh_token',options)
  //       Cookies.remove('systemId',options)
  //       Cookies.remove('roles',options)
  //       Cookies.remove('account_cn', options)

  //       Cookies.remove('Token')
  //       Cookies.remove('refresh_token')
  //       Cookies.remove('systemId')
  //       Cookies.remove('account_cn')
  //       Cookies.remove('roles')
  //       Cookies.remove('frontendArray')
  //       Cookies.remove('account')
  //       // location.href = this.$keycloak.logout
  //     })
  //   })
  // },
  getCommandInfo({ commit, dispatch }){
    return new Promise(async (resolve,reject) => {
      $systemApi.getComponent('component',{client_id:Cookies.get('systemId')}).then(res=>{
        commit('SET_COMMUNICATIONINFO',res.data)
        resolve(res.data)
      }).catch((error)=>{
        reject(error)
      })
    })
  },
  setMicroApps({ commit, dispatch },setApps){
    return new Promise(async resolve => {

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
