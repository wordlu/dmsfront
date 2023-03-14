

import request from "@/utils/request";
//获取列表
export function perception_training_tasks(params) {
  return request({
    url: "/api/ld_perception_training/perception_training_tasks",
    method: "GET",
    params
  });
}
//新建
export function addperception_training_tasks(data) {
  return request({
    url: "/api/ld_perception_training/perception_training_tasks/",
    method: "post",
    data
  });
}
// 终止
export function kill_task(task_id) {
  return request({
    url: `/api/ld_perception_training/perception_training_tasks/${task_id}/kill_task/`,
    method: "PUT",
    // params
  });
}

// 感知集合训练集列表 or 测试集
/**
 * test 测试集
 * train 训练集
 */
export function perception_simple_list(arg) {
  return request({
    url: `/api/ld_ps/perception/set/simple?purpose=${arg}`,
    method: "GET",
  });
}

//一键训练 注册表页面 获取yarm文件名称api
export function training_params(){
  return request({
    url: `/api/ld_perception_training/training_params/`,
    method: "GET",
  });
}

//一键训练 注册表页面 获取yarm文件对应参数
export function training_params_arg(params){
  return request({
    url: `/api/ld_perception_training/training_params/${params.id}?adjustable=${params.adjustable}`,
    method: "GET",
  });
}

// /api/ld_kpi_algorithms/algorithms/enums
export function training_algorithms_enums(params){
  return request({
    url: `/api/ld_kpi_algorithms/algorithms/enums`,
    method: "GET",
  });
}