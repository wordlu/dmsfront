import request from '@/utils/request'

export function setFindAllResult(res){
  let findAll_result={
    data:new Array(),
    count:Number,
    limit:Number,
    offset:Number,
    included:new Array()
  }
  findAll_result.data = []
  function setData(data){
    let list = []
    for(let i=0;i<data.length;i++){
      if(data[i].id){
        data[i].attributes.id = data[i].id
      }
      if(data[i].relationships){
        data[i].attributes.relationships = data[i].relationships
      }
      list.push(data[i].attributes)
    }
    return list;
  }
  findAll_result.data = setData(res.data?res.data:[])
  findAll_result.included = setData(res.included?res.included:[])
  findAll_result["count"] = res.meta.pagination?res.meta.pagination.count:res.meta.count?res.meta.count:0;
  findAll_result["limit"] = res.meta.pagination?res.meta.pagination.limit:res.meta.limit?res.meta.limit:0;
  findAll_result["offset"] = res.meta.pagination?res.meta.pagination.offset:res.meta.offset?res.meta.offset:0;
  return findAll_result;
}

export function findAllJsonapiData(path, params) {
  return request({
    url: path,
    method: 'get',
    params
  })
}

export function findAllJsonapiDataGet(path, params) {
  let url = path
  let matrix = Object.entries(params)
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
  })
}

export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
  })
}

// 算法感知评测结果 列表

export function func_alt_kpi_tasks(params){
  return request({
    url: `/api/func_alt_kpi_tasks`,
    method: 'GET',
    params
  })
}

// 创建任务
export function func_create_label_task(data){
  return request({
    url: `/api/func_create_label_task`,
    method: 'POST',
    data
  })
}


// /api/func_alt_kpi_download?dataset_id=LD9f6617db&file_type=csv
// 下载
export function func_alt_kpi_download(params){
  return request({
    url: `/api/func_alt_kpi_download`,
    method: 'GET',
    responseType: 'blob',
    params
  })
}
