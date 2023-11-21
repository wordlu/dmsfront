import axios from 'axios'
import { Message , MessageBox } from 'element-ui'
import store from '@/store'
import Cookies from 'js-cookie'
let resetTokenExpire = 0
// create an axios instance
const service = axios.create({
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 5000 // request timeout
})

service.interceptors.request.use( config => {
  let token = Cookies.get('Token');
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
    console.log(res.code);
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
    let error_response = error.response
    if (!error_response) {
      Message({
        message: error.message,
        type: 'error'
      })
      return Promise.reject(error)
    }
    let error_data = error_response.data
    let error_code = error_response.status
    if(error_code){
      if(error_code == 401){
        store.dispatch('operation/resetToken',Cookies.get('refresh_token')).then(() => {}).catch(error=>{
          store.dispatch('operation/logout').then(() => {
            location.reload()
          })
          // 退出时调用keycloak 登出接口
          location.href = keycloakInfo.logout;
        })
        location.href = keycloakInfo.logout_redirect_uri;
      }
    }
    console.log('error', error)
    if (error_data.errors) {
      if(error_data.errors.length == 1){
        Message({
          message: error_data.errors[0].detail,
          type: 'error'
        })
      }else{
        // Work with each error from the JSONAPI 'errors' array
        let errors;
        for (let i=0;i<error_data.errors.length;i++) {
          errors += `<div style="color:red;padding:5px"> ${i}. ${error_data.errors[i].detail} </div>`
        }
        //Notification
        Notification({
          title: 'error',
          dangerouslyUseHTMLString: true,
          message: errors,
          type: 'error'
        });
      }
    } else if(error_data.errorMessage){
      Message({
        message: error_data.errorMessage,
        type: 'error'
      })
    } else {
      // Some other type of error
      Message({
        message: `服务器内部错误，请联系相关部门解决\n${error_data}`,
        type: 'error'
      })
    }
    return Promise.reject(error)
  }

)

export default service
