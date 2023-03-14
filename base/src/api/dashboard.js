import request from '@/utils/request'
import Cookies from 'js-cookie'
let system = Cookies.get('SET_SYSTEM_PREFIX') == 'null'?'':Cookies.get('SET_SYSTEM_PREFIX')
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
