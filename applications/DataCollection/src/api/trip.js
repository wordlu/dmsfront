import request from '@/utils/request'

//采集Trip 信息列表
export function trip_list(data){
  let url = '/api/ld_dm/dashboard/trip'
  let matrix = Object.entries(data)
  matrix.forEach((item,index)=>{
    if(index == 0){
      url+=`?${item[0]}=${item[1]}`
    }else{
      if(item[0] == 'env_scene_ids'){
        console.log(item[1])
        for(let i=0;i<item[1].length;i++){
          url+=`&env_scene_ids=${item[1][i]}`
        }
      }else if(item[0] == 'names'){
        
      }else{
        url+=`&${item[0]}=${item[1]}`
      }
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
//感知集合标注内容获取
export function get_label_content(){
  return request({
    url:`/api/ld_ps/perception/label_content?limit=0`,
    method:'GET'
  })
}

//trip 文件导出默认路径获取
export function get_trip_target_path(trip_id){
  return request({
    url:`/api/ld_dm/dashboard/trip/${trip_id}/target_path`,
    method:'GET'
  })
}

//trip 文件导出
export function trip_file_copy(data,trip_id){
  return request({
    url:`/api/ld_dm/dashboard/trip/${trip_id}/file_copy`,
    method:'POST',
    data
  })
}

//修改trip存储状态
export function edit_trip_storage_status(data){
  return request({
    url:`/api/ld_dm/dashboard/trip/storage_status`,
    method:'PUT',
    data
  })
}

//修改文件存储状态
export function edit_file_storage_status(data){
  return request({
    url:`/api/ld_dm/dashboard/data/storage_status`,
    method:'PUT',
    data
  })
}
//文件匹配规则列表
export function get_file_policy(){
  return request({
    url:`/api/ld_dm/dashboard/data/file_policy`,
    method:'GET'
  })
}
//trip 手动切包
export function export_split_scene_data(data){
  console.log(data,'datadatadata')
  return request({
    url:`/api/ld_sm/smp_scene/export_split_scene_data`,
    method:'POST',
    data
  })
}