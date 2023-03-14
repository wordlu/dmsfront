/*
. * @Date: 2021-09-10 16:04:57
 * @Last Modified by:  karson
 * @Last Modified time: 2021-09-10 16:04:57
 */

const apps = [
  {
    name: "dm",
    entry: "/site1/DataCollection_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/site1/dm"
  },
  {
    name: "sm",
    entry: "/site1/Scene_FrontEnd/",
    container: "#Appmicro",
    activeRule: [
      '/site1/sm/pipelineManage/Pipeline',
      '/site1/sm/pipelineManage/scenarioTaskPipeline',
      '/site1/sm/scenarioManage',
      '/site1/sm/objectLibraryManage/',
      '/site1/sm/sceneAnnotationReview'
    ]
  },
  {
    name: "kpi",
    entry: "/site1/Kpi_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/site1/kpi"
  },
  {
    name: "ps",
    entry: "/site1/PerceptionSet_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/site1/ps"
  },
  {
    name: "pm_cexun",
    entry: "/site1/cexun_pipeline_front_end/",
    container: "#Appmicro",
    activeRule: "/site1/sm/pipelineManage/cexunPipelineList"
  },
  {
    name: "pm_common",
    entry: "/site1/common_pipeline_frontend/",
    container: "#Appmicro",
    activeRule: ["/site1/sm/pipelineManage/roadList","/site1/sm/pipelineManage/InnovizList"]
  },
  {
    name: "site2_dm",
    entry: "/site2/DataCollection_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/site2/dm"
  },
  {
    name: "site2_kpi",
    entry: "/site2/Kpi_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/site2/kpi"
  }
]

// const apps = [
//   {
//     name: "dm",
//     entry: "/DataCollection_FrontEnd/",
//     container: "#Appmicro",
//     activeRule: "/dm"
//   },
//   {
//     name: "sm",
//     entry: "/Scene_FrontEnd/",
//     container: "#Appmicro",
//     activeRule: [
//       '/sm/pipelineManage/Pipeline',
//       '/sm/pipelineManage/scenarioTaskPipeline',
//       '/sm/scenarioManage',
//       '/sm/objectLibraryManage/',
//       '/sm/sceneAnnotationReview'
//     ]
//   },
//   {
//     name: "kpi",
//     entry: "/Kpi_FrontEnd/",
//     container: "#Appmicro",
//     activeRule: "/kpi"
//   },
//   {
//     name: "ps",
//     entry: "/PerceptionSet_FrontEnd/",
//     container: "#Appmicro",
//     activeRule: "/ps"
//   },
//   {
//     name: "pm_cexun",
//     entry: "/cexun_pipeline_front_end/",
//     container: "#Appmicro",
//     activeRule: "/sm/pipelineManage/cexunPipelineList"
//   },
//   {
//     name: "pm_common",
//     entry: "/common_pipeline_frontend/",
//     container: "#Appmicro",
//     activeRule: ["/sm/pipelineManage/roadList","/sm/pipelineManage/InnovizList"]
//     // activeRule:location => location.pathname.startsWith(['/sm/pipelineManage/roadList', '/sm/pipelineManage/InnovizList'])
//   },
// ]

// 导出的是registerMicroApps的第一个参数，是一个对象数组，其中数组每个字段的作用如下：
// （1）name：微应用的名称，后面改造微应用的时候一定要与这个name对应
// （2）entry：微应用运行的域名加端口，我用的是本地8088端口
// （3）container：启动微应用需要一个dom容器，里面就是这个dom容器的 id
// （4）activeRule：触发启动微应用的规则，当检测到url中含有activeRule的值时，将启动微应用
export default apps
