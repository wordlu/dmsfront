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


// /api/func_kpi_executions?page[offset]=0&page[limit]=10&filter[flow]=LD1ae816df&sort=-created&filter[status]=success
// /api/func_kpi_executions?page[offset]=0&page[limit]=10&page[flow]=LD1ae816df&filter[status]=success&sort=-created