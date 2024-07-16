import request from '@/utils/request'

//查询空间信息
export function func_gts_ingress(ip, query) {
  return request({
    url: `/api/func_gts_ingress`,
    method: 'get',
    params: query
  })
}