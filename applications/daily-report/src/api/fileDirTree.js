import request from '@/utils/request'
// 文件目录树接口---

// 展示trip层级信息   ?limit="${limit}+"&offset="+${offset}&key_word=&data_source_system=PRE_PROCESS
export function trip(params) {
  return request({
    url: `/api/ld_dm/data_center/file_tree/trip?limit=0&data_source_system=${params}`,
    method: "GET",
    params
  });
}

//某个 trip 所有文件访问情况
export function file(trip_id,data_source_system) {
  return request({
    url: `/api/ld_dm/data_center/file_tree/file?limit=0&trip_id=${trip_id}&key_word=&data_source_system=${data_source_system}`,
    method: "GET"
    // params
  });
}

// 查询某个文件的 topic
export function topic(file_id) {
  return request({
    url: `/api/ld_dm/data_center/file_tree/topic?file_id=${file_id}&key_word=`,
    method: "GET",
    // params
  });
}




