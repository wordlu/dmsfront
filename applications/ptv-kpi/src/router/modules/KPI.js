/*
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2022-03-01 14:57:28
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \WEB_FrontEnd\data-management-system\src\router\modules\KPI.js
 */
import mainApp from '@/App.vue'
import layout from '@/layout'

import kpiList from '@/views/KPI/KPIList/KPIList.vue'
import IndicatorCalculation from '@/views/KPI/IndicatorCalculation'
import KPIReport from '@/views/KPI/KPIReport/KPIReport'


const KPInew = {
  path: '/kpiMeasurement',
  component: window.__POWERED_BY_QIANKUN__ ? mainApp : layout,
  name: 'KPI',
  redirect: '/kpiMeasurement/IndicatorCalculation',
  meta: {
    title: 'KPI',
    roles: ['研发','销售'],
    icon: 'KPI'
  },
  children: [
    {
      path: 'IndicatorCalculation',
      component: IndicatorCalculation,
      name: 'IndicatorCalculation',
      hidden: false,
      meta: { title: 'IndicatorCalculation', roles: ['研发','销售'], noCache: true }
    },{
      path: 'kpiReport/:id',
      component: KPIReport,
      name: 'kpiReport',
      hidden: true,
      meta: { title: 'kpiReport', roles: ['研发','销售'], noCache: true }
    }
  ]
}

export default KPInew
