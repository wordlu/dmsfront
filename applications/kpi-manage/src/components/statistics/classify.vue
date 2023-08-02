<template>
  <div class="classify-content">
    <div class="check-type">
      <el-checkbox
        v-model="checkAll"
        :indeterminate="isIndeterminate"
        @change="handleCheckAllChange"
        >全部</el-checkbox
      >
      <el-checkbox-group
        v-model="checkedCities"
        @change="handleCheckedCitiesChange"
      >
        <el-checkbox v-for="item in typeArray" :key="item" :label="item">
          {{item}}
        </el-checkbox>
      </el-checkbox-group>
    </div>
    <div class="chart-content">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData3" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData2" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData4" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData5" />
        </div>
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
  data() {
    return {
      checkAll: [],
      typeArray: ["按分类统计", "按时间分段统计", "按距离分段统计"],
      checkedCities: [],
      isIndeterminate: false,
      allData1: {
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
          policyName: 'multiBar',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        needTitle: true,
        initTitle: "按分类统计TP、FP、FN"
      },
      allData2: {
        data: [
            {
                "scenes_name": "周围物体密度0-5",
                "count_num": 74
            },
            {
                "scenes_name": "物体横穿",
                "count_num": 41
            },
            {
                "scenes_name": "主车转弯",
                "count_num": 37
            },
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
          policyName: 'bar',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        initTitle: '分类正确率',
        needTitle: true,
      },
      allData3: {
        data: [
            {
                "scenes_name": "前方无车",
                "count_num": 133
            },
            {
                "scenes_name": "主车停车",
                "count_num": 126
            },
            {
                "scenes_name": "周围物体密度0-5",
                "count_num": 74
            },
            {
                "scenes_name": "物体横穿",
                "count_num": 41
            },
            {
                "scenes_name": "主车转弯",
                "count_num": 37
            },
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
          policyName: 'multiBar',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        initTitle: '按分类统计召回率、准确率、marco-p、marco-r、marco-f1',
        needTitle: true,
      },
      allData4: {
        data: [
            {
                "scenes_name": "物体车切出",
                "count_num": 648
            },
            {
                "scenes_name": "主车减速",
                "count_num": 615
            },
            {
                "scenes_name": "主车加速",
                "count_num": 598
            },
            {
                "scenes_name": "物体车切入",
                "count_num": 542
            },
            {
                "scenes_name": "主车跟随前车",
                "count_num": 401
            },
            {
                "scenes_name": "周围物体密度11-15",
                "count_num": 248
            },
        ],
        activeContent: {
          policyName: 'gantt',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        initTitle: '',
        needTitle: true,
      },
      allData5: {
        data: [
            {
                "scenes_name": "物体车切出",
                "count_num": 648
            },
            {
                "scenes_name": "主车减速",
                "count_num": 615
            },
            {
                "scenes_name": "主车加速",
                "count_num": 598
            },
            {
                "scenes_name": "物体车切入",
                "count_num": 542
            },
            {
                "scenes_name": "主车跟随前车",
                "count_num": 401
            },
            {
                "scenes_name": "周围物体密度11-15",
                "count_num": 248
            },
        ],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 1200,
        initTitle: '',
        needTitle: false,
      },
    }
  },
  methods: {
    handleCheckAllChange (val) {
      this.checkedCities = val ? this.typeArray : []
      this.isIndeterminate = false
    },
    handleCheckedCitiesChange(value) {
      const checkedCount = value.length
      this.checkAll = checkedCount === this.typeArray.length
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.typeArray.length
    }
  },
}
</script>
<style lang="scss">
 .classify-content {
    display: flex;
    flex-direction: column;
    overflow: auto;
    margin-right: 24px;
    height: calc(100vh - 430px);

    .check-type {
      display: flex;

      .el-checkbox__input.is-indeterminate .el-checkbox__inner {
        background-color: #FF7900 !important;
        border-color:#FF7900 !important;
      }

      .el-checkbox.is-checked {
        border: 1px solid #FF7900;
        .el-checkbox__label {
          color: #FF7900;
          font-size: 16px;
        }

        .el-checkbox__inner {
          background-color: #FF7900;
          border-color:#FF7900;
        }
      }

      .el-checkbox {
        margin-right: 20px;
        padding: 10px;
        border-radius: 99px;
        border: 1px solid #E1E3EB;

        .el-checkbox__label {
          color: #2D2F39;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
        }
        
      }
    }

    .chart-content {
      display: flex;
      flex-direction: column;
      margin-top: 24px;
    }

    .chart-area {
      display: flex;
      // flex: 1;
      .chart-item {
        height: 400px;
        margin-bottom: 12px;
        border-radius: 12px;
        border: 1px solid var(--01-netural-n-040, #F3F4F7);
        padding: 0 24px 24px;
        flex: 1;
        margin-right: 24px;
      }
    }
 }
</style>