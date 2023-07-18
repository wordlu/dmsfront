

export default class PhDataSource {
    constructor(id, projectId, datasetName, adapter=null) {
        this.id = id
        this.sort = {}
        this.filter = {}
        this.projectId = projectId
        this.name = datasetName
        this.batch_size = 100
        if (!adapter)
            this.adapter = this.defaultAdapter
        this.debugToken = "943a2d87af3d5ff226830189339db32e4f8d2c2a5664f5c2b1cf30294b065782"
    }

    defaultAdapter(row, cols) {
        let result = []
        for (let idx = 0; idx < cols.length; ++idx) {
            result.push(row[cols[idx]])
        }
        return result
    }

    refreshPolicyData(ele, policyQuery, policySchema) {
      ele.policy.datasource.data = [
          {
              "xProperty": "物体车切出",
              "yProperty": 141
          },
          {
              "xProperty": "主车减速",
              "yProperty": 378
          },
          {
              "xProperty": "主车加速",
              "yProperty": 357
          },
          {
              "xProperty": "主车跟随前车",
              "yProperty": 273
          },
          {
              "xProperty": "物体车切入",
              "yProperty": 252
          },
          {
              "xProperty": "前方无车",
              "yProperty": 84
          },
          {
              "xProperty": "周围物体密度11-15",
              "yProperty": 63
          },
          {
              "xProperty": "主车停车",
              "yProperty": 63
          },
          {
              "xProperty": "周围物体密度6-10",
              "yProperty": 42
          },
          {
              "xProperty": "周围物体密度16-20",
              "yProperty": 42
          },
          {
              "xProperty": "主车转弯",
              "yProperty": 21
          }
      ]

      ele.dataIsReady++
    }
}
