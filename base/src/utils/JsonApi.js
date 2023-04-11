import axios from 'axios'
import store from '@/store'
import Cookies from 'js-cookie'

let SET_SYSTEM_PREFIX = ''
if(Cookies.get('SET_SYSTEM_PREFIX')){
  SET_SYSTEM_PREFIX = Cookies.get('SET_SYSTEM_PREFIX')
}

const JsonApiService = axios.create({
  headers: {
    'Content-Type':'application/vnd.api+json'
  },
  // baseURL:"http://10.86.24.128:9527/ld_front/micro_frontend",
  // baseURL: process.env.NODE_ENV === 'development'?'http://192.168.1.36:7000/api/ld_dms_server/ld_dm':`${SET_SYSTEM_PREFIX}/api/ld_dms_server/ld_dm`,
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 5000 // request timeout
})

JsonApiService.interceptors.request.use( config => {
  let token = Cookies.get('Token');
  //set token and language
  if(token){
    // token
    config.headers.Authorization = token
    // Accept-Language
    config.headers['Accept-Language'] = store.getters.language =='zh'?'zh-hans':'en-us'
  }
  return config
},
error => {
  // do something with request error
  console.log(error) // for debug
  return Promise.reject(error)
})

// response interceptor
JsonApiService.interceptors.response.use(
  response => {
    return response
  },
  async(error) => {
    const res = (error.response || {}).data || {};
    const message = res.code ? res.message : res.errors ? res.errors:error.message;
    if(error == 'Error: Request failed with status code 401'){
      if(Cookies.get('refresh_token')){
        await store.dispatch('operation/resetToken',Cookies.get('refresh_token')).then(() => {
          console.log('重新登录了')
        })
      }else{
        MessageBox.alert('登录过期请重新登录', '登录过期', {
          confirmButtonText: '确定',
          callback: action => {
            store.dispatch('operation/logout').then(() => {
              location.reload()
              resetTokenExpire = 0
            })
          }
        });
      }
    }
    // return handleResponseError(res, message);
    return Promise.reject(res,message)
  }
)
export default JsonApiService;
