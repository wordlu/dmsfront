/*
 * @Author: your name
 * @Date: 2021-07-09 14:48:54
 * @LastEditTime: 2022-03-02 21:15:00
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 *
 * @FilePath: \data-management-system\src\api\kpi.js
 */
import request from '@/utils/request'

//新版KPI

export function sceneReview(data){
  return request({
    url: `/api/ld_sm/smp_scene/scene_auditing_dashboard`,
    method: 'GET'
  })
}


