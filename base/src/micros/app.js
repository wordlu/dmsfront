
/**
 * Set to Front Base Configuration
 * @param { Type } arg:definition
 *
 * @param { String } name: System ID
 * @param { String } entry: Deployment path, relative path (relative to the base root directory or http address)
 * @param { String } container: Container (read-only option is required and cannot be changed)
 * @param { String , Array } activeRule: Formulation of page routing matching rules (must be filled in according to the actual project configuration)
 *
 * */

const registerMicroApps = [
  {
    name: "dm",
    entry: process.env.NODE_ENV === 'development'?"http://localhost:9527/DataCollection_FrontEnd/":"/DataCollection_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/dm",
    props:{

    }
  },
  {
    name: "ps",
    entry: process.env.NODE_ENV === 'development'?"http://localhost:9533/PerceptionSet_FrontEnd/":"/PerceptionSet_FrontEnd/",
    container: "#Appmicro",
    activeRule: "/ps",
    props:{

    }
  },
  {
    name: "sm",
    entry: "/Scene_FrontEnd/",
    container: "#Appmicro",
    activeRule: [
      '/sm/pipelineManage/Pipeline',
      '/sm/pipelineManage/scenarioTaskPipeline',
      '/sm/scenarioManage',
      '/sm/objectLibraryManage/',
      '/sm/sceneAnnotationReview',
      '/sm/sceneReview'
    ],
    props:{

    }
  },
  {
    name: "kpi",
    entry: process.env.NODE_ENV === 'development'?"http://localhost:9528/Kpi_FrontEnd/":"/Kpi_FrontEnd/",
    // entry: "/Kpi_FrontEnd/",
    container: "#Appmicro",
    activeRule: ["/kpi"],
    props:{

    }
  },
  {
    name: "pt",
    entry: "/Perception_training_management/",
    container: "#Appmicro",
    activeRule: ["/pt"],
    props:{

    }
  },
  {
    name: "pm_cexun",
    entry: "/cexun_pipeline_front_end/",
    container: "#Appmicro",
    activeRule: "/sm/pipelineManage/cexunPipelineList",
    props:{

    }
  },
  {
    name: "pm_common",
    entry: "/common_pipeline_frontend/",
    container: "#Appmicro",
    type:'pipeline',
    defaultRule:'/sm/pipelineManage',
    activeRule: ["/sm/pipelineManage/roadList","/sm/pipelineManage/InnovizList","/sm/pipelineManage/h7List"],
    props:{

    }
  },
  {
    name: "version",
    entry: "/Version_FrontEnd/",
    container: "#Appmicro",
    activeRule: ["/project/versionManage"],
    props:{

    }
  }
]

export default registerMicroApps;
