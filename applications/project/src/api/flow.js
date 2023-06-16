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