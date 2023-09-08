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

