<template>
  <div id="project">
    <div class="workload">
      <workloadPie :activeProject="activeProject" :type="'project'" :pieData="pieData" v-if="showWorkType"/>
      <workloadbar :activeProject="activeProject" :title="'工作量投入统计图（人维度）'" :type="'project'" :statisticsData="datas" v-if="showWorkType"/>
    </div>
    <el-card class="box-card">
      <workType :activeProject="activeProject" :title="'工时类型维度'" :type="'project'" :statisticsData="datas" :search="search" v-if="showWorkType"/>
    </el-card>
  </div>
</template>

<script>
import { func_report_statistics } from '@/api/dailyReport'
import workType from './charts/workType.vue'
import workloadbar from './charts/workloadbar.vue'
import workloadPie from './charts/workloadPie.vue'

export default {
  components:{
    workType , workloadbar , workloadPie
  },
  props:{
    search:Object,
    activeProject:String
  },
  data(){
    return{
      statisticsData:[],
      showWorkType:false,
      pieData:[0,0],
      projects:[],
      datas:[]
    }
  },
  watch:{
    search: {
      handler: function (val) {
        console.log('刷新')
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

        if(this.activeProject){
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
#project{
  width: 100%;
  height: 100%;
  overflow: auto;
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