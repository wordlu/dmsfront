<template>
  <div id="department"
    v-loading="loading"
    element-loading-text="拼命加载中"
    element-loading-spinner="el-icon-loading">
    <div v-if="showWorkType" style="display: flex;">
      <pieChart chartId="dep-pie" :pieData="pieData" :legend="legend" :activeProject="activeProject" :projectKey="projectKey" :title="'各项目投入工作量 (人/天)'" v-if="showWorkType" />
      <pieChart chartId="date-pie" :pieData="Workinghours.pieData" :legend="Workinghours.legend" :projectKey="projectKey" :activeProject="activeProject" :title="'正常-加班工时对比 (人/天) 负荷率 ' + ((Workinghours.pieData[0])?((Workinghours.pieData[0]+Workinghours.pieData[1]) / Workinghours.pieData[0]).toFixed(2):(''))" v-if="showWorkType" />
      <el-card class="box-card" >
        <div class="table">
          <div style="color: red;font-size: 18px;">
            工时排名 (人/时)
          </div>
          <el-table
            :data="labelData"
            stripe
            :cell-style="rowStyle"
            height="300"
            style="width: 100%">
            <el-table-column
              prop="account"
              label="姓名"
              width="100">
            </el-table-column>
            <el-table-column
              prop="sumnortime"
              label="正常工时"
              width="100">
              <template #default="scope">
                <div>
                  {{ formatCurrency(scope.row.sumnortime) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="sumovertime"
              label="加班工时"
              width="100">
              <template #default="scope">
                <div>
                  {{ formatCurrency(scope.row.sumovertime) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              label="合计"
              width="100">
              <template slot-scope="scope">
                {{ formatCurrency(scope.row.sumnortime,scope.row.sumovertime) }}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-card>
    </div>
    <div>
      <workloadbar :updated="updated" :statisticsData="linedatas" :type="'project'" :activeProject="activeProject" :title="'项目投入明细 (总时长)'" v-if="showWorkType2"/>
    </div>
  </div>
</template>

<script>
import { func_report_statistics , func_report_compute } from '@/api/dailyReport'
import pieChart from '../chart/pieChart.vue';
import workloadbar from '../chart/workloadbar.vue';

export default {
  components:{
    pieChart , workloadbar
  },
  props:{
    search:Object,
    activeProject:String,
    tabPosition:String
  },
  data(){
    return{
      loading:true,
      statisticsData:[],
      showWorkType:false,
      showWorkType2:false,
      pieData:[],
      projects:[],
      datas:[],
      legendArr:[],
      legend:[],
      Workinghours:{
        pieData:[],
        legend:[],
      },
      labelData:[],
      updated:0
    }
  },
  watch:{
    search: {
      handler: function (val) {
        this.getStatisicsInfo(true)
      },
      deep: true
    },
    activeProject(newV){
      for(let i=0;i<this.statisticsData.length;i++){
        for(let key in this.statisticsData[i]){
          if(key == newV){
            this.linedatas = this.statisticsData[i][key]
          }
        }
      }

      let options = {
        department:newV,
        stat_type:this.search.stat_type,
        start_date:this.search.start_date,
        end_date:this.search.end_date
      }

      func_report_compute(options).then(res=>{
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
        let labels = []
        for(let key in this.datas.account_bar){
          labels.push({
            account:key,
            sumnortime:this.datas.account_bar[key][0],
            sumovertime:this.datas.account_bar[key][1]
          })
        }

        this.labelData = labels.sort(function(a, b){
          return (b.sumovertime+b.sumnortime) - (a.sumovertime+a.sumnortime)
          // return b.sumovertime - a.sumovertime
        });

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
      this.updated ++
      this.loading = false;
    }
  },
  created(){
    this.getStatisicsInfo()
  },
  methods:{
    // 格式化两位小数
    formatCurrency(...values) {
      const sum = values.reduce((acc, value) => acc + (+value || 0), 0);
      return sum.toFixed(2);
      // return amount.toFixed(2);
    },
    rowStyle({row, column, rowIndex, columnIndex}){
      if(rowIndex == 0){
        return 'background:#F56C6C'
      }else if(rowIndex == 1){
        return 'background:#E6A23C'
      }else if(rowIndex == 2){
        return 'background:#409EFF'
      }
    },
    setLegendArr(arr){
      this.legendArr = arr;
    },
    async getStatisicsInfo(update){
      await func_report_statistics(this.search).then(res=>{
        this.statisticsData = res.data
        this.projects = []

        for(let i=0;i<this.statisticsData.length;i++){
          for(let key in this.statisticsData[i]){
            this.projects.push(key)
          }
        }
        this.$emit('setProjects',this.projects)
        if(!this.activeProject){

        }else{
          for(let i=0;i<this.statisticsData.length;i++){
            for(let key in this.statisticsData[i]){
              if(key == this.activeProject){
                this.linedatas = this.statisticsData[i][key]
              }
            }
          }
        }
        this.showWorkType2 = true
      })
    }
  }
}
</script>

<style lang="scss">
#department{
  width: 100%;
  height: 100%;
  overflow: auto;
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
  .date-picker{
    width: 100%;
    padding: 10px 0;
    display: flex;
    justify-content: center;
  }
  .workload{
    width: 100%;
    display: flex;
    margin-bottom: 10px;
  }
}
</style>
