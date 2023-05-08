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

export function disk_space_info(params) {
  console.log(params);
  return request({
    url: "/api/ld_dm/data_center/access_count/trip",
    method: "GET",
    params
  });
}
// export function disk_space_info(data) {
//   let url = '/api/ld_dm/data_center/access_count/trip'
//   let matrix = Object.entries(data)
//   matrix.forEach((item,index)=>{
//     if(index == 0){
//       url+=`?${item[0]}=${item[1]}`
//     }else{
//       url+=`&${item[0]}=${item[1]}`
//     }
//   })
//   return request({
//     url: url,
//     method: 'GET'
//   })
// }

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

//删除前处理结果
export function delete_preprocessing_results(data) {
  let url = `/api/ld_dm/data_center/access_count/file/processing_results`
  let matrix = data
  matrix.forEach((item,index)=>{
    if(index == 0){
      url+=`?trip_id=${item}`
    }else{
      url+=`&trip_id=${item}`
    }
  })
  console.log(url,'url')
  return request({
      url: url,
      method: 'DELETE',
      data
  })
}
