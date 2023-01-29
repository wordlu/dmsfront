import request from '@/utils/request'


// 模块列表查询 app_name  module_name
export function moduleslist(params) {
  return request({
    url: '/api/ld_project/modules',
    method: 'get',
    params
  })
}
// 新增模块
export function addModules(data) {

  return request({
    url: '/api/ld_project/modules',
    method: 'post',
    data
  })
}

// 删除模块
export function delModules(params) {
  return request({
    url: '/api/ld_project/modules',
    method: 'Delete',
    params
  })
}
// 恢复模块
export function recoverModules(params) {
  return request({
    url: '/api/ld_project/recover_module',
    method: 'get',
    params
  })
}
// ?id=148

// 复制模块
export function copyModules(data) {
  return request({
    url: '/api/ld_project/modules_copy',
    method: 'post',
    data
  })
}

// 更新模块详情
export function editModules(data) {
  return request({
    url: '/api/ld_project/modules',
    method: 'put',
    data
  })
}


// 添加模块到项目
export function addModulesToProject(data) {
  // project_id
  let project_id = data.project_id
  return request({
    url: `/api/ld_project/projects/${project_id}/modules`,
    method: 'PUT',
    data
  })
}

// 删除项目模块
export function delModulesToProject(data) {
  // project_id
  let project_id = data.project_id
  return request({
    url: `/api/ld_project/projects/${project_id}/modules`,
    method: 'delete',
    data
  })
}
// /api/ld_project/projects/1/modules


// 模块依赖详情
export function modulesRequirements(params) {
  return request({
    url: `/api/ld_project/modules`,
    method: 'get',
    params
  })
}


// ---------------项目-------------------
// 查询项目列表
export function getProjectList(params) {
  return request({
    url: `/api/ld_project/projects`,
    method: 'get',
    params
  })
}
// 查询项目列表（全部）
export function getProjectList_simple(params) {
  return request({
    url: `/api/ld_project/all_projects`,
    method: 'get',
    params
  })
}


// 删除项目
export function delProjects(params) {
  // project_id
  return request({
    url: '/api/ld_project/projects',
    method: 'Delete',
    params
  })
}

// 恢复删除的项目
//
export function recoverProjects(params) {
  // project_id
  return request({
    url: '/api/ld_project/projects',
    method: 'PUT',
    params
  })
}

// 新增项目
export function addProjects(data) {
  return request({
    url: '/api/ld_project/projects',
    method: 'post',
    data
  })
}

// 复制项目
export function copyProjects(params) {
  return request({
    url: `/api/ld_project/copy_projects/${params.project_id}`,
    method: 'get',
    params
  })
}

//
// 项目中模块详情
export function getProjectsModules(params) {
  return request({
    // url: `/api/ld_project/copy_projects/${params.project_id}`,
    url: `/api/ld_project/projects/${params.project_id}/modules`,
    method: 'get',
    params
  })
}
// 项目编辑
export function editProject(data) {
  return request({
    url: `/api/ld_project/update_projects`,
    method: 'put',
    data
  })
}

















//
export function createArticle(data) {
  return request({
    url: '/api/ld_sm/vue-element-admin/article/create',
    method: 'post',
    data
  })
}
