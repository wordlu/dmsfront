/*
 * @Author: your name
 * @Date: 2021-07-09 14:48:54
 * @LastEditTime: 2022-06-20 17:15:00
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 *
 * @FilePath: \data-management-system\src\api\kpi.js
 */
import request from "@/utils/request";

//新版KPI
/**
 * 算法任务展示
 * http://192.168.1.26:80/api/ld_kpi/kpis
 *
 */
export function KpiTaskList(data) {
  return request({
    url: `/api/ld_kpi/kpis?page=${data.page}&size=${data.size}`,
    method: "GET"
  });
}

/**
 *
 * 获取bag 文件路径时间 api/ld_kpi/bag_path
 */

export function bagPatgTime(bag_file) {
  return request({
    url: "/api/ld_kpi/bag_path",
    method: "POST",
    data: {
      // ground_truth_file,
      // evaluated_file
      bag_file
    }
  });
}

/**
 * /api/ld_kpi/addition_kpis
 * api/ld_kpi/kpis
 * 创建任务
 * {
    "ground_truth_file": "/data/kpi_data/ref.bag",
    "evaluated_file": "/data/kpi_data/dut.bag",
      "classify": [
          "Van",
          "Truck",
          "Motorcycle",
          "Pedestrian",
          "Unknown"
      ],
      "mcp_classify": [
          "Van",
          "Truck",
          "Motorcycle",
          "Pedestrian",
          "Unknown"
      ],
      "roi_area":[30, 100],
      "time_interval":[[ "2021-11-03 15:57:00", "2021-11-03 15:59:00"]]
}
 * */
export function createdKpiTask(data) {
  return request({
    url: "/api/ld_kpi/kpis",
    method: "POST",
    data
  });
}

// 下载
// http://192.168.1.26:80/api/ld_kpi/file_download

export function Pdfdown(data) {
  return request({
    url: "/api/ld_kpi/file_download",
    method: "GET",
    file_path: data
  });
}

//获取 算法注册表   执行算法和KPI 获取算法注册表 3.7-3.8注册表改为1000条 需要和感知算法一起改 ?limit=1000
export function algorithms_list(params) {
  return request({
    url: "/api/ld_kpi_algorithms/algorithms",
    method: "GET",
    params
  });
}
// 删除算法注册表 元素
export function delete_algorithms_list(params) {
  return request({
    url: "/api/ld_kpi_algorithms/algorithms",
    method: "DELETE",
    params
  });
}
//新建 算法注册表
export function add_algorithms_list(data) {
  return request({
    url: "/api/ld_kpi_algorithms/algorithms",
    method: "POST",
    data
  });
}
export function edit_algorithms_list(data) {
  return request({
    url: "/api/ld_kpi_algorithms/algorithms/"+data.id,
    method: "PATCH",
    data
  });
}

//执行算法和KPI 查询所有算法执行任务
export function algorithm_exec_tasks(params) {
  return request({
    url: "/api/ld_kpi_algorithms/algorithm_exec_tasks",
    method: "GET",
    params
  });
}

// 执行算法和KPI 创建执行算法和KPI任务
export function algorithm_exec_tasks_create(data) {
  return request({
    url: "/api/ld_kpi_algorithms/algorithm_exec_tasks",
    method: "POST",
    data
  });
}




// 执行算法和KPI 终止任务
export function algorithm_exec_tasks_kill_task(computing_task_id) {
  return request({
    url: `/api/ld_kpi_algorithms/algorithm_exec_tasks/${computing_task_id}/kill_task/`,
    method: "PUT",
    // params
  });
}



//kpi 结果对比-主要指标
export function key_indicators(data) {
  let url = `/api/ld_kpi/algorithm_exec_tasks/key_indicators?kpi_task_id=${data.ids}&class_type=${data.class_type}`
  return request({
    url: url,
    method: 'GET'
  })
}

//kpi 结果对比-物体列表-物体数量
export function obj_class(data) {
  let url = `/api/ld_kpi/algorithm_exec_tasks/obj_class?kpi_task_id=${data}`
  return request({
    url: url,
    method: 'GET'
  })
}

//kpi 结果对比-物体列表-列表查询
export function obj_List(data) {
  let url = `/api/ld_kpi/algorithm_exec_tasks/objs`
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

//kpi 结果对比-物体列表-物体逐帧
export function obj_frames(data) {
  let url = `/api/ld_kpi/algorithm_exec_tasks/frames`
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

//kpi 结果对比-物体列表-物体逐帧详情
export function obj_frames_details(data) {
  let url = `/api/ld_kpi/algorithm_exec_tasks/frames/details`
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

//kpi 结果对比-物体列表-物体逐帧详情
export function getVideo(data) {
  let url = `/api/ld_ps/perception/set/videos`
  return request({
    url: url,
    method: 'POST',
    data
  })
}

//真值文件校验 kpi 任务id 对比
export function verify_file_path(data) {
  let url = `/api/ld_kpi/algorithm_exec_tasks/verify_file_path`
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
