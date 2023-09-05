import request from '@/utils/request'

export function kpi_open_file(id) {
  return request({
    url: `/api/ld_kpi/kpi_open_file/${id}`,
    method: 'GET'
  })
}