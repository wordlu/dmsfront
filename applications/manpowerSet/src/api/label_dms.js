import request from '@/utils/request'

export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
  })
}

// 算法感知评测结果 列表

export function label_tasks(params){
  return request({
    // url: `/api/label_dms/models/tasks`,
    url: `/api/ca_dms/models/tasks`,
    method: 'GET',
    params
  })
}

// 删除用户
export function label_tasks_user_remove(params){
  return request({
    // url: `/api/label_dms/models/users/${params.id}`,
    url: `/api/ca_dms/models/users/${params.id}`,
    method: 'DELETE',
  })
}
// 删除组
export function label_tasks_groups_remove(params){
  return request({
    // url: `/api/label_dms/models/groups/${params.id}`,
    url: `/api/ca_dms/models/groups/${params.id}`,
    method: 'DELETE',
  })
}
// 
// 获取大组下的小组
//http://localhost:1024/api/label_dms/models/groups/LD18c69a7b/children
export function groups_children(params){
  return request({
    // url: `/api/label_dms/models/groups/${params.id}/children`,
    url: `/api/ca_dms/models/groups/${params.id}/children`,
    method: 'GET',
    // params
  })
}


// api/label_dms/models/groups/LD146385b4
export function addUserToGroups(params){
  return request({
    // url: `/api/label_dms/models/groups/${params.id}`,
    url: `/api/ca_dms/models/groups/${params.id}`,
    method: 'PATCH',
    params
  })
}

//更新用户信息
export function putUsers(data){
  return request({
    url: `/api/ld_user/users/${data.user_id}`,
    method: 'PUT',
    data
  })
}

export function syncUser(){
  return request({
    url: `/api/func_sync_user?fork=sync_users`,
    method: 'POST'
  })
}

export function addUser(data){
  return request({
    url: `/api/ld_user/users`,
    method: 'POST',
    data
  })
}


export function deleteUser(id, userid){
  return request({
    url: `/api/ca_dms/models/users/${id}`,
    method: 'delete'
  })
}