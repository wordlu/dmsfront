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
import { func_charts_adapter } from '@/api/scene'

export default {
  components: {
    insightpage
  },
  watch:{
  },
  data() {
    return {
      frameDistributeParams: null,
      radioData: '',
      errorList: [{}, {}],
      allData: {
        data: [],
        activeContent: {
          policyName: 'distributeTable',
          index: 1,
          x: '',
          y: ''
        },
        initHeight: 340,
        initWidth: 1100,
        needTitle: false,
        initTitle: ""
      },
    }
  },
  async mounted() {
    const allParams = await import('./requiredParams')
    this.frameDistributeParams = allParams.frameDistributeParams
  },
  methods: {
    getChart() {
      this.allData.activeContent.x = "dis_range"
      this.allData.activeContent.y = "frames_count_ref"
      func_charts_adapter(this.frameDistributeParams).then(res=>{
        this.allData.classifyAllData1.data = res.data
      })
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