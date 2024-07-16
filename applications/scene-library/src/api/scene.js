import request from '@/utils/request'

export function func_scenes(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_scenes` : `/api/func_scenes`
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
    method: 'get',
    headers: {
      'Content-Type':'application/vnd.api+json'
    }
  })
}


//创建scene导出任务
export function func_create_scenes_export(data) {
  let url = '/api/func_scenes_split'
  return request({
    url: url,
    method:'POST',
    data
  })
}

//获取scene导出文件
export function func_get_scenes_export(data) {
  let url = '/api/func_scenes_split'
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
    method:'GET'
  })
}

//获取scene openx导出文件
export function func_get_scenes_openx_export(data) {
  let url = '/api/func_scenes_openx'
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
    method:'GET'
  })
}
