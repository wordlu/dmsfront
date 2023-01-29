import request from '@/utils/request'


export function collection_file(data) {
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
    url: url,
    method: 'GET'
  })
}

//传感器类型
export function sensor_type(data) {
    return request({
        url: `/api/ld_dm/dashboard/data/sensor_type`,
        method: 'GET'
    })
}

//删除文件
export function delete_files(data) {
    return request({
        url: `/api/ld_dm/dashboard/data/batch`,
        method: 'DELETE',
        data
    })
}