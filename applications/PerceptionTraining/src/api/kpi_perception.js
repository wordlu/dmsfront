import request from "@/utils/request";

//新版KPI 感知集合接口文件  后端刘哲



// 查询所有感知集合KPI算法执行任务
export function perception_set_tasks_list(params) {
  return request({
    url: "/api/ld_kpi_algorithms/perception_set_tasks",
    method: "GET",
    params
  });
}

// 创建感知集合KPI算法执行任务
export function perception_set_tasks_create(data) {
  return request({
    url: "/api/ld_kpi_algorithms/perception_set_tasks",
    method: "POST",
    data
  });
}


// 查询所有感知集合KPI算法执行任务 子任务
export function perception_set_tasks_sub_tasks(computing_task_id) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_tasks/${computing_task_id}/sub_tasks`,
    method: "GET",
  });
}





// 感知集合简单列表 zhuxuanyu
export function perception_simple_list() {
  return request({
    url: `/api/ld_ps/perception/set/simple`,
    method: "GET",
  });
}


// 强制终止
export function perception_set_tasks_kill_task(computing_task_id) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_tasks/${computing_task_id}/kill_task`,
    method: "PUT",
  });
}


// 结果------

// perception_set_kpi_results  查询所有感知集合KPI结果总任务
export function perception_set_kpi_results_list(params) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_kpi_results`,
    method: "GET",
    params
  });
}


// 查询所有感知集合KPI算法执行任务 子任务
export function perception_set_kpi_results_sub_tasks(params) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_kpi_results/${params.computing_task_id}/sub_tasks`,
    method: "GET",
    params
  });
}

// 获取 kpiid 对比
export function getTask_id(params) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_kpi_results/kpi_ids`,
    method: "GET",
    params
  });
}

// /api/ld_kpi_algorithms/perception_set_kpi_results/kpi_ids?sub_task_id=219&perception_set_task_ids=219,196

// 文件导出感知集合
export function export_to_perception_set(data) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_kpi_results/export_to_perception_set`,
    method: "POST",
    data
  });
}

// 获取感知集合
export function simple_perception_set(params) {
  return request({
    url: `/api/ld_ps/perception/set/simple`,
    method: "GET",
    params
  });
}
