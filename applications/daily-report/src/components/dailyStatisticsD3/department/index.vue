<template>
  <div id="project-chart"
    v-loading="loading"
    element-loading-text="拼命加载中"
    element-loading-spinner="el-icon-loading">
    <div class="chart-area">
      <div class="chart-item mr">
        <insightpage  :allData="allData1" />
      </div>
      <div class="chart-item mr">
        <insightpage  :allData="allData2" />
      </div>
      <div class="chart-item" >
        <div class="table">
          <h2 class="title">
            工时排名前{{labelData.length}}名 (人/时)
          </h2>
          <el-table
            :data="labelData"
            size="mini"
            :cell-style="rowStyle"
            height="300"
            style="width: 100%">
            <el-table-column
              prop="account"
              label="姓名"
              width="140">
              <template #default="scope">
                  {{scope.$index+1}}. {{ scope.row.account }}
              </template>
            </el-table-column>
            <el-table-column
              prop="sumnortime"
              label="正常工时"
              width="80">
              <template #default="scope">
                <div>
                  {{ formatCurrency(scope.row.sumnortime) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="sumovertime"
              label="加班工时"
              width="80">
              <template #default="scope">
                  <div>
                    {{ formatCurrency(scope.row.sumovertime) }}
                  </div>
                </template>
            </el-table-column>
            <el-table-column
              label="合计"
              width="80">
              <template slot-scope="scope">
                  {{ formatCurrency(scope.row.sumnortime,scope.row.sumovertime) }}
                </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
    <div>
      <div class="chart-item mt" ref="chartItemAll">
        <insightpage  :allData="allData4" />
      </div>
    </div>
  </div>
</template>

<script>
import workloadbar from '../chart/workloadbar.vue';
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import { func_report_statistics_charts, } from '@/api/dailyReport'
import { departmentParams } from '../requiredParams'

export default {
  components:{
    insightpage,
    // pieChart , 
    workloadbar, 
  },
  props:{
    search:Object,
    activeProject:String,
    projectKey:String,
    departmentVal: String
  },
  computed: {
    // func_reviewers_info() {
    //   return this.$store.getters.func_reviewers_info
    // }
  },
  data(){
    return{
      loading:true,
      statisticsData:[],
      showWorkType:false,
      showWorkType2:false,
      projects:[],
      datas:[],
      linedatas:[],
      pieData:[],
      legend:[],
      Workinghours:{
        pieData:[],
        legend:[],
      },
      labelData:[],
      updated:0,
      allData1: {
        "data": [],
        "activeContent": {
            "policyName": "arcPie",
            "index": 1,
            "x": "",
            "y": ""
        },
        "initHeight": 280,
        "initWidth": 400,
        "initTitle": "各项目投入工作量 (人/天)",
        "needTitle": true
      },
      allData2: {
        "data": [],
        "activeContent": {
            "policyName": "arcPie",
            "index": 12,
            "x": "",
            "y": ""
        },
        "initHeight": 280,
        "initWidth": 400,
        "initTitle": "",
        "needTitle": true
      },
      allData4: {
        "data": [],
        "activeContent": {
            "policyName": "stack",
            "index": 3,
            "x": "",
            "y": ""
        },
        "initHeight": 280,
        "initWidth": 1000,
        "initTitle": "项目投入明细（总时长）",
        "needTitle": true
      },
      currentDeaprtment: ''
    }
  },
  watch:{
    search: {
      handler: function (val) {
        // this.getStatisicsInfo()
      },
      deep: true
    },
    departmentVal(newV){
      this.loading = true
      this.getStatisicsInfo()
    },
    projectKey(newV){
      this.loading = true
      this.search.projectkey = newV
      this.getStatisicsInfo()
      console.log("projectKey")
    }
  },
  async created(){
    await this.getDepartments()
    // this.getStatisicsInfo()
    // console.log("created")
  },
  async mounted() {
    this.chartItemWidth = this.$refs.chartItemAll.offsetWidth - 24 * 4
    this.allData1.initWidth = this.chartItemWidth / 3
    this.allData2.initWidth = this.chartItemWidth / 3
    this.allData4.initWidth = this.chartItemWidth
  },
  methods:{
    getDepartments() {
      this.$emit('setProjects')
    },
    // 格式化两位小数
    formatCurrency(...values) {
      const sum = values.reduce((acc, value) => acc + (+value || 0), 0);
      return sum.toFixed(2);
    },
    rowStyle({row, column, rowIndex, columnIndex}){
      if (column.label === '正常工时') {
        return 'color: #50BBAE;border: none'
      } else if (column.label === '加班工时') {
        return 'color: #EB4747;border: none'
      } else {
        return 'color: #2D2F39;border: none;font-size: 12px;'
      }
    },
    setValuesForParams(data) {
      return  data.replace('&startDateValue', this.search.start_date).replace('&endDateValue', this.search.end_date).replace('&departmentidValue', this.departmentVal)
    },
    getLoadRate(data) {
      // 负荷率=总工时/正常工时
      return data && data.sumnortime ? ((data.sumnortime + data.sumovertime) / data.sumnortime).toFixed(2) : 0
    },
    async getStatisicsInfo(){
      this.search.projectkey = this.projectKey
      
      // 各部门投入工作量 (人/天)
      const allData1ParamsString = JSON.stringify(departmentParams.allData1Params)
      const allData1ParamsData = this.setValuesForParams(allData1ParamsString)
      func_report_statistics_charts(JSON.parse(allData1ParamsData)).then(res=>{
        this.allData1.activeContent.x = "name"
        this.allData1.activeContent.y = "sumtime"
        this.allData1.data = res.data
      })

      // 正常-加班工时对比 (人/天) 
      const allData2ParamsString = JSON.stringify(departmentParams.allData2Params)
      const allData2ParamsData = this.setValuesForParams(allData2ParamsString)
      func_report_statistics_charts(JSON.parse(allData2ParamsData)).then(res=>{
        this.allData2.activeContent.x = "x"
        this.allData2.activeContent.y = "y"
        // const load_rate = res.data[0] ? res.data[0]['load_rate'].toFixed(2) : 0
        const load_rate = this.getLoadRate(res.data[0])
        this.allData2.initTitle = `正常-加班工时对比 (人/天)`
        if (load_rate) {
          this.allData2.initTitle = `正常-加班工时对比 (人/天)  负荷率${load_rate}`
        }
        const data = res.data.map(it => {
          const arr = [
            {
              x: '正常工时',
              y: it.sumnortime
            },
            {
              x: '加班工时',
              y: it.sumovertime
            }
          ]
          return arr
        })
        this.allData2.data = data.flat()
      })

      // 工时排名 (人/时)
      const allData3ParamsString = JSON.stringify(departmentParams.allData3Params)
      const allData3ParamsData = this.setValuesForParams(allData3ParamsString)
      func_report_statistics_charts(JSON.parse(allData3ParamsData)).then(res=>{
        this.labelData = res.data.slice(0,7)
      })

      // 项目投入明细（总时长）
      const allData4ParamsString = JSON.stringify(departmentParams.allData4Params)
      const allData4ParamsData = this.setValuesForParams(allData4ParamsString)
      func_report_statistics_charts(JSON.parse(allData4ParamsData)).then(res=>{
        this.allData4.activeContent.x = "name"
        this.allData4.activeContent.y = "z"
        this.allData4.activeContent.z = "y"
        const arr = res.data.sort((a,b) => {
          const bsum = res.data.filter(it => it.name === b.name).reduce(function(prev, curr, idx, arr){
            return prev.z + curr.z;
          });
          const asum = res.data.filter(it => it.name === a.name).reduce(function(prev, curr, idx, arr){
            return prev.z + curr.z;
          });
          return bsum - asum
        })
        this.allData4.data = arr
      })
      this.loading = false
    },
  }
}
</script>

<style lang="scss">
#project-chart{
  height: 100%;
  // display: flex;
  overflow: auto;

  .chart-area {
    display: flex;
  }
  .mr {
    margin-right: 24px;
  }
  .mt {
    margin: 24px 10px 10px 0 ;
  }
  .chart-item {
      border: 1px solid #F3F4F7;
      padding: 0 24px 24px;
      height: 350px;
      border-radius: 12px;

      .table {

        .title {
          margin: auto 0;
          color: #2D2F39;
          font-size: 18px;
          font-style: normal;
          font-weight: 600;
          line-height: 40px;
        }

        .el-table thead {
          font-size: 12px;
          color: #8D91A5;
          font-weight: normal;
        }

        .el-table::before {
          background-color: #fff;
        }
      }
    }
}
</style>
