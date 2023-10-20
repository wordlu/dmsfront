import request from '@/utils/request'

// 图表统计
export function func_collect_data(params){
  return request({
    url: `/api/func_collect_data`,
    method: 'GET',
    params
  })
}
