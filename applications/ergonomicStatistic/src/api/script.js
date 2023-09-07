import request from '@/utils/request'

// 图表统计
export function func_collect_data(params){
  return request({
    url: `/api/func_collect_data`,
    method: 'GET',
    body: params
  })
}

// 算法感知评测结果 列表
export function func_alt_kpi_tasks(params){
  return request({
    url: `/api/func_alt_kpi_tasks`,
    method: 'GET',
    params
  })
}

// 创建任务
export function func_create_label_task(data){
  return request({
    url: `/api/func_create_label_task`,
    method: 'POST',
    data
  })
}