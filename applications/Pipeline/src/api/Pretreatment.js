import request from '@/utils/request'
//创建前处理任务
export function createPretreatmentTask(data) {
  return request({
    url: '/api/ld_pipeline/pipelines/tasks',
    method: 'POST',
    data
  })
}

// //获取前处理主任务 更新需求增加id 时间
// export function getPretreatmentTask_parent(data) {
//   let url = '/api/ld_pm_common/pre_task/preprocess_parent_task'
//   let matrix = Object.entries(data)
//   matrix.forEach((item,index)=>{
//     if(index == 0){
//       url+=`?${item[0]}=${item[1]}`
//     }else{
//       url+=`&${item[0]}=${item[1]}`
//     }
//   })
//   return request({
//     url:url,
//     method:"GET"
//   })
// }

// //获取前处理子任务
// export function getPretreatmentTask_sub(id) {
//   return request({
//     url: '/api/ld_pm_common/pre_task/preprocess_sub_task/'+id,
//     method: 'GET'
//   })
// }


// 重构
//流水线配置列表
export function getPipelines_config(pipeline_name) {

  return request({
    url: '/api/ld_pipeline/pipelines/config?limit=0',
    method: 'GET',
    params:{
      pipeline_name
    }
  })
}

// 获取父任务list
//获取前处理主任务 更新需求增加id 时间
export function getPretreatmentTask_parent(data) {
  // ?limit=0&offset=0&pipeline_name=innoviz
  let url = `/api/ld_pipeline/pipelines/tasks`
  console.log(data,'获取父任务列表');
  // let matrix = Object.entries(data)
  // matrix.forEach((item,index)=>{
  //   if(index == 0){
  //     url+=`?${item[0]}=${item[1]}`
  //   }else{
  //     url+=`&${item[0]}=${item[1]}`
  //   }
  // })
  return request({
    url:url,
    method:"GET",
    params:data
  })
}


//获取前处理子任务
export function getPretreatmentTask_sub(id,pipeline_name) {
  console.log(id,'从父任务获取子任务id');
  return request({
    url: `/api/ld_pipeline/pipelines/tasks/${id}/sub_task`,
    method: 'GET',
    params:{
      pipeline_name
    }
  })
}
// preprocess_parent_task

// 获取路由pinpline对照表
export function getRoute_key_map() {
  return request({
    url: `/api/ld_pipeline/pipelines/config/route_key_map`,
    method: 'GET',
  })
}

// 增加日志下载相关 ?task_step=interpret
export function downloadLog(params) {
  return request({
    url: `/api/ld_pipeline/pipelines/tasks/${params.task_id}/task_log/`,
    method: 'GET',
    params
  })
}
