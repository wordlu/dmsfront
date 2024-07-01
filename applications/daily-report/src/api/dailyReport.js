import request from '@/utils/request'

//组织结构树
export function func_structures_tree(data){
  let url = '/api/func-structures'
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
    method: 'GET',
  })
}

//日报审批
export function func_approve_flow_review(data) {
  let url = '/api/func-approve-flow'
  return request({
    url: url,
    method:'POST',
    data
  })
}

// 创建日报
// http://daily-report-dev.10.86.14.200.nip.io/api/func-approve-flow/
export function func_approve_flow(data) {
  let url = '/api/func-approve-flow'
  return request({
    url: url,
    method:'POST',
    data
  })
}

// 图表请求
export function func_report_statistics_charts(data) {
  let url = '/api/func-report-statistics-charts'
  return request({
    url: url,
    method:'POST',
    data
  })
}

// BU统计
export function func_users_bu() {
  return request({
    url: `/api/func-users-bu`,
    method: 'GET'
  })
}

export function getJiraTasks(){
  // return request({
  //   url: `/api/func_pull_jira/`,
  //   method: 'GET'
  // })
}

export function func_reviewers(){
  // return request({
  //   url: `/api/func_reviewers/`,
  //   method: 'GET'
  // })
}

export function func_reviewers_v2(params) {
  return request({
    url: `/api/func-reviewers-v2/`,
    method: 'GET',
    params
  })
}

export function func_review_projects() {
  return request({
    url: `/api/func-review-projects/`,
    method: 'GET'
  })
}

export function func_report_statistics(data){
  // let url = '/api/func_report_statistics/'
  // let matrix = Object.entries(data)
  // matrix.forEach((item,index)=>{
  //   if(index == 0){
  //     url+=`?${item[0]}=${item[1]}`
  //   }else{
  //     url+=`&${item[0]}=${item[1]}`
  //   }
  // })
  // return request({
  //   url: url,
  //   method: 'GET'
  // })
}

export function func_report_compute(data){
  // let url = '/api/func_report_compute/'
  // let matrix = Object.entries(data)
  // matrix.forEach((item,index)=>{
  //   if(index == 0){
  //     url+=`?${item[0]}=${item[1]}`
  //   }else{
  //     url+=`&${item[0]}=${item[1]}`
  //   }
  // })
  // return request({
  //   url: url,
  //   method: 'GET'
  // })
}

export function func_report_export(data){
  // let url = '/api/func_report_export/'
  // let matrix = Object.entries(data)
  // matrix.forEach((item,index)=>{
  //   if(index == 0){
  //     url+=`?${item[0]}=${item[1]}`
  //   }else{
  //     url+=`&${item[0]}=${item[1]}`
  //   }
  // })
  // return request({
  //   url: url,
  //   method: 'GET'
  // })
}

export function func_report_department_export(data){
  // let url = '/api/func_report_department_export/'
  // let matrix = Object.entries(data)
  // matrix.forEach((item,index)=>{
  //   if(index == 0){
  //     url+=`?${item[0]}=${item[1]}`
  //   }else{
  //     url+=`&${item[0]}=${item[1]}`
  //   }
  // })
  // return request({
  //   url: url,
  //   method: 'GET'
  // })
}

export function func_report_presale_export(data){
  // let url = '/api/func_report_presale_export/'
  // let matrix = Object.entries(data)
  // matrix.forEach((item,index)=>{
  //   if(index == 0){
  //     url+=`?${item[0]}=${item[1]}`
  //   }else{
  //     url+=`&${item[0]}=${item[1]}`
  //   }
  // })
  // return request({
  //   url: url,
  //   method: 'GET'
  // })
}

export function func_users_import(data){
  // return request({
  //   url: `/api/func_users_import/`,
  //   method: 'POST',
  //   data
  // })
}

export function updatePassword(data){
  return request({
    url: `/api/ld_user/users/${data.user_id}`,
    method: 'PUT',
    data
  })
}
// 新人员导入
export function func_report_user(data){
  return request({
    url: `/api/func-users`,
    method: 'POST',
    data
  })
}


export function func_project_approval(data){
  // return request({
  //   url: `/api/func_project_approval/`,
  //   method: 'POST',
  //   data
  // })
}


// http://daily-report.dms.liangdao.ai.10.86.14.200.nip.io/api/func_report_unwrite/?account=xuanyu.zhu
// 获取补填日报日期列表
export function func_report_unwrite(params){
  return request({
    url: `/api/func-report-unwrite/`,
    method: 'GET',
    params
  })
}

// 日报导入
export function func_report_import(data){
  return request({
    url: `/api/func-report-import/`,
    method: 'POST',
    data
  })
}


//批量审核 http://daily-report.dms.liangdao.ai.10.86.14.200.nip.io/api/func_report_bulk_review/
export function func_report_bulk_review(data){
  // return request({
  //   url: `/api/func_report_bulk_review/`,
  //   method: 'POST',
  //   data
  // })
}



// 获取工作日情况 /api/func_is_workday/?check_date=2023-01-01
export function func_is_workday(params){
  return request({
    url: `/api/func-is-workday/`,
    method: 'GET',
    params
  })
}

// 项目获取附带人员
export function getProject_new(params){
  // return request({
  //   url: `/api/func_projectuserlog/`,
  //   method: 'GET',
  //   params
  // })
}
// 编辑&创建附带人员
export function addProject_new(data){
  // return request({
  //   url: `/api/func_projectuserlog/`,
  //   method: 'POST',
  //   data
  // })
}

// 编辑&创建  天阳2024.1.4
export function addProject_new2(data){
  // return request({
  //   url: `/api/func-projects-keyclock`,
  //   method: 'POST',
  //   data
  // })
}

// 项目人员借调导出
export function func_projectuserlog_export(params){
  // return request({
  //   url: `/api/func_projectuserlog_export/`,
  //   method: 'GET',
  //   params
  // })
}


//action
export function fetchComponentsAction(query) {
  return request({
    url: `http://${window.server.ssoPrefix}/api/access-policy/action`,
    method: 'get',
    headers: {
      'Ld-Project': query.LDProject
    }
  })
}

// 新人员树
export function func_users_tree(){
  // return request({
  //   url: `/api/func-users/`,
  //   method: 'GET',
  // })
}

// 新 部门列表
// export function func_users_dep(params){
//   return request({
//     url: `/api/func-users/`,
//     method: 'GET',
//     params
//   })
// }
// 新 同步
export function func_users_synchronous(){
  return request({
    url: `/api/func-users-synchronous/`,
    method: 'GET',
  })
}

// 人员归档
export function func_remove_user_roles(data){
  return request({
    url: `/api/func-remove-user-roles/`,
    method: 'POST',
    data
  })
}
// 新 项目列表
export function func_user_projects(params){
  return request({
    url: `/api/func-user-projects`,
    method: 'GET',
    params
  })
}

// 新  新建项目三级bu联动
export function func_bu_dep_manager(){
  return request({
    url: `/api/func-bu-dep-manager`,
    method: 'GET',

  })
}

// 天阳 新建项目





