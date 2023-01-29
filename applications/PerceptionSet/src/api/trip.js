import request from '@/utils/request'

//采集Trip 信息列表
export function trip_list(data){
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

// 创建Trip
export function trip_info(trip_id){
  return request({
    url: `/api/ld_dm/dashboard/trip/${trip_id}`,
    method: 'GET'
  })
}

// 删除Trip
export function trip_delete(data){
  return request({
    url: `/api/ld_dm/dashboard/trip/batch`,
    method: 'DELETE',
    data
  })
}

// 新增Trip
export function trip_add(data){
  return request({
    url: `/api/ld_dm/dashboard/trip`,
    method: 'POST',
    data
  })
}

// 获取数据源类型
export function data_source_type(){
  return request({
    url: `/api/ld_dm/dashboard/trip/data_source_type`,
    method: 'GET'
  })
}

// 更新Trip信息
export function trip_update(data,trip_id){
  return request({
    url: `/api/ld_dm/dashboard/trip/${trip_id}`,
    method: 'PUT',
    data
  })
}

//获取源系统
export function data_source_system(){
  return request({
    url:`/api/ld_dm/dashboard/data/data_source_system`,
    method:'GET'
  })
}

//获取文件列表及查询
export function get_file_list(data){
  let url = '/api/ld_dm/dashboard/data'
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
    method:"GET"
  })
}

//注册文件列表
export function re_register_file(data){
  return request({
    url:`/api/ld_dm/dashboard/data/re_register_file`,
    method:'POST',
    data
  })
}

//数据质量信息查看接口
export function data_quality(data){
  let url = '/api/ld_dm/dashboard/data_quality'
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
    method:"GET"
  })
}

//获取场景
export function tree_scene_infos(params) {
  return request({
    url: "/api/ld_ps/perception/set/tree_scene_infos",
    method: "get",
    params
  });
}