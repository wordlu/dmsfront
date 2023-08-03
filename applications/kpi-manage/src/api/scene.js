import request from '@/utils/request'

export function func_scenes(data) {
  // let url = '/api/func_scenes'
  let url = '/api/func_kpi_executions'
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
// 图表请求
export function func_charts_adapter(data) {
  let url = '/api/func_charts_adapter'
  return request({
    url: url,
    method:'POST',
    data
  })
}