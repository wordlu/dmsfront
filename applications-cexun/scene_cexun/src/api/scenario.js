import request from '@/utils/request'

//场景提取 场景筛选
export function scenarioSelect() {
  return request({
    url: '/api/ld_sm/dashboard/tag_order',
    method: 'get',
  })
}

//场景提取 配置
export function scenarioConfig() {
  return request({
    url: '/api/ld_sm/dashboard/cut_in_config',
    method: 'get'
  })
}

// 场景数据
// 场景提取 cut-in 列表展示
export function getCutin_data_analysis() {
  return request({
    url: '/api/ld_sm/dashboard/cut_in_config',
    method: 'get'
  })
}

// 场景提取 cut-in 提交配置文件
export function postCutin_data_analysis(data) {
  return request({
    url: '/api/ld_sm/dashboard/cutin_data_analysis',
    method: 'post',
    data
  })
}

// 场景展示 cut-in 图表展示配置
export function cut_in_configuration(data){
  return request({
    url: '/api/ld_sm/dashboard/cut_in_configuration',
    method: 'post',
    data
  })
}

// 场景展示 cut-in 图表展示配置提交
export function configuration_cutin_update(data){
  return request({
    url: '/api/ld_sm/dashboard/configuration_cutin_update',
    method: 'post',
    data
  })
}

// 场景展示 cut-in 列表
export function configuration_cutin_list(){
  return request({
    url: '/api/ld_sm/dashboard/cutin_data_analysis',
    method: 'get'
  })
}

// 场景展示 show_data 数据
export function cut_in_data_show(data){
  return request({
    url: '/api/ld_sm/dashboard/cut_in_data_show',
    method: 'post',
    data
  })
}

export function cut_in_objects(data){
  return request({
    url: '/api/ld_sm/dashboard/cut_in_objects',
    method: 'post',
    data
  })
}

export function flag_cut_in(data){
  return request({
    url: '/api/ld_sm/dashboard/flag_cut_in',
    method: 'post',
    data
  })
}

// 采集任务
export function tagging_task(){
  return request({
    url: '/api/ld_sm/dashboard/collection_task/',
    method: 'get'
  })
}

// 获取地区
export function area_list(){
  return request({
    url: '/api/ld_sm/dashboard/area/',
    method: 'get'
  })
}

// 通过地区选task
export function area_task(data){
  return request({
    url: '/api/ld_sm/dashboard/area2task/'+data.area,
    method: 'GET'
  })
}

// 通过task 获取文件
export function task_file(data){
  return request({
    url: '/api/ld_sm/dashboard/task2data/'+data,
    method: 'GET'
  })
}

// scenario V2.0

// 通过group_id        查询展示相应场景信息 20220725重构接口
export function groupid_scene_info(params){
  // scene_group_id在url获取生效 params中未获取使用
  return request({
    url: '/api/ld_sm/smp_scene/groupid_scene_info/' + params.scene_group_id,
    method:'GET',
    params
  })
}

// 获取场景集列表
export function scene_group_list(data){
  let url = '/api/ld_sm/smp_scene/scene_group/'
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

// 新建场景集
export function createScene_group(data){
  return request({
    url: '/api/ld_sm/smp_scene/scene_group/',
    method:'POST',
    data
  })
}


// 获取obj搜索ego搜索的选择项
export function scene_search_params(main_obj_type){
  return request({
    url: `/api/ld_sm/smp_def/scene_search_params?main_obj_type=` + main_obj_type,
    method: "GET",
    // data
  });
}



export function search_sce(data){
  return request({
    url: '/api/ld_sm/smp_def/search_sce',
    method:'POST',
    data
  })
}

export function add_scene_info(data){
  return request({
    url: '/api/ld_sm/smp_scene/add_scene_info',
    method:'POST',
    data
  })
}

export function scene_group_list_group(data){
  return request({
    url: '/api/ld_sm/smp_scene/scene_group/'+data.data,
    method:'GET'
  })
}

//根据group_id 获取 review 列表
export function get_image(data){
  return request({
    url: '/api/ld_sm/smp_pub_raw/get_image/'+data.data+'?offset='+data.offset+'&limit='+data.limit,
    method:'GET'
  })
}

//KPI评测
export function kpi_ref_dut(data){
  return request({
    url: '/api/ld_sm/smp_pub_raw/kpi_ref_dut',
    method:'POST',
    data
  })
}

//获取KPI结果
export function kpi_result_data(kpi_csv_name){
  return request({
    url: '/api/ld_sm/smp_pub_raw/kpi_result/'+ kpi_csv_name,  //{kpi_csv_name}
    method:'GET'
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

// 根据第一级任务id返回第一级任务的子项
export function smp_sub_task(data){
  return request({
    url: '/api/ld_sm/smp_task/smp_sub_task/'+data,//parent_task_id
    method:'GET'
  })
}


// //强制终止计算任务 更改 浩东前处理
export function forced_stop_pre(data){
  return request({
    url: '/api/ld_pm/pre_task/forced_stop/'+data,//parent_task_id
    method:'GET'
  })
}


//强制终止计算任务 更改 （场景流水线 继红）
export function forced_stop(data){
  return request({
    url: '/api/ld_sm/smp_task/forced_stop/'+data,//parent_task_id
    method:'GET'
  })
}



//获取所有的采集plan列表
export function collection_plan(){
  return request({
    url: '/api/ld_dm/dashboard/collection_plan/',
    method:'GET'
  })
}

//根据采集计划选择已经完成的采集任务
export function plan2task(data){
  return request({
    url: '/api/ld_dm/dashboard/plan2task/'+data,//plan_id
    method:'GET'
  })
}

//根据采集任务选择对应的处理后的tripID
export function task2data(data){
  return request({
    url: '/api/ld_dm/dashboard/task2data/'+data,//task_id
    method:'GET'
  })
}

//创建计算任务
export function computing_task(data){
  return request({
    url: '/api/ld_sm/smp_task/computing_task',
    method:"POST",
    data
  })
}

//查看log 已经更改
export function task_log(data){
  return request({
    url: '/api/ld_pm/pre_task/task_log/'+data,
    method:"GET"
  })
}

//获取视频
export function get_video(data){
  return request({
    url: '/api/ld_sm/smp_pub_raw/get_video/'+data,//scene_id
    method:"GET"
  })
}

//dashbord
export function data_statistics(){
  return request({
    url: '/api/ld_sm/smp_sematics/data_statistics',
    method:"GET"
  })
}

//全部导入
export function magna_scene_info_in(data){
  return request({
    url: '/api/ld_sm/smp_scene/magna_scene_info_in',
    method:"POST",
    data
  })
}

//场景列表 第一层
export function magna_scene_info_type(){
  return request({
    url: '/api/ld_sm/smp_scene/magna_scene_info_type',
    method:"GET"
  })
}

//第二层
export function magna_scene_info(data){
  return request({
    url: '/api/ld_sm/smp_scene/magna_scene_info',
    method:"POST",
    data
  })
}

//场景详情信息
export function sceneid_scene_info(data){
  return request({
    url: '/api/ld_sm/smp_scene/sceneid_scene_info/'+data,
    method:"GET"
  })
}

//获取当前场景的原始数据
export function sceneid_scene_info_detail(data){
  return request({
    url: '/api/ld_sm/smp_scene/sceneid_scene_info_detail/'+data //scene id
  })
}

// 获取创建路径
//获取当前场景的原始数据
export function enum_route(data){
  return request({
    url: '/api/ld_sm/smp_def/enum_route/'+data //tbl_name
  })
}

//根据 create_route 查找对应的场景集
export function route_groups(data){
  return request({
    url: '/api/ld_sm/smp_scene/route_groups/'+data //{create_route}
  })
}

//返回指定场景集下的所有trip
export function group_trips(data){
  return request({
    url: '/api/ld_sm/smp_scene/group_trips/'+data //{scene_group_id}
  })
}

//场景分析 X轴参数名称
export function scepara(){
  return request({
    url: '/api/ld_sm/smp_def/scepara/'
  })
}

//场景分析 场景单一维度分析
export function scene_analysis(data){
  return request({
    url: '/api/ld_sm/smp_scene/scene_analysis',
    method:"POST",
    data
  })
}

//场景分析 Y轴计算方法下拉框
export function param_list_drop_down(){
  return request({
    url: '/api/ld_sm/smp_def/param_list_drop_down'
  })
}

//场景审核 列表获取 统计信息
export function review_scene_count_list(data){
  return request({
    url: '/api/ld_sm/smp_scene/review_scene_count_list',
    method:"POST",
    data
  })
}

//根据场景组ID 获取该场景组中的场景分类
export function review_scene_type_list(data){
  return request({
    url: '/api/ld_sm/smp_scene/review_scene_type_list',
    method:"POST",
    data
  })
}

//审核状态修改
export function review_scene(data){
  return request({
    url: '/api/ld_sm/smp_scene/review_scene',
    method:"POST",
    data
  })
}

//获取场景树列表
export function tree_scene_info(){
  return request({
    url: '/api/ld_sm/smp_def/tree_scene_info',
    method:"GET"
  })
}

//获取所有trip列表
export function mark_trip_list(){
  return request({
    url: '/api/ld_sm/smp_data/mark_trip_list',
    method:"GET"
  })
}

//根据trip 获取到对应的文件列表
export function trip_file_list(trip_id){
  return request({
    url: '/api/ld_sm/smp_data/trip_file_list/'+trip_id,
    method:"GET"
  })
}

//根据 trip 、场景组、场景类型 file_name 查询对应的场景信息
export function mark_scene_list(data){
  return request({
    url: '/api/ld_sm/smp_scene/mark_scene_list',
    method:"POST",
    data
  })
}

//人工打标新增
export function mark_scene_add(data){
  return request({
    url: '/api/ld_sm/smp_scene/mark_scene_add',
    method:"POST",
    data
  })
}

//判断触发点是否重复
export function mark_scene_obj(data){
  return request({
    url: '/api/ld_sm/smp_scene/mark_scene_obj',
    method:"POST",
    data
  })
}

//删除打标场景
export function mark_scen_delete(data){
  return request({
    url: '/api/ld_sm/smp_scene/mark_scen_delete',
    method:"POST",
    data
  })
}

//更新人工打标列表
export function mark_scene_update(data){
  return request({
    url: '/api/ld_sm/smp_scene/mark_scene_update',
    method:"POST",
    data
  })
}


//get OpenX file
export function get_OpenX(group_id){
  return request({
    url: '/api/ld_sm/smp_scene/openx/'+group_id,
    method:"GET"
  })
}


/**
 *
 * 2022.06.29  重构场景搜索
 *
 */

/**
 * /api/ld_sm/smp_def/tree_scene_infos
 *
 * GET /api/ld_sm/smp_def/tree_scene_infos?code_name=Road
 * GET /api/ld_sm/smp_def/tree_scene_infos?display_name=道路大类
 * /smp_def/tree_scene_infos?code_name=Weather
 *
 */
// 场景搜索
export function tree_scene_infos(params) {
  return request({
    url: "/api/ld_sm/smp_def/tree_scene_infos",
    method: "get",
    params
  });
}

// 获取场景树大类列表
// /smp_def/scene_search_conditions
export function scene_search_conditions(params) {
  return request({
    url: "/api/ld_sm/smp_def/scene_search_conditions",
    method: "get",
    params
  });
}

// 场景搜索
// /ld_sm/smp_def/scenes/actions/search
export function searchList(data,limit,offset) {
  console.log(data,'搜索列表');
  return request({
    url: "/api/ld_ss/smp_def/scenes/actions/search?limit="+limit+"&offset="+offset,
    method: "POST",
    data
  });
}

//获取status视频 trip_id=303&start_time=1637069115478266112&end_time=1637069295378266112
export function scene_video(params) {
  return request({
    url: "/api/ld_sm/smp_scene/scene_video",
    method: "get",
    params: params
  });
}

//trip id和源系统目录信息
export function trip_simple_info(data) {
  let url = '/api/ld_dm/dashboard/trip/trip_simple_info'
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

//场景流水线挖掘 任务创建
export function smpprocess_create_task(data) {
  return request({
    url: `/api/ld_sm/smp_task/smpprocess_create_task`,
    method: "POST",
    data
  });
}

//绘制场景详情页图片
export function scene_img_info(scene_id) {
  return request({
    url: `/api/ld_sm/smp_scene/scene_img_info/${scene_id}`,
    method: "get",
  });
}

//导入tagging 数据文件
export function importTaggingDataFile(data) {
  return request({
    url: `/api/ld_sm/smp_scene/tagging_tool_import`,
    method: "POST",
    data
  });
}

//批量删除场景
export function scenesbatch(data) {
  return request({
    url: `/api/ld_sm/smp_scene/scene_info/batch`,
    method: "DELETE",
    data
  });
}
// openx默认地址
// smp_scene/export_path/150?export_type=openx
export function export_OpenXurl(id) {
  return request({
    url: `/api/ld_sm/smp_scene/export_path/`+id+`?export_type=openx`,
    method: "get"
  });
}

//场景 自动导出OpenX smp_scene/openx/145?scene_ids
export function OpenX(params) {
  console.log(params,123);
  return request({
    url: `/api/ld_sm/smp_scene/openx/`+params,
    method: "get"
  });
}

//获取文件默认地址
export function getFIledefPath(data) {
  return request({
    url: `/api/ld_sm/smp_scene/export_path/${data.id}?export_type=${data.type}`,
    method: "get",
  });
}

//导出场景数据
export function exportCSV(params) {
  let url = `/api/ld_sm/smp_scene/csv/${params.group_id}`
  return request({
    url: url,
    method: "GET",
    params
  });
}

// 导出场景数据 相关的
// https://oubaituo1.coding.net/s/7479842c-f270-4a0e-83fe-36ca2d647c20/9#user-content-%E6%84%9F%E7%9F%A5%E9%9B%86%E5%90%88%E6%A0%87%E6%B3%A8%E5%86%85%E5%AE%B9
// 选择标注内容
export function label_content(data) {
  return request({
    url: '/api/ld_ps/perception/label_content?limit=0',
    method: "GET"
  });
}

//自定义场景搜索
//场景分组下拉
export function simple_scene_group(){
  return request({
    url: '/api/ld_sm/smp_def/custom_search_scene/simple_scene_group',
    method: "GET"
  })
}

//自定义搜索列表
export function get_custom_search_scene(data) {
  let url = '/api/ld_sm/smp_def/custom_search_scene'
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

//创建自定义场景搜索
export function created_custom_search_scene(data) {
  return request({
    url: `/api/ld_sm/smp_def/custom_search_scene`,
    method: "POST",
    data
  });
}

//查询场景自定义搜索列表基础信息
export function simple_info(){
  return request({
    url: '/api/ld_sm/smp_def/custom_search_scene/simple_info',
    method: "GET"
  })
}

//查询自定义场景详情
export function custom_search_scene_info(scene_node_id) {
  let url = `/api/ld_sm/smp_def/custom_search_scene/${scene_node_id}`
  return request({
    url: url,
    method: 'GET'
  })
}


//手动导入人工标签检查
export function tagging_check_scene_tree(file_path) {
  let url = `/api/ld_sm/smp_scene/tagging_check_scene_tree?file_path=${file_path}`
  return request({
    url: url,
    method: 'GET'
  })
}