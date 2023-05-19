<template>
  <div id="project">
    <div class="workload">
      <workloadPie :pieData="pieData" v-if="showWorkType"/>
      <workloadbar :statisticsData="statisticsData" v-if="showWorkType"/>
    </div>
    <el-card class="box-card">
      <workType :statisticsData="datas" :search="search" v-if="showWorkType"/>
    </el-card>
  </div>
</template>

<script>
import { func_report_statistics } from '@/api/dailyReport'
import workType from './personal/workType.vue'
import workloadbar from './personal/workloadbar.vue'
import workloadPie from './personal/workloadPie.vue'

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
        this.getStatisicsInfo(true) 
      },
      deep: true
    },
    activeProject(newV){
      for(let i=0;i<this.statisticsData.length;i++){
        for(let key in this.statisticsData[i]){
          if(key == newV){
            this.datas = this.statisticsData[i][key]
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

        console.log(this.statisticsData,'this.statisticsData')
        for(let i=0;i<this.statisticsData.length;i++){
          // this.pieData[0] += this.statisticsData[i].sumnortime
          // this.pieData[1] += this.statisticsData[i].sumovertime
          for(let key in this.statisticsData[i]){
            this.projects.push(key)
          }
        }

        this.$emit('setProjects',this.projects)
        this.pieData[0] = parseFloat(parseFloat(this.pieData[0]).toFixed(2))

        this.pieData[1] = parseFloat(parseFloat(this.pieData[1]).toFixed(2))
        console.log(this.pieData,'pieData')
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