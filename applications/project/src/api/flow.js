import request from '@/utils/request'

//查询flow详情
export function func_kpi_executions(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_kpi_executions` : '/api/func_kpi_executions'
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
    method: 'get',
    headers: {
      'Content-Type':'application/vnd.api+json'
    }
  })
}

export function fetchProjectSceneStatistics(query) {
  return request({
    url: '/api/func_project_scene_statistics',
    method: 'get',
    params: query
  })
}

export function fetchComponentsAction(query) {
  return request({
    url: `http://${window.server.ssoPrefix}/api/access-policy/action`,
    method: 'get',
    headers: {
      'Ld-Project': query.LDProject
    }
  })
}

export function fetchFlowHistory(query) {
  return request({
    url: '/api/func_list_execution',
    method: 'get',
    params: query
  })
}

export function fetchFlowHistoryTruthValue(ip, query) {
  return request({
    url: `${ip}/api/func_list_execution`,
    method: 'get',
    params: query
  })
}

export function fetchFlowLog(query) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  return request({
    url: reqip ? `${reqip}/api/func_dag_logs` : '/api/func_dag_logs',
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

export function fetchFlowstatus(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  const url = (reqip ? reqip : '') + `/api/func_task_status?dagname=${data.dagname}&runid=${data.runid}&taskname=${data.taskname}`
  return request({
    url: url,
    method: 'get'
  })
}


export function func_flow_adapter(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_flow_adapter` : '/api/func_flow_adapter'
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

export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
  })
}

export function func_flow_save(data){
  return request({
    url: '/api/func_flow_save',
    method: 'PUT',
    data
  })
}