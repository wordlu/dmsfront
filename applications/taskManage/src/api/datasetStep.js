import request from '@/utils/request'



export function findAllJsonapiData(path, params) {
  return request({
    url: path,
    method: 'get',
    params
  })
}

export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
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
