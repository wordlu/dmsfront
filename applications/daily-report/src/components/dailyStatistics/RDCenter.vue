<template>
  <div id="RDCenter">
    <div class="timeInterval">
      <el-radio-group size="mini" v-model="tabPosition" style="margin-bottom: 30px;">
        <el-radio-button label="week">周</el-radio-button>
        <el-radio-button label="month">月</el-radio-button>
        <el-radio-button label="year">年</el-radio-button>
      </el-radio-group>
      <el-tooltip class="item" effect="dark" content="x轴时间间隔,默认按周计算" placement="right">
        <i class="el-icon-question" style="margin-left:10px;margin-bottom:30px"></i>
      </el-tooltip>
    </div>
    <div class="legend">
      <div class="legend-item" v-for="(item,index) in project" :key="index">
        <span class="color-box" :style="{background:item.color}"></span> {{ item.projectkey }}
      </div>
      <div class="legend-item">
        <span class="color-box" :style="{background:'red'}"></span> 加班工时
      </div>
    </div>
    <departmentBarVue :activeData="activeData" :project="project" :tabPosition="tabPosition" />
  </div>
</template>

<script>
import { func_report_statistics } from '@/api/dailyReport'
import departmentBarVue from './charts/departmentBar.vue'
export default {
  props:{
    search:Object
  },
  components:{
    departmentBarVue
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
      project:[]
    }
  },
  created(){
    this.getStatisicsInfo()
  },
  methods:{
    getStatisicsInfo(){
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