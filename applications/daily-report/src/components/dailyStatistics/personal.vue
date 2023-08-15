<template>
  <div id="personal">
    <div class="workload">
      <workloadPie :type="'personal'" :pieData="pieData" v-if="showWorkType"/>
      <workloadbar :type="'personal'" :statisticsData="statisticsData" v-if="showWorkType"/>
    </div>
    
    <el-card class="box-card">
      <workType :type="'personal'" :statisticsData="statisticsData" :search="search" v-if="showWorkType"/>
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
    search:Object
  },
  data(){
    return{
      statisticsData:[],
      showWorkType:false,
      pieData:[0,0]
    }
  },
  watch:{
    search: {
      handler: function (val) {
        this.getStatisicsInfo(true) 
      },
      deep: true
    }
  },
  mounted(){
    this.getStatisicsInfo()
  },
  methods:{
    getStatisicsInfo(update){
      func_report_statistics(this.search).then(res=>{
        this.statisticsData = res.data

        this.pieData = [0,0]

        for(let i=0;i<this.statisticsData.length;i++){
          this.pieData[0] += this.statisticsData[i].sumnortime
          this.pieData[1] += this.statisticsData[i].sumovertime
        }

        this.pieData[0] = parseFloat(parseFloat(this.pieData[0]).toFixed(2))
        this.pieData[1] = parseFloat(parseFloat(this.pieData[1]).toFixed(2))

        this.showWorkType = true
      })
    },
  }
}
</script>

<style lang="scss">
#personal{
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