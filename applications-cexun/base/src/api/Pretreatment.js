import request from '@/utils/request'
const sys = sessionStorage.getItem('SET_SYSTEM_ID')==1?'/site1':''
//创建前处理任务
export function createPretreatmentTask(data) {
  return request({
    url: '/api/ld_pm/pre_task/preprocess_create_task',
    method: 'POST',
    data
  })
}

// 测讯
//获取前处理主任务 更新需求增加id 时间
export function getPretreatmentTask_parent(data) {
  let url = '/site1/api/ld_pm_cexun/pre_task/preprocess_parent_task'
  let matrix = Object.entries(data)
  matrix.forEach((item,index)=>{
    if(index == 0){
      url+=`?${item[0]}=${item[1]}`
    }else{
      url+=`&${item[0]}=${item[1]}`
    }
  })
  return request({
    url:url,
    method:"GET"
  })
}

//获取前处理子任务
export function getPretreatmentTask_sub(id) {
  return request({
    url: sys+'/api/ld_pm/pre_task/preprocess_sub_task/'+id,
    method: 'GET'
  })
}

//parent task 根据条件检索，支持一个或多个查询条件:task_id,files name,date retrieval,users name,task status
export function parent_task_param(params, currentPage, pagesize) {
  let offset = (currentPage - 1) * pagesize;
  return request({
    url: `/api/ld_sm/smp_task/smp_parent_task?offset=${offset}&limit=${pagesize}`,
    method: "GET",
    params
  });
}
