<template>
  <div id="RDCenter">
    <div style="width: 100%;height: 800px">
      <pieChart chartId="dep-pie" :pieData="pieData" :legend="legend" :activeProject="activeProject" :projectKey="projectKey" :title="'各项目投入工作量 (人/天)'" v-if="showWorkType" />
    </div>
  </div>
</template>

<script>
import { func_report_statistics , func_report_compute } from '@/api/dailyReport'
import pieChart from '../chart/vpChart.vue';
import workloadbar from '../chart/workloadbar.vue';
export default {
  props:{
    search:Object
  },
  components:{
    pieChart , workloadbar
  },
  watch:{
    search: {
      handler: function (val) {
        this.getStatisicsInfo(true) 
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
      labelData:[]
    }
  },
  created(){
    this.getStatisicsInfo()
  },
  methods:{
    getStatisicsInfo(){
      delete this.search.projectkey
      func_report_compute(this.search).then(res =>{
        this.datas = res.data
        this.pieData = []
        this.legend = []
        this.Workinghours.pieData = []
        this.Workinghours.legend = []
        for(let key in this.datas.group_alltime){
          this.pieData.push(this.datas.group_alltime[key])
          this.legend.push({
            lable:key
          })
        }

        this.Workinghours.pieData = [this.datas.normaltime,this.datas.overtime]
        this.Workinghours.legend = [
          {
            lable:"正常工时"
          },{
            lable:"加班工时"
          },
        ]

        this.showWorkType = true
      })

      func_report_statistics(this.search).then(res=>{
        this.statisticsData = res.data;
        res.data.forEach(item => {
          if(item.hasOwnProperty(this.tabPosition)){
            this.activeData = item[this.tabPosition]
          }
        });
      })
    },
  }
}
</script>

<style lang="scss">
#RDCenter{
  width: 100%;
  height: 100%;
  overflow: auto;
  .timeInterval{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .legend{
    width: 100%;
    padding: 15px;
    display: flex;
    flex-wrap: wrap;
    font-size: 12px;
    .legend-item{
      width: 200px;
      margin-right: 20px;
      margin-bottom: 10px;
      .color-box{
        display: inline-block;
        width: 20px;
        height: 8px;
      }
    }
  }
}
</style>