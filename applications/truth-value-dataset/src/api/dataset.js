import request from '@/utils/request'

export function func_file_tree(data) {
  let url = 'http://geely-governance.geely.dms.10.86.14.200.nip.io/api/func_file_tree'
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
    method: 'get'
  })
}

export function func_reg_dataset(data) {
  let url = `http://dms${window.server.domain}/api/func_reg_dataset/`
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
    method: 'get'
  })
}

export function func_reg_dataset_post(data) {
  return request({
    url: `http://dms${window.server.domain}/api/func_reg_dataset/`,
    method: 'POST',
    data
  })
}


//更新数据集
export function func_gts_dataset_put(data) {
  return request({
    url: `/api/func_gts_dataset`,
    method: 'PUT',
    data
  })
}

// 数据集列表
export function func_gts_dataset(data) {
  let url = `/api/func_gts_dataset`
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
    method: 'get'
  })
}

// 创建数据集
export function func_gts_dataset_post(data) {
  return request({
    url: `/api/func_gts_dataset`,
    method: 'POST',
    data
  })
}

//删除数据集
export function func_gts_dataset_delete(data) {
  return request({
    url: `/api/func_gts_dataset`,
    method: 'DELETE',
    data
  })
}