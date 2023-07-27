import request from '@/utils/request'

export function getJiraTasks(){
  return request({
    url: `/api/func_pull_jira/`,
    method: 'GET'
  })
}

export function func_reviewers(){
  return request({
    url: `/api/func_reviewers/`,
    method: 'GET'
  })
}

export function func_report_statistics(data){
  let url = '/api/func_report_statistics/'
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

export function func_report_compute(data){
  let url = '/api/func_report_compute/'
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

export function func_report_export(data){
  let url = '/api/func_report_export/'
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

export function func_users_import(data){
  return request({
    url: `/api/func_users_import/`,
    method: 'POST',
    data
  })
}

export function updatePassword(data){
  return request({
    url: `/api/ld_user/users/${data.user_id}`,
    method: 'PUT',
    data
  })
}

export function func_report_user(data){
  return request({
    url: `/api/func_report_user/`,
    method: 'POST',
    data
  })
}


export function func_project_approval(data){
  return request({
    url: `/api/func_project_approval/`,
    method: 'POST',
    data
  })
}
