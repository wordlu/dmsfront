import request from '@/utils/request'

export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
  })
}

// 自定义算法
export function func_custom_script(params,method){
  return request({
    url: `/api/func_custom_script`,
    method: method,
    data: params
  })
}

export function get_func_custom_script(data){
  let url = '/api/func_custom_script'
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

// 获取算法代码
export function func_write_algo(data){
  let url = '/api/func_write_algo'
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

// 保存代码
export function post_func_custom_script(params){
  return request({
    url: `/api/func_write_algo`,
    method: 'POST',
    data: params
  })
}

// create
export function func_create_vscode(params){
  return request({
    url: `/api/func_create_vscode`,
    method: 'get',
    params
  })
}

