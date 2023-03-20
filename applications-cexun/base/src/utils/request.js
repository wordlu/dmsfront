import axios from 'axios'
import { Message , MessageBox } from 'element-ui'
import store from '@/store'

let systemPath;
if(sessionStorage.getItem('SET_SYSTEM_ID') == 1){
  systemPath = '/site1'
}else if(sessionStorage.getItem('SET_SYSTEM_ID') == 2){
  systemPath = '/site2'
}else{
  systemPath = ''
}
let resetTokenExpire = 0
// create an axios instance
const service = axios.create({
  // baseURL: systemPath, // url = base url + request url
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 5000000 // request timeout
})

service.interceptors.request.use( config => {
  let token =  sessionStorage.getItem('Token');
  if(token){
    config.headers.Authorization = token
  }
  return config
},
error => {
  // do something with request error
  console.log(error) // for debug
  return Promise.reject(error)
})

// response interceptor
service.interceptors.response.use(
  response => {
    const res = response.data
    if(res.hasOwnProperty('status_code') == true){
      if (res.status_code !== 200 && res.status_code !== 201) {
        if(res.code === 'Ok' || res.status == 1){
          return res
        }
        return Promise.reject(new Error(res.message || 'Error'))
      }else {
        return res
      }
    }else{
      return res
    }
    // if the custom code is not 1000, it is judged as an error.

  },
  async(error) => {
    const res = (error.response || {}).data || {};
    const message = res.code ? res.message : error.message;
     console.log('err:' + error) // for debug
    if(error == 'Error: Request failed with status code 401'){
      if(sessionStorage.getItem('refresh_token')){
        await store.dispatch('operation/resetToken',sessionStorage.getItem('refresh_token')).then(() => {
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

export default service
