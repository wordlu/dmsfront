import request from '@/utils/request'

// 算法感知评测结果 列表

export function func_alt_kpi_tasks(params){
  return request({
    url: `/api/func_alt_kpi_tasks`,
    method: 'GET',
    params
  })
}

// 算法感知评测 合并
export function func_label_task_transition(data){
  return request({
    url: `/api/func_label_task_transition`,
    method: 'PUT',
    data
  })
}


// /api/func_alt_kpi_download?dataset_id=LD9f6617db&file_type=csv
// 下载
export function func_alt_kpi_download(params){
  return request({
    url: `/api/func_alt_kpi_download`,
    method: 'GET',
    responseType: 'blob',
    params
  })
}
