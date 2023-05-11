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