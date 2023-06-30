import request from '@/utils/request'

export function func_file_tree(path) {
  return request({
    url: `/api/func_file_tree/?dir_path=${path}`,
    method: 'get'
  })
}
