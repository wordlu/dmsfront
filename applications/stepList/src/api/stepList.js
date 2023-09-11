import request from '@/utils/request'

// 任务列表
export function func_list_label_task(params){
  return request({
    url: `/api/func_list_label_task`,
    method: 'GET',
    params
  })
}

// 任务列表操作
export function func_label_task_transition(data){
  return request({
    url: `/api/func_label_task_transition`,
    method: 'PUT',
    data
  })
}

// 获取assigment检查文件路径
export function func_label_task_transition_get(params){
  return request({
    url: `/api/func_label_task_transition`,
    method: 'GET',
    params
  })
}

// 图表统计
export function func_collect_data(params){
  return request({
    url: `/api/func_collect_data`,
    method: 'GET',
    params
  })
}