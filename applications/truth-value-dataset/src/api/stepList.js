import request from '@/utils/request'

//真值系统任务列表
export function func_gts_task_list(ip, data){
  // const url = setQuery(`/api/func_list_label_task`, params)
  let url = `${ip}/api/func_gts_task_list`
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

//运行参数
export function fetchFlowExecute(ip, query) {
  return request({
    url: `${ip}/api/func_flow_execute`,
    method: 'get',
    params: query
  })
}

export function updateFlowExecute(ip, data) {
  return request({
    url: `${ip}/api/func_flow_execute`,
    method: 'post',
    data
  })
}

//查询空间信息
export function func_gts_ingress(ip, query) {
  return request({
    url: `/api/func_gts_ingress`,
    method: 'get',
    params: query
  })
}

//清除数组空属性
function filterArrayNull(arg){
  arg.forEach((item,index)=>{
    if(item[1] === '' || item[1] === null || item[1] === undefined){
      delete arg[index]
    }
  })
  return arg;
}

function setValue(value,item){
  if(Array.isArray(value)){
    return value[1]
  }else{
    if(isNaN(value) && value.indexOf(',') !== -1){
      let params = value.split(',')
      let str;
      for(let i=0;i<params.length;i++){
        if(i==0){
          str=params[i]
        }else{
          str+=`&${item}=${params[i]}`
        }
      }
      return str;
    }else{
      return value;
    }
  }
}

//设置查询参数
function setQuery(module,params){
  if(params){
    let matrix = Object.entries(params)
    //清除空属性
    matrix = filterArrayNull(matrix)
    //设置url
    matrix.forEach((item,index)=>{
      if(index == 0){
        module+=`?${item[0]}=${setValue(item[1],item[0])}`
      }else{
        module+=`&${item[0]}=${setValue(item[1],item[0])}`
      }
    })
  }
  return module;
}

// 任务列表
export function func_list_label_task(params){
  const url = setQuery(`/api/func_list_label_task`, params)
  return request({
    url: url,
    method: 'GET'
  })
}

// 任务列表操作
export function func_label_task_transition(data){
  return request({
    url: `/api/func_label_task_transition`,
    method: 'PUT',
    data
  })
}

// 获取assigment检查文件路径
export function func_label_task_transition_get(params){
  return request({
    url: `/api/func_label_task_transition`,
    method: 'GET',
    params
  })
}

// 图表统计
// export function func_collect_data(path, params){
export function func_collect_data(params){
  return request({
    // url: path,
    url: '/api/func_collect_data',
    method: 'GET',
    params
  })
}