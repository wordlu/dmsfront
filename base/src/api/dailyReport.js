import request from '@/utils/request'

export function getJiraTasks(data){
  return request({
    url: `/api/func_pull_jira`,
    method: 'GET'
  })
}

export function func_report_user(data){
  return request({
    // url: `/api/func-users`,
    url: `http://${window.server.ssoPrefix}/api/access-policy/password/reset`,
    method: 'PUT',
    data
  })
}

// export function get_accounttName(data){
//   return request({
//     url: `api/ld_man_hour/models/users?page[limit]=15&page[offset]=0&sort=-created&filter[account]=${data.account}`,
//     method: 'GET'
//   })
// }

