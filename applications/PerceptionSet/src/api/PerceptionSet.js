import request from '@/utils/request'

//ps 信息列表
export function ps_list(data){
  let url = '/api/ld_ps/perception/set'
  let matrix = Object.entries(data)
  console.log(matrix,'matrix')
  matrix.forEach((item,index)=>{
    if(index == 0){
      url+=`?${item[0]}=${item[1]}`
    }else{
      if(item[0] == 'tags'){
        console.log(item[1])
        for(let i=0;i<item[1].length;i++){
          url+=`&tags=${item[1][i]}`
        }
      }else if(item[0] == 'object_scene_tree_ids'){
        for(let i=0;i<item[1].length;i++){
          url+=`&object_scene_tree_ids=${item[1][i]}`
        }
      }else if(item[0] == 'names' || item[0] == 'objectNames' ){

      }else{
        url+=`&${item[0]}=${item[1]}`
      }

    }
  })
  return request({
    url:url,
    method: 'GET'
  })
}

// 获取用途
export function set_purpose(){
  return request({
    url: `/api/ld_ps/perception/set/purpose`,
    method: 'GET'
  })
}

// 获取算法类型
export function set_algorithm(){
  return request({
    url: `/api/ld_ps/perception/set/algorithm`,
    method: 'GET'
  })
}

// 感知集合 删除
export function batch_ps(data){
  return request({
    url: `/api/ld_ps/perception/set/batch`,
    method: 'DELETE',
    data
  })
}

// 感知集合 新增
export function ps_add(data){
  return request({
    url: `/api/ld_ps/perception/set`,
    method: 'POST',
    data
  })
}

// 感知集合 更新
export function ps_put(data,id){
  return request({
    url: `/api/ld_ps/perception/set/${id}`,
    method: 'PUT',
    data
  })
}

// 获取感知集合信息
export function perception_info(data){
  return request({
    url: `/api/ld_ps/perception/set/${data}`,
    method: 'GET',
  })
}


//获取感知集合文件信息
export function perception_data(data){
  let url = '/api/ld_ps/perception/data'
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
    method: 'GET'
  })
}

//重新注册文件列表
export function re_register_file(data){
  return request({
    url: `/api/ld_ps/perception/data/re_register_file`,
    method: 'POST',
    data
  })
}

//删除文件
export function databatch(data){
  return request({
    url: `/api/ld_ps/perception/data/batch`,
    method: 'DELETE',
    data
  })
}


//获取源系统
export function data_source_system(){
  return request({
    url:`/api/ld_ps/perception/set/data_source_system`,
    method:'GET'
  })
}

//感知集合标注内容获取
export function get_label_content(){
  return request({
    url:`/api/ld_ps/perception/label_content?limit=0`,
    method:'GET'
  })
}

//获取感知场景详情
export function get_perception_scene_info(perception_id){
  return request({
    url:`/api/ld_ps/perception/set/scene/${perception_id}`,
    method:'GET'
  })
}

// 感知场景更新
export function ps_scene_put(data,id){
  return request({
    url: `/api/ld_ps/perception/set/scene/${id}`,
    method: 'PUT',
    data
  })
}

//批量删除感知场景
export function databatch_scene(data){
  return request({
    url: `/api/ld_ps/perception/set/scene/batch`,
    method: 'DELETE',
    data
  })
}


//获取感知详情列表
export function get_perception_scene_list(data){
  let url = '/api/ld_ps/perception/set/scene'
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
    method: 'GET'
  })
}

//新增感知集合场景
export function add_perception_scene(data){
  return request({
    url:`/api/ld_ps/perception/set/scene`,
    method:'POST',
    data
  })
}

//批量导入已标注文件
export function batch_import_marked(set_id,data){
  return request({
    url:`/api/ld_ps/perception/set/${set_id}/batch_import_marked`,
    method:'POST',
    data
  })
}

//获取导出路径 - 场景集合
export function get_perception_targget_path(){
  return request({
    url:'/api/ld_ps/perception/set/target_path',
    method:"GET"
  })
}

// 感知集合文件导出
export function perception_set_file_copy(data){
  return request({
    url:`/api/ld_ps/perception/set/file_copy`,
    method:'POST',
    data
  })
}

//获取导出路径 - 场景
export function get_scene_targget_path(setId){
  return request({
    url:`/api/ld_ps/perception/set/${setId}/scene/target_path`,
    method:"GET"
  })
}

// 感知场景文件导出
export function perception_scene_file_copy(data){
  return request({
    url:`/api/ld_ps/perception/set/scene/file_copy`,
    method:'POST',
    data
  })
}



// 获取 结果对比-相对位置 数据
// /api/ld_kpi_algorithms/perception_set_kpi_results/517/grid_position_index?obj_class=All&x_plus=12&x_minus=7&y_plus=1&y_minus=1
// http://192.168.1.36:7000/site1/api/ld_ps/perception/object_position?y_plus=2&y_minus=2&x_plus=22&x_minus=7
export function perceptionRelative_Position(params) {
  return request({
    url: `/api/ld_ps/perception/object_position`,
    method: "GET",
    params
  });
}


export function perception_object_position_task(params) {
  return request({
    url: `/api/ld_ps/perception/object_position_task`,
    method: "GET",
    params
  });
}


export function perception_object_task_log_download(params) {
  return request({
    url: `/api/ld_ps/perception/object_position_task/task_log`,
    method: "GET",
    params
  });
}




