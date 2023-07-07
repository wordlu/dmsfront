
import request from '@/utils/request'

//标注管理 2023-5-11

//
export function customers(params){
  return request({
    url: `/api/ld_labeling/customers/`,
    method: 'GET',
    params
  })
}

//项目详情
export function projects(params){
  return request({
    url: `/api/ld_labeling/projects/`,
    method: 'GET',
    params
  })
}
// 项目编辑
export function projects_update(data) {
  return request({
    url: `/api/ld_labeling/projects/${data.id}`,
    method: 'PUT',
    data
  })
}
// 批次列表

export function databatches(params){
  return request({
    url: `/api/ld_labeling/databatches/`,
    method: 'GET',
    params
  })
}

// 新建批次
export function post_databatches(data){
  return request({
    url: `/api/ld_labeling/databatches/`,
    method: 'POST',
    data
  })
}


// 单个批次信息xiangqing
export function get_one_databatches_detail(params){
  return request({
    url: `/api/ld_labeling/databatches/`+params.id,
    method: 'GET',
    // params
  })
}
// 修改单个批次
export function edit_one_databatches_detail(data){
  return request({
    url: `/api/ld_labeling/databatches/`+data.id,
    method: 'PUT',
    data,
    autoHandleError: false
  })
}





// 获取用户
export function get_user(params){
  params.limit=9999
  return request({
    url: `/api/ld_user/users`,
    method: 'GET',
    params
  })
}

// 批次下属trip 批次详情页内
export function get_trip_from_databatches(params){
  return request({
    url: `/api/ld_labeling/trip/`,
    method: 'GET',
    params
  })
}

// 获取trip的状态列表
export function get_trip_status_list(params) {
  return request({
    url: `/api/ld_labeling/trip/enums/`,
    method: 'GET'
  })
}



// /api/ld_labeling/databatches/{id}/step_list/


//获取步骤配置 批次
export function batch_trip_config(params){
  return request({
    url: `/api/ld_labeling/databatches/${params.id}/step_list/`,
    method: 'GET',
    params
  })
}



//获取步骤配置 trip
export function trip_config(params){
  return request({
    url: `/api/ld_labeling/trip/${params.id}/get_step_config/`,
    method: 'GET',
    params
  })
}

// 获取trip列表
export function tripList(params){
  return request({
    url: `/api/ld_labeling/trip`,
    method: 'GET',
    params
  })
}

// 新建trip
export function add_trips(data){
  return request({
    url: `/api/ld_labeling/trip/`,
    method: 'POST',
    data
  })
}


// 获取trip详情
export function tripDetail(params){
  return request({
    url: `/api/ld_labeling/trip/${params.id}/`,
    method: 'GET',
    params
  })
}
// 编辑trip详情
export function edit_tripDetail(data){
  return request({
    url: `/api/ld_labeling/trip/${data.id}/`,
    method: 'PUT',
    data
  })
}
// trip大步骤页签
// /api/ld_labeling/trip/{id}/get_step_config/

export function tripDetail_get_step_config(params){
  return request({
    url: `/api/ld_labeling/trip/${params.id}/get_step_config/`,
    method: 'GET',
    params
  })
}

// 步骤 todo?

export function stepDetail(params){
  return request({
    url: `/api/ld_labeling/step/`,
    method: 'GET',
    params
  })
}




// 获取小步骤列表 todo

export function substepDetail(params){
  return request({
    url: `/api/ld_labeling/child_step/`,
    method: 'GET',
    params
  })
}

// 获取某个小步骤详情

export function substepDetailForOne(id){
  return request({
    url: `/api/ld_labeling/child_step/`+id,
    method: 'GET',
    // params
  })
}


// 小步骤详情
export function child_step_file(params){
  return request({
    url: `/api/ld_labeling/child_step_file/${params.id}/`,
    method: 'GET',
    params
  })
}

// 修改 小步骤详情
export function put_child_step(data){
  return request({
    url: `/api/ld_labeling/child_step_file/${data.id}/`,
    method: 'PUT',
    data
  })
}

// 获取所有空间域
export function agent_zone_list() {
  return request({
    url: `/api/ld_labeling/agent_zone/`,
    method: 'GET',
  })
}

// 注册trip
export function register_trip(data) {
  return request({
    url: `/api/ld_labeling/trip/register/`,
    method: 'POST',
    data
  })
}

// 下载批次
export function downLoad_batch(params){
  return request({
    url: `/api/ld_labeling/databatches/`,
    method: 'GET',
    responseType: 'blob',
    params
  })
}

// 下载TRips
export function downLoad_Trips(params){
  return request({
    url: `/api/ld_labeling/trip/`,
    method: 'GET',
    responseType: 'blob',
    params
  })
}
// 下载文件
export function downLoad_Files(params){
  return request({
    url: `/api/ld_labeling/file/batches_file/`,
    method: 'GET',
    responseType: 'blob',
    params
  })
}

// trip 详情页导出文件
// ?trip_ids=260,261

export function downLoad_trip_file(params){
  return request({
    url: `/api/ld_labeling/file/trip_file/`,
    method: 'GET',
    responseType: 'blob',
    params
  })
}



// 2023 新增获取公司接口
export function getCompanys() {
  return request({
    url: '/api/ld_user/companys',
    method: 'GET'
  })
}

// 批量下发
export function issued_trips(data) {
  return request({
    url: `/api/ld_labeling/databatches/${data.patches_id}/issued_trips/`,
    method: 'PUT',
    data
  })
}
// 批量编辑

export function update_step_status(data) {
  return request({
    url: `/api/ld_labeling/databatches/${data.patches_id}/update_step_status/`,
    method: 'PUT',
    data
  })
}

//获取大步骤状态列表
// /api/ld_labeling/databatches/{id}/step_status_list/
export function step_status_list(params){
  return request({
    url: `/api/ld_labeling/databatches/${params.patches_id}/step_status_list/`,
    method: 'GET',
    params
  })
}
// 子步骤错误列表
// /api/ld_labeling/label_error/
export function label_error_List(params){
  return request({
    url: `/api/ld_labeling/label_error/`,
    method: 'GET',
    params
  })
}

// 错误详情
///api/ld_labeling/label_error/{id}/
export function error_detail(params){
  return request({
    url: `/api/ld_labeling/label_error/${params.id}/`,
    method: 'GET',
    params
  })
}

///api/ld_labeling/label_error/{id}/
export function edit_error_detail(data){
  return request({
    url: `/api/ld_labeling/label_error/${data.id}/`,
    method: 'PUT',
    data
  })
}

// 错误状态列表
export function error_status_list() {
  return request({
    url: `/api/ld_labeling/label_error/enums/`,
    method: 'GET',
  })
}

// trip详情下文件列表
export function trip_page_fileList(params){
  return request({
    url: `/api/ld_labeling/file/`,
    method: 'GET',
    params
  })
}

// trip下原始文件列表
export function trip_raw_file_list(params) {
  return request({
    url: `/api/ld_labeling/file/raw_file/`,
    method: 'GET',
    params
  })
}

// trip详情-重新注册文件
export function register_file (step_id){
  return request({
    url: `/api/ld_labeling/step/${step_id}/register_file/`,
    // url: `/api/ld_labeling/step/1113/register_file/`,
    method: 'POST',
    // params
  })
}

// trip详情-删除文件
export function delete_file (id){
  return request({
    url: `/api/ld_labeling/file/?ids=${id}`,
    method: 'DELETE',
    // params
  })
}


//新建错误

export function add_label_error (data){
  return request({
    url: `/api/ld_labeling/label_error/`,
    method: 'POST',
    data
  })
}

// 重新统计项目
export function statistics_project(project_id) {
  return request({
    url: `/api/ld_labeling/projects/${project_id}/statistics/`,
    method: 'POST',
  })
}

// 重新统计批次
export function statistics_databatches(databatches_id) {
  return request({
    url: `/api/ld_labeling/databatches/${databatches_id}/statistics/`,
    method: 'POST',
  })
}

// 重新统计trip
export function statistics_trip(trip_id) {
  return request({
    url: `/api/ld_labeling/trip/${trip_id}/statistics/`,
    method: 'POST',
  })
}

// 重新检查文件
export function check_files(step_id) {
  return request({
    url: `/api/ld_labeling/step/${step_id}/statistics/`,
    method: 'POST',
  })
}

// 重新统计子步骤
export function statistics_child_step(child_step_file_id) {
  return request({
    url: `/api/ld_labeling/child_step_file/${child_step_file_id}/statistics/`,
    method: 'POST',
  })
}


// /api/ld_labeling/my_tasks/
// trip详情下文件列表
export function my_tasks(params){
  return request({
    url: `/api/ld_labeling/my_tasks`,
    method: 'GET',
    params
  })
}

// 我的任务-状态遍历
export function databatches_enums(params){
  return request({
    url: `/api/ld_labeling/databatches/enums/`,
    method: 'GET',
    params
  })
}

//  获取通过批次id大步骤
export function patchGetStep(params){
  return request({
    url: `/api/ld_labeling/databatches/${params.id}/step_list/`,
    method: 'GET',
    params
  })
}

//  获取通过批次id小步骤
export function patchGetSubStep(params){
  return request({
    url: `/api/ld_labeling/databatches/${params.id}/child_step_list/`,
    method: 'GET',
    params
  })
}

//  获取小步骤状态
export function patchGetSubStepStatus(params){
  return request({
    url: `/api/ld_labeling/databatches/${params.id}/child_step_status_list/`,
    method: 'GET',
    params
  })
}
// /api/ld_labeling/databatches/{id}/child_step_status_list/




// 我的任务-信息-废弃
// export function statistics_info(){
//   return request({
//     url: `/api/ld_labeling/my_tasks/statistics_info/`,
//     method: 'GET',

//   })
// }

// 可认领任务的大步骤列表 -复用 批次列表 databatches 多传几个值


// 可认领任务的大步骤列表
export function claimable_steps(params){
  return request({
    url: `/api/ld_labeling/my_tasks/claimable_steps/`,
    method: 'GET',
    params
  })
}

//可认领任务的小步骤列表
export function claimable_child_steps(params){
  return request({
    url: `/api/ld_labeling/my_tasks/claimable_child_steps/`,
    method: 'GET',
    params
  })
}

// 可认领任务的数量, 分Trip和文件统计
export function claimable_tasks(params){
  return request({
    url: `/api/ld_labeling/my_tasks/claimable_tasks/`,
    method: 'GET',
    params
  })
}

// 认领任务
export function claim_task(data){
  return request({
    url: `/api/ld_labeling/my_tasks/claim_task/`,
    method: 'POST',
    data
  })
}

// // 批量修改我的任务状态
// export function update_status_claim_task(data){
//   return request({
//     url: `/api/ld_labeling/my_tasks/update_status/`,
//     method: 'POST',
//     data
//   })
// }


//重读jira
export function read_jira(data){
  return request({
    url: `/api/ld_labeling/child_step/${data.id}/read_jira`,
    method: 'POST',
    data
  })
}


// 批量修改我的任务状态中小步骤状态列表

export function child_step_statuses(params){
  return request({
    url: `/api/ld_labeling/my_tasks/child_step_statuses/`,
    method: 'GET',
    params
  })
}


//批量修改我的任务状态
export function my_tasks_child_step_statuses(data){
  return request({
    url: `/api/ld_labeling/my_tasks/update_status/`,
    method: 'PUT',
    data
  })
}

//批量修改trip状态
export function trip_patch_statuses(data){
  return request({
    url: `/api/ld_labeling/child_step_file/update_status/`,
    method: 'PUT',
    data
  })
}


// 修改trip大步骤
export function trip_step_edit(data){
  return request({
    url: ` /api/ld_labeling/step/${data.id}/`,
    method: 'PUT',
    data
  })
}

// 上传错误图片
export function upload_error_image(error_id, img_file) {
  const formData = new FormData();
  formData.append('file', img_file);
  return request({
    url: `/upload/ld_labeling/img/${error_id}/label_error/`,
    method: 'POST',
    data: formData,
    headers: { 'Content-type': 'multipart/form-data'}
  })
}
