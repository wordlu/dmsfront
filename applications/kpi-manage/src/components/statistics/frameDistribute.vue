<template>
  <div class="frame-distribute-content">
    <div class="check-type">
      <div class="radio-area">
        <el-radio-group v-model="radioData" class="ml-4">
          <el-radio label="1" size="large">全部</el-radio>
          <el-radio label="2" size="large">物体碰撞</el-radio>
        </el-radio-group>
      </div>
      <div class="videos">
        <insightpage :allData="allData" />
      </div>
    </div>
  </div>
</template>
<script>
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'

export default {
  components: {
    insightpage
  },
  watch:{
  },
  data() {
    return {
      radioData: '',
      errorList: [{}, {}],
      allData: {
        data: [
            {
                "scenes_name": "周围物体密度-大于20",
                "count_num": 36
            },
            {
                "scenes_name": "主车匀速行驶",
                "count_num": 3
            }
        ],
        activeContent: {
          policyName: 'distributeTable',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 340,
        initWidth: 1200,
        needTitle: false,
        initTitle: ""
      },
    }
  }
}
</script>
<style lang="scss">
  .frame-distribute-content {
    display: flex;
    overflow: auto;
    height: calc(100vh - 430px);

    .check-type {
      display: flex;
      flex-direction: column;
      margin-right: 24px;
      flex: 1;
      height: 100%;

      .radio-area {
        margin-bottom: 16px;
      }
      
      .videos {
        height: 100%;
        border-radius: 12px;
      }
      // .el-radio.el-radio--large .el-radio__inner {
      //   background-color: #FF7900 !important;
      //   border-color:#FF7900 !important;
      // }

      .el-radio.is-checked {
        border: 1px solid #FF7900;
        .el-radio__label {
          color: #FF7900;
          font-size: 16px;
        }

        .el-radio__inner {
          background-color: #FF7900;
          border-color:#FF7900;
        }
      }

      .el-radio {
        margin-right: 20px;
        padding: 10px;
        border-radius: 99px;
        border: 1px solid #E1E3EB;
        height: 32px;

        .el-radio__label {
          color: #2D2F39;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
        }
        
      }
    }
  }
</style>