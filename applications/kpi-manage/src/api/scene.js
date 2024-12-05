import request from '@/utils/request'

//kpi 列表
export function func_kpi_executions(data) {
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

//真值系统成果页
export function func_kpi_executions_truthvalue(ip, data) {
  let url = ip ? `${ip}/api/func_kpi_executions` : `/api/func_kpi_executions`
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

//整体指标
export function func_kpi_detail_target_stat(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_kpi_detail_target_stat` : `/api/func_kpi_detail_target_stat`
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

// 错误场景
export function func_kpi_error_cases(data) {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_kpi_error_cases` : `/api/func_kpi_error_cases`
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
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  let url = reqip ? `${reqip}/api/func_charts_adapter` : `/api/func_charts_adapter`
  return request({
    url: url,
    method:'POST',
    data
  })
}

//创建报告
export function func_kpi_pdf_create(data) {
  let url = '/api/func_kpi_pdf'
  return request({
    url: url,
    method:'POST',
    data
  })
}

//查询报告状态
export function func_kpi_pdf(data) {
  let url = '/api/func_kpi_pdf'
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