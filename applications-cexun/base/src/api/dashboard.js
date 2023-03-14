import request from '@/utils/request'
let systemPath;
if(sessionStorage.getItem('SET_SYSTEM_ID') == 1){
  systemPath = '/site1'
}else if(sessionStorage.getItem('SET_SYSTEM_ID') == 2){
  systemPath = '/site2'
}else{
  systemPath = ''
}
//采集里程及时长统计
export function aqu_statis() {
  return request({
    url: systemPath+'/api/ld_dm/dashboard/aqu_statis?limit=0&offset=0',
    method: 'get'
  })
}

export function getDataList() {
  return request({
    url: systemPath+'/api/dashboard/scenario_topic',
    method: 'get'
  })
}
