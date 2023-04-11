import axios from "axios";
import { MessageBox } from "element-ui";
import store from "@/store";
let resetTokenExpire = 0

// create an axios instance
const service = axios.create({
  // baseURL: '/site1', // url = base url + request url
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 50000 // request timeout
});

service.interceptors.request.use(
  config => {
    let token = sessionStorage.getItem("Token");
    config.baseURL = '/site1'
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  error => {
    console.log(error);
    return Promise.reject(error);
  }
);

// response interceptor
service.interceptors.response.use(
  response => {
    const res = response.data;
    if (res.hasOwnProperty("status_code") == true) {
      if (res.status_code !== 200 && res.status_code !== 201) {
        if (res.code === "Ok" || res.status == 1) {
          return res;
        }
        return Promise.reject(new Error(res.message || "Error"));
      } else {
        return res;
      }
    } else {
      return res;
    }
  },
  error => {
    const res = (error.response || {}).data || {};
    const message = res.code ? res.message : error.message;
    console.log(res.code,'res.code')
    if(error == `Error: Request failed with status code 401`){
      if(sessionStorage.getItem('refresh_token')){
        store.dispatch('user/resetToken',sessionStorage.getItem('refresh_token')).then(() => {
          console.log('kpi 刷新')
          location.reload()
        })
      }else{
        MessageBox.alert('登录过期请重新登录', '登录过期', {
          confirmButtonText: '确定',
          callback: action => {
            store.dispatch('user/logout').then(() => {
              location.reload()
              resetTokenExpire = 0
            })
          }
        });
      }
    }
    return Promise.reject(res, message)
  }
);

export default service;
