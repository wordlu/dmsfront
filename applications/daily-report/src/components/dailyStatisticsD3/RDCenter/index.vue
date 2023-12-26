<template>
  <div id="RDCenter">
    <div class="charts" ref="chartItemAll">
        <div class="chart-item mr">
          <insightpage  :allData="allData1" />
        </div>
        <div class="chart-item">
          <insightpage  :allData="allData2" />
        </div>
    </div>
  </div>
</template>

<script>
import { func_report_statistics , func_report_compute } from '@/api/dailyReport'
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import pieChart from '../chart/vpChart.vue';
import workloadbar from '../chart/workloadbar.vue';
import { func_report_statistics_charts, } from '@/api/dailyReport'
import { BUParams } from '../requiredParams'

export default {
  props:{
    search:Object,
    BUVal: String,
  },
  components:{
    insightpage,
    pieChart , 
    workloadbar
  },
  watch:{
    BUVal(newV){
      this.loading = true
      this.getStatisicsInfo()
    },
    search: {
      handler: function (val) {
        // this.getStatisicsInfo(true) 
      },
      deep: true
    },
    tabPosition(newV){
      this.statisticsData.forEach(item => {
        if(item.hasOwnProperty(this.tabPosition)){
          this.activeData = item[this.tabPosition]
        }
      });
    }
  },
  data(){
    return{
      statisticsData:[],
      tabPosition:'week',
      activeData:{},
      project:[],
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
      departmentpie:{
        pieData:[],
        legend:[],
      },
      labelData:[],
      allData1: {
        "data": [],
        "activeContent": {
            "policyName": "arcPie",
            "index": 1,
            "x": "",
            "y": ""
        },
        "initHeight": 420,
        "initWidth": 380,
        "initTitle": "项目总投入 (人/天) ",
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
        "initHeight": 420,
        "initWidth": 400,
        "initTitle": "各部门投入工作量 (人/天)",
        "needTitle": true
      },
    }
  },
  async created(){
    this.getStatisicsInfo()
  },
  async mounted() {
    this.chartItemWidth = this.$refs.chartItemAll.offsetWidth - 40 * 4
    this.allData1.initWidth = this.chartItemWidth / 2
    this.allData2.initWidth = this.chartItemWidth / 2
  },
  methods:{
    setValuesForParams(data) {
      return  data.replace('&startDateValue', this.search.start_date).replace('&endDateValue', this.search.end_date).replace('&structures_id', this.BUVal).replace('&parent', this.BUVal)
    },
    getStatisicsInfo(){
      delete this.search.projectkey

      //项目总投入 (人/天) 
      const allData1ParamsString = JSON.stringify(BUParams.allData1Params)
      const allData1ParamsData = this.setValuesForParams(allData1ParamsString)
      func_report_statistics_charts(JSON.parse(allData1ParamsData)).then(res=>{
        this.allData1.activeContent.x = "name"
        this.allData1.activeContent.y = "sumtime"
        this.allData1.data = res.data
      })

      //各部门投入工作量 (人/天)
      const allData2ParamsString = JSON.stringify(BUParams.allData2Params)
      const allData2ParamsData = this.setValuesForParams(allData2ParamsString)
      func_report_statistics_charts(JSON.parse(allData2ParamsData)).then(res=>{
        this.allData2.activeContent.x = "name"
        this.allData2.activeContent.y = "sumtime"
        this.allData2.data = res.data
      })
    }
  }
}
</script>

<style lang="scss">
#RDCenter{
  width: 100%;
  height: 100%;
  overflow: auto;
  .charts{
    width: 100%;
    display: flex;

    .mr {
      margin-right: 24px;
    }

    .chart-item {
      border: 1px solid #F3F4F7;
      padding: 0 24px 24px;
      height: 500px;
      border-radius: 12px;
    }
  }
  .timeInterval{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>