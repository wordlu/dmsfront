<template>
  <div id="description">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>采集任务</span>
      </div>
      <div class="description-container">
        <el-card class="box-card description-box">
          <!-- icon-class -->
          <!-- unfinished 未完成 -->
          <!-- tobereviewed 待审核 -->
          <!-- complete 完成 -->
          <svg-icon class-name="size-icon" icon-class="unfinished"  style="font-size:22px"/>
          <b>状态：未完成</b>
        </el-card>

        <!-- assignor 分配人 -->
        <el-card class="box-card description-box">
          <svg-icon class-name="size-icon" icon-class="assignor"  style="font-size:22px"/>
          <b>分配人：xxx</b>
        </el-card>

        <!-- time 时间 -->
        <el-card class="box-card description-box">
          <svg-icon class-name="size-icon" icon-class="time"  style="font-size:22px"/>
          <b>起始时间：2020-6-1 至 2020-6-30</b>
        </el-card>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>图表展示</span>
      </div>
      <div class="chart-container">
        <div class="chart-box">
          chart
        </div>
        <div class="chart-box">
          chart
        </div>
        <div class="chart-box">
          chart
        </div>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>任务详情描述</span>
      </div>
      <div class="text-container">
        <div class="text-box">
          任务详情描述
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {

    }
  },
  mounted(){
    this.getRoute()
  },
  methods: {
    getRoute(){
      // console.log(this.$route)
    }
  }
}
</script>

<style lang="scss" scoped>
#description{
  padding: 5px 10px;
  .description-container{
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
  }
  .description-box{
    width: 33%;
    .el-card__body{
      display: flex!important;
      align-items: center!important;
      b{
        margin-left: 20px;
      }
    }
  }
  .chart-container{
    height: 24vh;
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    .chart-box{
      width: 33%;
      height: 100%;
      background: #ccc;
      text-align: center;
      line-height: 24vh;
    }
  }
  .text-container{
    height: 24vh;
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    .text-box{
      width: 100%;
      height: 100%;
      overflow: auto;
      background: #ccc;
      text-align: center;
      line-height: 24vh;
    }
  }
}

@media (max-width:1224px) {
  .description-box{
    width: 100%!important;
    margin-bottom: 10px;
  }
  .chart-container{
    height: auto!important;
  }
  .chart-box{
    width: 100%!important;
    margin-bottom: 10px;
  }
}
</style>
