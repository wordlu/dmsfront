import request from '@/utils/request'

export function func_file_tree(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_file_tree` : `/api/func_file_tree`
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