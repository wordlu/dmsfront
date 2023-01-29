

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
