<template>
  <div class="frame-distribute-content" ref="frameDistributeContent">
    <div class="check-type">
      <div class="radio-area">
        <el-radio-group v-model="radioData" class="ml-4">
          <el-radio v-for="item in redioArray" :key="item.key+item.value" :label="item.key" size="large">{{ $t(`kpi['${item.value}']`) }}</el-radio>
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
import { frameDistributeParams } from './requiredParams'

export default {
  components: {
    insightpage
  },
  watch:{
    radioData(n, o) {
      this.getChart()
    },
    chartRowWidth(val) {
      if (val) {
        this.allData.initWidth = val
      }
    }
  },
  props:{
    chartRowWidth:Number,
  },
  data() {
    return {
      // frameDistributeParams: null,
      redioArray: [
        {key: 'ALL', value: '全部'},
        {key: 'Car', value: '轿车'},
        {key: 'Truck', value: '卡车'},
        {key: 'Motorcycle', value: '摩托车'},
        {key: 'Cyclist', value: '自行车'},
        {key: 'Pedestrian', value: '行人'},              
      ],
      radioData: 'ALL',
      errorList: [{}, {}],
      allData: {
        data: [],
        activeContent: {
          policyName: 'distributeTable',
          index: 1,
          x: '',
          y: ''
        },
        initHeight: 700,
        initWidth: 1400,
        needTitle: false,
        initTitle: ""
      },
    }
  },
  async mounted() {
  },
  methods: {
    setRunid(paramObject, runid) {
      paramObject = frameDistributeParams
      for (let key in paramObject) {
        if (paramObject[key].customParams && paramObject[key].customParams.match && paramObject[key].customParams.match.length > 0) {
          paramObject[key].customParams.match[0]['runid'] = runid
        }
      }
    },
    getChart() {
      this.allData.activeContent.x = "dis_bins_y"
      this.allData.activeContent.y = "dis_range"
      this.allData.activeContent.z = "frames_count_ref"
      frameDistributeParams.allData.customParams.match[1]['cat'] = this.radioData
      func_charts_adapter(frameDistributeParams.allData).then(res=>{
        this.allData.data = res.data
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
    width: 100%;
    flex: 1;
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