import request from '@/utils/request'

export function getMdData(query) {
  return request({
    url: `/${query.path}`,
    method: 'get',
    params: {}
  })
}
