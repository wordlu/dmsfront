
import request from '@/utils/request'

//标注管理 2023-5-11

//
export function customers(params){
  return request({
    url: `/api/ld_labeling/customers/`,
    method: 'GET',
    params
  })
}

//项目详情
export function projects(params){
  return request({
    url: `/api/ld_labeling/projects/`,
    method: 'GET',
    params
  })
}
// 批次列表

export function databatches(params){
  return request({
    url: `/api/ld_labeling/databatches/`,
    method: 'GET',
    params
  })
}

// 新建批次
export function post_databatches(data){
  return request({
    url: `/api/ld_labeling/databatches/`,
    method: 'P0ST',
    data
  })
}


// 单个批次信息xiangqing
export function get_one_databatches_detail(params){
  return request({
    url: `/api/ld_labeling/databatches/`+params.id,
    method: 'GET',
    // params
  })
}
// /api/ld_labeling/databatches/{id}/









