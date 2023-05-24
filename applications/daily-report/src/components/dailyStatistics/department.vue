<template>
  <div id="department">
    <div class="workload">
      <workloadbar :activeProject="activeProject" :type="'personal'" :statisticsData="datas" v-if="showWorkType"/>
    </div>
    <el-card class="box-card">
      <div class="legend">
        <div class="legend-item" v-for="(item,index) in legendArr" :key="index">
          <span class="color-box" :style="{background:item.color}"></span> {{ item.projectkey }}
        </div>
      </div>
      <manpowerBar :tabPosition="tabPosition" @setLegendArr="setLegendArr" :activeProject="activeProject" :type="'project'" :statisticsData="datas" :search="search" v-if="showWorkType"/>
    </el-card>
  </div>
</template>

<script>
import { func_report_statistics } from '@/api/dailyReport'
import workType from './charts/workType.vue'
import workloadbar from './charts/workloadbar.vue'
import workloadPie from './charts/workloadPie.vue'
import manpowerBar from './charts/manpowerBar.vue'

export default {
  components:{
    workType , workloadbar , workloadPie , manpowerBar
  },
  props:{
    search:Object,
    activeProject:String,
    tabPosition:String
  },
  data(){
    return{
      statisticsData:[],
      showWorkType:false,
      pieData:[0,0],
      projects:[],
      datas:[],
      legendArr:[]
    }
  },
  watch:{
    search: {
      handler: function (val) {
        console.log('这里执行了几次')
        this.getStatisicsInfo(true) 
      },
      deep: true
    },
    activeProject(newV){
      for(let i=0;i<this.statisticsData.length;i++){
        for(let key in this.statisticsData[i]){
          if(key == newV){
            this.datas = this.statisticsData[i][key]
            this.pieData = [0,0]
            for(let k=0;k<this.datas.length;k++){
              this.pieData[0] += this.datas[k].sumnortime
              this.pieData[1] += this.datas[k].sumovertime
            }
            this.pieData[0] = parseFloat(parseFloat(this.pieData[0]).toFixed(2))
            this.pieData[1] = parseFloat(parseFloat(this.pieData[1]).toFixed(2))
          }
        }
      }
    }
  },
  created(){
    this.getStatisicsInfo()
  },
  methods:{
    setLegendArr(arr){
      this.legendArr = arr;
    },
    getStatisicsInfo(update){
      func_report_statistics(this.search).then(res=>{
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
                this.datas = this.statisticsData[i][key]
                this.pieData = [0,0]
                for(let k=0;k<this.datas.length;k++){
                  this.pieData[0] += this.datas[k].sumnortime
                  this.pieData[1] += this.datas[k].sumovertime
                }
                this.pieData[0] = parseFloat(parseFloat(this.pieData[0]).toFixed(2))
                this.pieData[1] = parseFloat(parseFloat(this.pieData[1]).toFixed(2))
              }
            }
          }
        }
        this.showWorkType = true
      })
    },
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