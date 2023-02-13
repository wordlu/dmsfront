import request from '@/utils/request'
//登录
export function login(data) {
  return request({
    //Django
    url: '/api/ld_user/login',
    //Node
    // url: '/api/login/admin',
    method: 'post',
    data
  })
}

//校验过期重置token
export function ResetToken(data) {
  return request({
    //Django
    url: '/userauth/token',
    method: 'get',
    data
  })
}

//用户信息及权限
export function getInfo() {
  return request({
    url: '/userauth/authright',
    method: 'GET'
  })
}
//退出登录
export function logout() {
  return request({
    url: '/userauth/authright',
    method: 'GET'
  })
}
