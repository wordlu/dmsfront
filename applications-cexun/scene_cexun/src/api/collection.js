import request from '@/utils/request'


//采集计划
export function collection_plan(data) {
  let url = '/api/ld_dm/dashboard/collection_plan'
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
    method: 'GET'
  })
}

export function collection_plan_create(data) {
  return request({
    url: '/api/ld_dm/dashboard/collection_plan/',
    method: 'POST',
    data
  })
}

export function collection_plan_delete(data) {
  return request({
    url: '/api/ld_dm/dashboard/collection_plan/batch',
    method: 'DELETE',
    data
  })
}

export function collection_plan_update(plan_id,data) {
  return request({
    url: `/api/ld_dm/dashboard/collection_plan/${plan_id}`,
    method: 'patch',
    data
  })
}

//采集任务
export function collection_task(data) {
  let url = '/api/ld_dm/dashboard/collection_task'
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
    method: 'GET'
  })
}

export function collection_task_delete(data) {
  return request({
    url: '/api/ld_dm/dashboard/collection_task/batch',
    method: 'DELETE',
    data
  })
}

export function collection_task_create(data) {
  return request({
    url: '/api/ld_dm/dashboard/collection_task',
    method: 'POST',
    data
  })
}

export function collection_task_update(task_id,data) {
  return request({
    url: `/api/ld_dm/dashboard/collection_task/${task_id}`,
    method: 'PUT',
    data
  })
}

//采集Trip 信息列表
export function collection_trip_list(data){
  let url = '/api/ld_dm/dashboard/trip'
  let matrix = Object.entries(data)
  matrix.forEach((item,index)=>{
    if(index == 0){
      url+=`?${item[0]}=${item[1]}`
    }else{
      url+=`&${item[0]}=${item[1]}`
    }
  })
  return request({
    url:url,
    method: 'GET'
  })
}