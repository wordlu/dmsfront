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
  let url = `/api/ld_kpi/kpis`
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

//执行算法和KPI 获取算法注册表 3.7-3.8注册表改为1000条
export function algorithms_list() {
  return request({
    url: "/api/ld_kpi_algorithms/algorithms?limit=0",
    method: "GET",
    // params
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
  let url = `/api/ld_kpi/algorithm_exec_tasks/key_indicators?kpi_task_id=${data.ids}&task_id=${data.task_id}&class_type=${data.class_type}`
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

//kpi rtk 任务创建
export function createKpis_rtk(data) {
  let url = `/api/ld_kpi/kpis_rtk`
  return request({
    url: url,
    method: 'POST',
    data
  })
}


// kpi感知接口相关------start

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

// 获取 结果对比-相对位置 数据
// /api/ld_kpi_algorithms/perception_set_kpi_results/517/grid_position_index?obj_class=All&x_plus=12&x_minus=7&y_plus=1&y_minus=1
export function getRelative_Position(params) {
  return request({
    url: `/api/ld_kpi_algorithms/perception_set_kpi_results/${params.computing_task_id}/grid_position_index?y_plus=2&y_minus=2`,
    method: "GET",
    params
  });
}



//kpi 感知相关接口 ------stop

// /api/ld_kpi/kpis/roi_types
// 获取所有需要展示的感知范围类型选项卡
export function roi_types(params) {
  return request({
    url: `/api/ld_kpi/kpis/roi_types`,
    method: "GET",
    params
  });
}

//  /api/ld_kpi/pole_ranges
// 获取所有灯杆信息，用于加载灯杆范围选项卡页的checkbox
export function pole_ranges() {
  return request({
    url: `/api/ld_kpi/pole_ranges`,
    method: "GET",
  });
}


// 获取rtk_size
export function kpis_rtk_size() {
  return request({
    url: `/api/ld_kpi/kpis_rtk_size`,
    method: "GET",
  });
}


//KPI流水线迁移至airflow后前端接口修改适配 下载前
export function get_kpi_log_path(id) {
  return request({
    url: `/api/ld_kpi_algorithms/algorithm_exec_tasks/${id}/log_path`,
    method: "GET",
  });
}


// kpi下载id换地址
export function get_kpi_pdf_path(kpi_id) {
  return request({
    url: `/api/ld_kpi/kpis/${kpi_id}`,
    method: "GET",
  });
}

//获取kpi文件存储信息树
export function getKpiFileTree(arg){
  return request({
    url: `/api/ld_kpi/kpi_file_tree?dir_path=${arg.dir_path}`,
    method: "GET",
  });
}