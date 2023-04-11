import request from '@/utils/request'

//物体搜索列表
export function object_list(data){
  let url = '/api/ld_sm/smp_object_lib/object_info/'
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


//物体库列表
export function object_group_list(data){
  let url = '/api/ld_sm/smp_object_lib/object_group/'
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

// 导入物体库
export function importGroup(data) {
  return request({
    url: '/api/ld_sm/smp_object_lib/object_group_item/',
    method: 'POST',
    data
  })
}

// 导入物体库
export function createObjGroup(data) {
  return request({
    url: '/api/ld_sm/smp_object_lib/object_group/',
    method: 'POST',
    data
  })
}

// 导入物体库
export function object_group_item_classify(group_id) {
  return request({
    url: `/api/ld_sm/smp_object_lib/object_group_item_classify?group_id=${group_id}`,
    method: 'GET',
  })
}

//物体库列表
export function object_group_item_list(data){
  let url = '/api/ld_sm/smp_object_lib/object_group_item'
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

// 物体库详情
export function object_info(object_info_id) {
  return request({
    url: `/api/ld_sm/smp_object_lib/object_info/${object_info_id}`,
    method: 'GET'
  })
}

// 物体库详情
export function object_group_item_delete(data) {
  return request({
    url: `/api/ld_sm/smp_object_lib/object_group_item/${data.group_id}?obj_ids=${data.obj_ids.join(',')}`,
    method: 'DELETE'
  })
}
