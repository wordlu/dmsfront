<template>
  <div id="statisticsD3">
    <el-card class="box-card" style="margin-bottom:5px" shadow="never">
      <div slot="header" class="date-picker clearfix-card">
        <div class="statistics-title left-area">
          <span class="title">项目维度报表</span>
        </div>
      </div>
    </el-card>
    
    <div class="form-area" id="liangdao-dailyreport">
      <hot-table :settings="hotSettings"></hot-table>
    </div>

  </div>
</template>

<script>
import { HotTable } from '@handsontable/vue';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.css';
// import downDataVue from '@/components/daily/downData.vue'

// import projectVue from '@/components/dailyStatisticsD3/project'
// import department from '@/components/dailyStatisticsD3/department';
// import RDCenterVue from '@/components/dailyStatisticsD3/RDCenter'
// import { func_users_bu, func_user_projects } from '@/api/dailyReport'

import Cookies from 'js-cookie'


export default {
  components:{
    HotTable
    // projectVue,
    // department,
    // RDCenterVue,
    // downDataVue,
  },
  data(){
    return{
      tabPosition:"最近一月",
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      hotSettings: {
        data: [
          ['', 'Ford', 'Volvo', 'Toyota', 'Honda'],
          ['2016', 10, 11, 12, 13],
          ['2017', 20, 11, 14, 13],
          ['2018', 30, 15, 12, 13]
        ],
        colHeaders: true,
        height: 'auto',
        autoWrapRow: true,
        autoWrapCol: true,
        licenseKey: 'non-commercial-and-evaluation'
      }
    }
  },
  mounted() {
    registerAllModules()
  },
  methods:{
    
  }
}
</script>

<style lang="scss">
.el-dropdown-menu__item:not(.is-disabled):hover, .el-dropdown-menu__item:focus {
  background-color: #FFF1E5;
  color: #FF7900;
}
#statisticsD3{
  padding: 10px;
  width: 100%;
  height: calc(100vh - 85px);
  font-size: 14px;
  background-color: #fff;
  display: flex;
  flex-direction: column;

  #liangdao-dailyreport {
    flex-grow: 1
  }

  .el-card__body {
    padding: 6px;
  }

  .el-tabs--border-card {
    border: none;
    box-shadow: none;
  }

  .el-tabs--border-card>.el-tabs__header {
    background-color: #fff;
    border-bottom: 1px solid #F3F4F7;
  }

  .el-tabs--border-card>.el-tabs__header .el-tabs__item.is-active {
    color: #2D2F39;
    background-color: #fff;
    border-right-color: #FFF;
    border-left-color: #FFF;
    border-bottom: 1PX solid #FF7900;
    font-weight: bold;
  }

  .el-tabs--border-card>.el-tabs__header .el-tabs__item:hover {
    font-weight: bold;
    color: #2D2F39;
  }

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
  }

  .date-picker{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .shu{
      height: 15px;
      width: 2px;
      background: #808083;
      margin: 0 20px 0 25px;
      border-radius: 1px;
    }
    // justify-content: space-between;
    .el-radio-group{
      margin-left: 10px;
      margin-bottom: 0px!important;
    }
  }
  .el-tabs{
    width: 100%;
    height: calc(100% - 70px);
    display: flex;
    flex-direction: column;
    .el-tabs__content{
      height: 100%;
      overflow: auto;
      .el-tab-pane{
        width: 100%;
        height: 100%;
      }
    }
  }

  .statistics-title{
    display: flex;
    align-items: center;
    // .title{
    //   font-family: Poppins;
    //   font-style: normal;
    //   font-weight: 600;
    //   font-size: 16px;
    //   line-height: 40px;
    //   color: #2d2f39;
    //   margin-left: 12px;
    // }
    .icon-title{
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

  .form-area {

  }
}
</style>
