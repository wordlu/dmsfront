import axios from 'axios'
import Cookies from 'js-cookie'


// create an axios instance
const service = axios.create({
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 50000 // request timeout
})

service.interceptors.request.use( config => {
  let token =  Cookies.get('token');
  config.baseURL = process.env.VUE_APP_BASE_API
  if(token){
    config.headers.Authorization = token
  }
  return config
},
error => {
  console.log(error)
  return Promise.reject(error)
})

// response interceptor
service.interceptors.response.use(
  response => {
    const res = response.data
    return res
  },
  error => {
    const res = (error.response || {}).data || {};
    const message = res.code ? res.message : error.message;
    return Promise.reject(res,message)
  }
)

export default service
