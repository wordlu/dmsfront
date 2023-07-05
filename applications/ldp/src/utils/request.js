import axios from "axios";
import { MessageBox, Message } from "element-ui";
import store from "@/store";
import { getToken } from "@/utils/auth";
import Cookies from "js-cookie";
let resetTokenExpire = 0


// create an axios instance
const service = axios.create({
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 50000, // request timeout
  autoHandleError: true  // 是否自动处理错误弹窗
});

service.interceptors.request.use(
  config => {
    let token = Cookies.get("Token");
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  error => {
    // do something with request error
    console.log(error); // for debug
    return Promise.reject(error);
  }
);

const error_types = {
  Info: { color: 'black', 'text': '信息' },
  Warning: { color: 'blue', 'text': '警告' },
  Error: { color: 'red', 'text': '错误' }
}

export function messagebox_error(error_message) {
  var error_tbody = error_message.map(item => `<tr>
      <td style="color: ${error_types[item.type].color}">${error_types[item.type].text}</td>
      <td style="word-break: break-all;">${item.text}</td>
    </tr>`).join('');
  const messages = `<table style="text-align: center;" >
        <thead style="background-color: #7dafdd">
          <tr><td width="50px">类型</td><td width="700px">内容</td></tr>
        </thead>
        <tbody>${error_tbody}</tbody>
      </table>`;
  MessageBox({
    title: '非常抱歉, 系统发生了错误',
    message: messages,
    center: true,
    dangerouslyUseHTMLString: true,
    confirmButtonText: '确认',
    customClass: 'my-custom-message-box' // 添加自定义类名
  })
}
// response interceptor
service.interceptors.response.use(
  /**
   * If you want to get http information such as headers or status
   * Please return  response => response
   */

  /**
   * Determine the request status by custom code
   * Here is just an example
   * You can also judge the status by HTTP Status Code
   */
  response => {
    const res = response.data;
    // alert("拦截");
    if (res.hasOwnProperty("status_code") == true) {
      if (res.status_code !== 200 && res.status_code !== 201) {
        // Message({
        //   message: res.message || 'Error',
        //   type: 'error',
        //   duration: 5 * 1000
        // })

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
    // if the custom code is not 1000, it is judged as an error.
  },
  error => {
    const res = (error.response || {}).data || {};
    // const message = res.code ? res.message : error.message;
    console.log(res, 'res')
    if (error == `Error: Request failed with status code 401`) {
      if (Cookies.get('refresh_token')) {
        store.dispatch('user/resetToken', Cookies.get('refresh_token')).then(() => {
          console.log('kpi 刷新')
          location.reload()
        })
      } else {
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
    let hasError = true;
    if (error.config.autoHandleError && res.error_message instanceof Array) {
      // console.log('error_message', error_message)
      messagebox_error(res.error_message);
      hasError = res.error_message.some(item => {
        return item.type == 'Error';
      })
    }
    res.hasError = hasError;
    return Promise.reject(res)
  }
);

export default service;
