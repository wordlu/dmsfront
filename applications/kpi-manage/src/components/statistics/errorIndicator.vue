<template>
  <div class="classify-content">
    <div class="check-type">
      <!-- <el-checkbox
        v-model="checkAll"
        :indeterminate="isIndeterminate"
        @change="handleCheckAllChange"
        >全部</el-checkbox
      > -->
      <el-checkbox-group
        v-model="checkedTypes"
        @change="handlecheckedTypesChange"
      >
        <el-checkbox v-for="item in typeArray" :key="item" :label="item">
          {{item}}
        </el-checkbox>
      </el-checkbox-group>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 1 && checkedTypes[0] === '按分类统计'">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData3" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData2" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData4" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData5" />
        </div>
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 1 && checkedTypes[0] === '按时间分段统计'">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeAllData2" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeAllData3" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeAllData4" />
        </div>
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 1 && checkedTypes[0] === '按距离分段统计'">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData2" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData3" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData4" />
        </div>
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 2 && checkedTypes.includes('按分类统计') && checkedTypes.includes('按时间分段统计')">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData2" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData3" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData4" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData5" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData6" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData7" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData8" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData9" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeAllData10" />
        </div>
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 2 && checkedTypes.includes('按分类统计') && checkedTypes.includes('按距离分段统计')">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData2" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData3" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData4" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData5" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData6" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData7" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData8" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData9" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyDistanceAllData10" />
        </div>
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 2 && checkedTypes.includes('按时间分段统计') && checkedTypes.includes('按距离分段统计')">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData2" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData3" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData4" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData5" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData6" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData7" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData8" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeDistanceAllData9" />
        </div>
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 3">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData1" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData2" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData3" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData4" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData5" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData6" />
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData7" />
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyTimeDistanceAllData8" />
        </div>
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
      checkAll: [],
      accordingToClassify: false,
      typeArray: ["按分类统计", "按时间分段统计", "按距离分段统计"],
      checkedTypes: ["按分类统计"],
      isIndeterminate: false,
      allData: {
        classifyAllData1: {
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
        classifyAllData2: {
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
        classifyAllData3: {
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
        classifyAllData4: {
          data: [ ],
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
        classifyAllData5: {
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
          initTitle: '按分类统计物体ID转换次数',
          needTitle: true,
        },
        timeAllData1: {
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
          initTitle: "按时间分段统计TP、FP、FN"
        },        
        timeAllData2: {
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
          initTitle: '按时间分段统计recall、precision、marco-p、marco-r、marco-f1',
          needTitle: true,
        },
        timeAllData3: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          initTitle: '按时间分段统计分类正确率',
          needTitle: true,
        },
        timeAllData4: {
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
          initWidth: 600,
          initTitle: '按时间分段统计识别物体ID转换次数',
          needTitle: true,
        },
        distanceAllData1: {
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
          initTitle: "按距离分段统计统计TP、FP、FN"
        },
        distanceAllData2: {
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
            policyName: 'multiBar',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          initTitle: '按距离分段统计recall、precision、marco-p、marco-r、marco-f1',
          needTitle: true,
        },
        distanceAllData3: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          initTitle: '按距离统计分类正确率',
          needTitle: true,
        },
        distanceAllData4: {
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
          initWidth: 600,
          initTitle: '按距离统计识别物体ID转换次数',
          needTitle: true,
        },
        classifyTimeAllData1: {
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
          initTitle: "按分类按帧统计TP"
        },
        classifyTimeAllData2: {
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
          initTitle: "按分类按帧统计FP"
        },
        classifyTimeAllData3: {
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
          initTitle: "按分类按帧统计FN"
        },
        classifyTimeAllData4: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计recall"
        },
        classifyTimeAllData5: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计precision"
        },
        classifyTimeAllData6: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按时间分段统计分类正确率"
        },
        classifyTimeAllData7: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-p"
        },
        classifyTimeAllData8: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-r"
        },
        classifyTimeAllData9: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-f1"
        },
        classifyTimeAllData10: {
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
            policyName: 'stack',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按时间分段统计识别物体ID转换次数"
        },
        classifyDistanceAllData1: {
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
          initTitle: "按分类按帧统计TP"
        },
        classifyDistanceAllData2: {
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
          initTitle: "按分类按帧统计FP"
        },
        classifyDistanceAllData3: {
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
          initTitle: "按分类按帧统计FN"
        },
        classifyDistanceAllData4: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计recall"
        },
        classifyDistanceAllData5: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计precision"
        },
        classifyDistanceAllData6: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按时间分段统计分类正确率"
        },
        classifyDistanceAllData7: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-p"
        },
        classifyDistanceAllData8: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-r"
        },
        classifyDistanceAllData9: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-f1"
        },
        classifyDistanceAllData10: {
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
            policyName: 'stack',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按时间分段统计识别物体ID转换次数"
        },
        timeDistanceAllData1: {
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
          initTitle: "按分类按帧统计TP"
        },
        timeDistanceAllData2: {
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
          initTitle: "按分类按帧统计FP"
        },
        timeDistanceAllData3: {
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
          initTitle: "按分类按帧统计FN"
        },
        timeDistanceAllData4: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计recall"
        },
        timeDistanceAllData5: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计precision"
        },
        timeDistanceAllData6: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按时间分段统计分类正确率"
        },
        timeDistanceAllData7: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-p"
        },
        timeDistanceAllData8: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-r"
        },
        timeDistanceAllData9: {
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
            policyName: 'lines',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-f1"
        },
        classifyTimeDistanceAllData1: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计TP"
        },
        classifyTimeDistanceAllData2: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计FP"
        },
        classifyTimeDistanceAllData3: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计FN"
        },
        classifyTimeDistanceAllData4: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计recall"
        },
        classifyTimeDistanceAllData5: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计precision"
        },
        classifyTimeDistanceAllData6: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-p"
        },
        classifyTimeDistanceAllData7: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-r"
        },
        classifyTimeDistanceAllData8: {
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
            policyName: 'statisticPolicy',
            index: 1,
            x: 'scenes_name',
            y: 'count_num'
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类按帧统计marco-f1"
        },
      },
      
    }
  },
  props: {
    chartItemWidth: Number,
  },
  async mounted() {
    const allParams = await import('./requiredParams')
    this.classifyParams = allParams.classifyParams
  },
  watch: {
    chartItemWidth(val) {
      if (val) {
        for (let key in this.allData) {
          this.allData[key]["initWidth"] = val
        }
      }
    }
  },
  methods: {
    getChart() {
      this.allData.classifyAllData1.activeContent.x = "class_type"
      this.allData.classifyAllData1.activeContent.y = "fp"
      func_charts_adapter(this.classifyParams.classifyAllData1Params).then(res=>{
        this.allData.classifyAllData1.data = res.data
      })

      this.allData.classifyAllData3.activeContent.x = "class_type"
      this.allData.classifyAllData3.activeContent.y = "recall"
      func_charts_adapter(this.classifyParams.classifyAllData3Params).then(res=>{
        this.allData.classifyAllData3.data = res.data
      })

      this.allData.classifyAllData2.activeContent.x = "class_type"
      this.allData.classifyAllData2.activeContent.y = "class_precision"
      func_charts_adapter(this.classifyParams.classifyAllData2Params).then(res=>{
        this.allData.classifyAllData2.data = res.data
      })

      this.allData.classifyAllData4.activeContent.x = "cat_ref"
      this.allData.classifyAllData4.activeContent.y = "cat_dut"
      this.allData.classifyAllData4.activeContent.z = "obj_num"
      func_charts_adapter(this.classifyParams.classifyAllData4Params).then(res=>{
        this.allData.classifyAllData4.data = res.data
      })

      // this.allData.classifyAllData5.activeContent.x = "class_ref"
      // this.allData.classifyAllData5.activeContent.y = "ref_id"
      // this.allData.classifyAllData5.activeContent.z = "obj_num"
      // func_charts_adapter(this.classifyParams.classifyAllData5Params).then(res=>{
      //   debugger
      //   this.allData.classifyAllData5.data = res.data
      // })
    },

    getTimeChart() {
      this.allData.timeAllData1.activeContent.x = "obj_frame_index"
      this.allData.timeAllData1.activeContent.y = "match_tp_sum"
      func_charts_adapter(this.classifyParams.timeAllData1Params).then(res=>{
        this.allData.timeAllData1.data = res.data
      })

      this.allData.timeAllData2.activeContent.x = "frame_id"
      this.allData.timeAllData2.activeContent.y = "class_precision"
      func_charts_adapter(this.classifyParams.timeAllData2Params).then(res=>{
        this.allData.timeAllData2.data = res.data
      })

      this.allData.timeAllData3.activeContent.x = "frame_id"
      this.allData.timeAllData3.activeContent.y = "class_precision"
      func_charts_adapter(this.classifyParams.timeAllData3Params).then(res=>{
        this.allData.timeAllData3.data = res.data
      })
    },

    getDistanceChart() {
      this.allData.distanceAllData1.activeContent.x = "dis_bins"
      this.allData.distanceAllData1.activeContent.y = "tp"
      func_charts_adapter(this.classifyParams.distanceAllData1Params).then(res=>{
        this.allData.distanceAllData1.data = res.data
      })

      this.allData.distanceAllData2.activeContent.x = "dis_bins"
      this.allData.distanceAllData2.activeContent.y = "precision"
      func_charts_adapter(this.classifyParams.distanceAllData2Params).then(res=>{
        this.allData.distanceAllData2.data = res.data
      })

      this.allData.distanceAllData3.activeContent.x = "dis_bins"
      this.allData.distanceAllData3.activeContent.y = "precision"
      func_charts_adapter(this.classifyParams.distanceAllData3Params).then(res=>{
        this.allData.distanceAllData3.data = res.data
      })
    },
    handleCheckAllChange (val) {
      this.checkedTypes = val ? this.typeArray : []
      this.isIndeterminate = false
    },
    handlecheckedTypesChange(value) {
      this.checkedTypes = [value[value.length - 1]]

      const checkedCount = value.length
      this.checkAll = checkedCount === this.typeArray.length
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.typeArray.length

      const val = this.checkedTypes[0]
      if (val === '按时间分段统计') {
        this.getTimeChart()
      } else if (val === '按距离分段统计') {
        this.getDistanceChart()
      } else if (val === '按分类统计') {
        this.getChart()
      }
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