import request from '@/utils/request'


//存储空间信息
export function disk_info(data) {
  let url = '/api/ld_dm/data_center/disk_info'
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

//磁盘信息
export function disk_space_info(data) {
  let url = '/api/ld_dm/data_center/access_count/trip'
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

//trip文件信息信息
export function disk_file_info(data) {
  let url = '/api/ld_dm/data_center/access_count/file'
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

//删除文件
export function delete_rows(data) {
  return request({
      url: `/api/ld_dm/data_center/access_count/file/batch`,
      method: 'DELETE',
      data
  })
}