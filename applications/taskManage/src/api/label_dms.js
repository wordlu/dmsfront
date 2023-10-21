import request from '@/utils/request'



export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
  })
}

// 算法感知评测结果 列表

export function label_tasks(params){
  return request({
    // url: `/api/label_dms/models/tasks`,
    url: `/api/ca_dms/models/tasks`,
    method: 'GET',
    params
  })
}


