import request from '@/utils/request'
let system = sessionStorage.getItem('SET_SYSTEM_PREFIX') == 'null'?'':sessionStorage.getItem('SET_SYSTEM_PREFIX')
//采集里程及时长统计
export function aqu_statis() {
  return request({
    url: system +'/api/ld_dm/dashboard/aqu_statis?limit=0&offset=0',
    method: 'get'
  })
}

export function getDataList() {
  return request({
    url: system+'/api/dashboard/scenario_topic',
    method: 'get'
  })
}
