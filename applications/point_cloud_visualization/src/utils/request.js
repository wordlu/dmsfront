import axios from 'axios'
import jsCookie from "js-cookie"

const request = axios.create({
	timeout: 3600000,
	// baseURL:'/api' //dms
	baseURL:`http://loggertrash/api`, // loggertrash

})

request.interceptors.request.use( config => {
  let token =  jsCookie.get('Token');
  if(token){
    config.headers.Authorization = token
  }
  return config
},
error => {
  console.log(error) // for debug
  return Promise.reject(error)
})

export default request;