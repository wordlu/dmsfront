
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
// 批次

export function databatches(params){
  return request({
    url: `/api/ld_labeling/databatches/`,
    method: 'GET',
    params
  })
}







