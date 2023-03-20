import request from '@/utils/request'
// 测讯
//创建前处理任务
export function createPretreatmentTask(data) {
  return request({
    url: '/api/ld_pm_cexun/pre_task/preprocess_create_task',
    method: 'POST',
    data
  })
}
// 测讯
//获取前处理主任务 更新需求增加id 时间
export function getPretreatmentTask_parent(data) {
  let url = '/api/ld_pm_cexun/pre_task/preprocess_parent_task'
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
// 测讯
//获取前处理子任务
export function getPretreatmentTask_sub(id) {
  return request({
    url: '/api/ld_pm_cexun/pre_task/preprocess_sub_task/'+id,
    method: 'GET'
  })
}
