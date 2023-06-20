import request from '@/utils/request'

export function fetchFlowHistory(query) {
  return request({
    url: '/api/func_list_execution',
    method: 'get',
    params: query
  })
}

export function fetchFlowLog(query) {
  return request({
    url: '/api/func_dag_logs',
    method: 'get',
    params: query
  })
}

export function fetchFlowExecute(query) {
  return request({
    url: '/api/func_flow_execute',
    method: 'get',
    params: query
  })
}

export function updateFlowExecute(data) {
  return request({
    url: '/api/func_flow_execute',
    method: 'post',
    data
  })
}

export function stopFlowExecute(data) {
  return request({
    url: '/api/func_flow_execute',
    method: 'PATCH',
    data
  })
}

export function fetchFlowstatus() {
  return request({
    url: '/api/func_task_status?dagname=hello_dag&runid=hello_dag__2023-06-15__15:29:12__YSjU2g4ckLCwLaSjwLZZUv',
    method: 'get'
  })
}


export function func_flow_adapter(data) {
  let url = '/api/func_flow_adapter'
  let matrix = Object.entries(data)
  matrix.forEach((item,index)=>{
    if(index == 0){
      url+=`?${item[0]}=${item[1]}`
    }else{
      url+=`&${item[0]}=${item[1]}`
    }
  })
  return request({
    url: url,
    method: 'get'
  })
}

