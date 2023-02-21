
import request from "@/utils/request";

//1、高价值场景列表页
export function get_info_list(params) {
  return request({
    url: "/api/get_info_list?record=1&country=China ",
    method: "GET",
    params
  });
}


//2、高价值场景详情页
export function scene_detail(params) {
  return request({
    url: `/api/scene_detail/${params.id}?record=1&country=China`,
    method: "GET",
    params
  });
}

// 申请数据
export function apply_data(params) {
  return request({
    url: "/api/apply_data",
    method: "GET",
    params
  });
}





