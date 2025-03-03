<template>
  <div id="list">
    <el-card class="box-card" style="margin-bottom: 4px;" shadow="never">
      <div slot="header" class="clearfix-card">
        <div class="left-area">
          <span class="title">部门项目统计</span>
        </div>
        <searchFromButton @exportData="exportData"/>
      </div>
      <searchFrom @dateChange="dateChange" @projectChange="projectChange" />
    </el-card>
    <el-card class="box-card" style="height:72.5vh;display: flex;" shadow="never">
      <projectReports ref="workingHour" :date="dateValue" :project="projectValue" :depValue="depValue" :buValue="buValue"/>
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/Reports/searchFromWork.vue';
import searchFromButton from '@/components/Reports/searchFromButton.vue';
import projectReports from '@/components/Reports/projectReportspro.vue';

export default {
  components:{ searchFrom , searchFromButton, projectReports },
  data(){
    return {
      depValue: "",
      buValue: "",
      dateValue: '',
      projectValue: ''
    }
  },
  mounted(){
  },
  methods:{
    projectChange(n, bu, dep) {
      this.projectValue = n
      this.buValue = bu
      this.depValue = dep
    },
    dateChange(n) {
      this.dateValue = n
    },
    exportData() {
      this.$refs.workingHour.exportData()
    }
  }
}
</script>
<style>
 /* 隐藏文字的样式 */
    .hidden-text {
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    /* 鼠标移入时显示文字的样式 */
    .show-text:hover .hidden-text {
      opacity: 1;
    }
</style>
<style lang="scss">
#list {
  padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  background-color: #fff;

  .el-card {
    width: 100%;
    border: none;

    .el-card__header {
      padding: 8px 20px;
      border: none;

      .clearfix-card {
        display: flex;
        justify-content: space-between;
        // flex-direction: column;
        align-items: center;

        .left-area {
          display: flex;
          align-items: center;
        }

        .title {
          font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          // font-size: 16px;
          font-size: 28px;
          line-height: 40px;
          color: #2d2f39;
          margin-left: 12px;
        }

        .tips {

        }

        .icon-title {
          width: 28px;
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ff7900;
          color: aliceblue;
          border-radius: 5px;
          font-size: 16px;
        }
      }
    }

    .el-card__body {
      flex: 1;
      width: 100%;
      display: flex;
      flex-direction: column;
      padding: 8px 20px;

      #dailyList {
        flex: 1;
      }
    }
  }
}</style>
