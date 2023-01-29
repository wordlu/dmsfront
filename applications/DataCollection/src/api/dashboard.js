import request from '@/utils/request'

//采集里程及时长统计
export function aqu_statis() {
  return request({
    url: '/api/ld_dm/dashboard/aqu_statis',
    method: 'get'
  })
}

export function getDataList() {
  return request({
    url: '/api/ld_dm/dashboard/scenario_topic',
    method: 'get'
  })
}
