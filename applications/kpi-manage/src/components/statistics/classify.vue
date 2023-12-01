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
        <div class="chart-item " ref="chartItem">
          <insightpage :allData="allData.classifyAllData1" />
          <div class="slider">
            <el-form-item :label="$t(`kpi['指标']`)+':'">
              <el-select v-model="classifyAllData1Config.typeValue" :placeholder="$t(`kpi['指标']`)">
                <el-option
                  v-for="item in tpfpfnOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
          </div>
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData3" />
          <div class="slider">
            <el-form-item :label="$t(`kpi['指标']`)+':'">
              <el-select v-model="classifyAllData3Config.typeValue" :placeholder="$t(`kpi['指标']`)">
                <el-option
                  v-for="item in marcoOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
          </div>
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
      <!-- <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.classifyAllData5" />
        </div>
      </div> -->
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 1 && checkedTypes[0] === '按时间分段统计'">
      <div class="chart-area">
        <div class="chart-item" ref="chartItem">
          <insightpage :allData="allData.timeAllData1" />
          <div class="slider">
            <el-form-item :label="$t(`kpi['指标']`)+':'">
              <el-select v-model="timeAllData1Config.typeValue" :placeholder="$t(`kpi['指标']`)">
                <el-option
                  v-for="item in tpfpfnOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t(`kpi['步长']`)+':'">
              <el-select v-model="timeAllData1Config.stepsValue" :placeholder="$t(`kpi['步长']`)">
                <el-option
                  v-for="item in timeSteps"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
            </el-form-item>
            <el-slider
              v-model="timeAllData1Config.slider"
              @change="(val) => sliderChange(val, 'timeAllData1Config')"
              range
              :step="1"
              :min="0"
              :max="timeAllData1Config.total">
            </el-slider>
          </div>
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.timeAllData2" />
          <div class="slider">
            <el-form-item :label="$t(`kpi['指标']`)+':'">
              <el-select v-model="timeAllData2Config.typeValue" :placeholder="$t(`kpi['指标']`)">
                <el-option
                  v-for="item in marcoOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t(`kpi['步长']`)+':'">
              <el-select v-model="timeAllData2Config.stepsValue" :placeholder="$t(`kpi['步长']`)">
                <el-option
                  v-for="item in timeSteps"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
            </el-form-item>
            <el-slider
              v-model="timeAllData2Config.slider"
              @change="(val) => sliderChange(val, 'timeAllData2Config')"
              range
              :step="1"
              :min="0"
              :max="timeAllData2Config.total">
            </el-slider>
          </div>
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.timeAllData3" />
        </div>
        <!-- <div class="chart-item ">
          <insightpage :allData="allData.timeAllData4" />
        </div> -->
      </div>
    </div>
    <div class="chart-content" v-if="checkedTypes.length === 1 && checkedTypes[0] === '按距离分段统计'">
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData1" />
          <div class="slider">
            <el-form-item :label="$t(`kpi['指标']`)+':'">
              <el-select v-model="distanceAllData1Config.typeValue" :placeholder="$t(`kpi['指标']`)">
                <el-option
                  v-for="item in tpfpfnOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t(`kpi['步长']`)+':'">
              <el-select v-model="distanceAllData1Config.stepsValue" :placeholder="$t(`kpi['步长']`)">
                <el-option
                  v-for="item in distanceSteps"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
            </el-form-item>
            <!-- <el-slider
              v-model="distanceAllData1Config.slider"
              @change="(val) => sliderChange(val, 'distanceAllData1Config')"
              range
              :step="1"
              :min="0"
              :max="distanceAllData1Config.total">
            </el-slider> -->
          </div>
        </div>
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData2" />
          <div class="slider">
            <el-form-item :label="$t(`kpi['指标']`)+':'">
              <el-select v-model="distanceAllData2Config.typeValue" :placeholder="$t(`kpi['指标']`)">
                <el-option
                  v-for="item in marcoOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t(`kpi['步长']`)+':'">
              <el-select v-model="distanceAllData2Config.stepsValue" :placeholder="$t(`kpi['步长']`)">
                <el-option
                  v-for="item in distanceSteps"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
            </el-form-item>
            <!-- <el-slider
              v-model="distanceAllData2Config.slider"
              @change="(val) => sliderChange(val, 'distanceAllData2Config')"
              range
              :step="1"
              :min="0"
              :max="distanceAllData2Config.total">
            </el-slider> -->
          </div>
        </div>
      </div>
      <div class="chart-area">
        <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData3" />
        </div>
        <!-- <div class="chart-item ">
          <insightpage :allData="allData.distanceAllData4" />
        </div> -->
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
import { func_charts_adapter } from '@/api/scene'
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import { classifyParams } from './requiredParams'

export default {
  components: {
    insightpage
  },
  data() {
    return {
      checkAll: [],
      accordingToClassify: false,
      typeArray: ["按分类统计", "按时间分段统计", "按距离分段统计"],
      checkedTypes: ["按分类统计"],
      isIndeterminate: false,
      timeSteps: [1, 10, 30],
      distanceSteps: [7, 14],
      tpfpfnOptions: [{key:'tp', value: '正确识别'}, {key:'fp', value: '多识别'},{key:'fn', value: '漏识别'}],
      marcoOptions: [
        {key:'recall', value: '召回率'}, 
        {key:'precision', value: '准确率'}, 
        {key:'marco_p', value: '宏精度'}, 
        {key:'marco_r', value: '宏召回'}, 
        {key:'marco_f1', value: '宏平衡分数'},
      ],
      classifyAllData1Config: {
        typeValue: 'tp',
      },
      classifyAllData3Config: {
        typeValue: 'recall',
      },
      timeAllData1Config: {
        typeValue: 'tp',
        stepsValue: 30, //步长
        slider: [0, 30], //slide范围
        total: 0, // 数据总数
        start: 0, //滑块上一步起点
        end: 30, //滑块上一步终点
      },
      timeAllData2Config: {
        typeValue: 'recall',
        stepsValue: 10, //步长
        slider: [0, 10], //slide范围
        total: 0, // 数据总数
        start: 0, //滑块上一步起点
        end: 10, //滑块上一步终点
      },
      distanceAllData1Config: {
        typeValue: 'tp',
        stepsValue: 7, //步长
        slider: [0, 7], //slide范围
        total: 0, // 数据总数
        start: 0, //滑块上一步起点
        end: 7, //滑块上一步终点
      },
      distanceAllData2Config: {
        typeValue: 'recall',
        stepsValue: 7, //步长
        slider: [0, 7], //slide范围
        total: 0, // 数据总数
        start: 0, //滑块上一步起点
        end: 7, //滑块上一步终点
      },
      allData: {
        classifyAllData1: {
          data: [],
          activeContent: {
            policyName: 'multiBar',
            index: 1,
            x: '',
            y: ''
          },
          initHeight: 280,
          initWidth: 600,
          needTitle: true,
          initTitle: "按分类统计TP、FP、FN"
        },
        classifyAllData2: {
          data: [],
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
          data: [],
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
          data: [],
          activeContent: {
            policyName: 'gantt',
            index: 1,
            x: '',
            y: '',
            z: ''
          },
          initHeight: 280,
          initWidth: 600,
          initTitle: '',
          needTitle: true,
        },
        classifyAllData5: {
          data: [],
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
          data: [ ],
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
          data: [],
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
          data: [],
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
          data: [],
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
          data: [],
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
          data: [],
          activeContent: {
            policyName: 'multiBar',
            index: 1,
            x: '',
            y: ''
          },
          initHeight: 280,
          initWidth: 600,
          initTitle: '按距离分段统计recall、precision、marco-p、marco-r、marco-f1',
          needTitle: true,
        },
        distanceAllData3: {
          data: [],
          activeContent: {
            policyName: 'lines',
            index: 1,
            x: '',
            y: ''
          },
          initHeight: 280,
          initWidth: 600,
          initTitle: '按距离统计分类正确率',
          needTitle: true,
        },
        distanceAllData4: {
          data: [],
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
          data: [],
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
          data: [],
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
  watch: {
    chartItemWidth(val) {
      if (val) {
        for (let key in this.allData) {
          if (key === 'timeAllData3' || key === 'distanceAllData3') {
            this.allData[key]["initWidth"] = val*2
          } else {
            this.allData[key]["initWidth"] = val
          }
        }
      }
    },
    'timeAllData1Config.stepsValue': {
      handler(n, o) {
        this.stepsChange(n, 'timeAllData1Config')
      },
      deep: true
    },
    'timeAllData1Config.typeValue': {
      handler(n, o) {
        this.refreshGetChart('timeAllData1Config')
      },
      deep: true
    },
    'timeAllData2Config.stepsValue': {
      handler(n, o) {
        this.stepsChange(n, 'timeAllData2Config')
      },
      deep: true
    },
    'timeAllData2Config.typeValue': {
      handler(n, o) {
        this.refreshGetChart('timeAllData2Config')
      },
      deep: true
    },
    'distanceAllData1Config.stepsValue': {
      handler(n, o) {
        this.stepsChange(n, 'distanceAllData1Config')
      },
      deep: true
    },
    'distanceAllData1Config.typeValue': {
      handler(n, o) {
        this.refreshGetChart('distanceAllData1Config')
      },
      deep: true
    },
    'distanceAllData2Config.stepsValue': {
      handler(n, o) {
        this.stepsChange(n, 'distanceAllData2Config')
      },
      deep: true
    },
    'distanceAllData2Config.typeValue': {
      handler(n, o) {
        this.refreshGetChart('distanceAllData2Config')
      },
      deep: true
    },
    'classifyAllData1Config.typeValue': {
      handler(n, o) {
        this.refreshGetChart('classifyAllData1Config')
      },
      deep: true
    },
    'classifyAllData3Config.typeValue':{
      handler(n, o) {
        this.refreshGetChart('classifyAllData3Config')
      },
      deep: true
    }
  },
  mounted() {
  },
  methods: {
    sliderChange(val, type) {
      if (this[type]['slider'][0] !== this[type]['start']) {
        // 滑动左边
        this[type]['slider'][1] = this[type]['slider'][0] + this[type]['stepsValue'] - 1
      } else if (this[type]['slider'][1] !== this[type]['end']) {
        // 滑动右边
        this[type]['slider'][0] = this[type]['slider'][1] - this[type]['stepsValue'] + 1
      }
      this[type]['start'] =  this[type]['slider'][0]
      this[type]['end'] =  this[type]['slider'][1]
      this.refreshGetChart(type)
    },
    stepsChange(n, type) {
      this[type]['slider'][1] = this[type]['slider'][0] + this[type]['stepsValue'] - 1
      this[type]['start'] =  this[type]['slider'][0]
      this[type]['end'] =  this[type]['slider'][1]
      this.refreshGetChart(type)
    },
    refreshGetChart(type) {
      if (type === 'timeAllData1Config') {
        this.getTimeAllData1Data()
      } else if (type === 'timeAllData2Config') {
        this.getTimeAllData2Data()
      } else if (type === 'distanceAllData1Config') {
        this.getDistanceAllData1Data()
      } else if (type === 'distanceAllData2Config') {
        this.getDistanceAllData2Data()
      } else if (type === 'classifyAllData1Config') {
        this.getClassifyAllData1Data()
      } else if (type === 'classifyAllData3Config') {
        this.getClassifyAllData3Data()
      }
    }, 
    setRunid(paramObject, runid) {
      paramObject = classifyParams
      for (let key in paramObject) {
        if (paramObject[key].customParams && paramObject[key].customParams.match && paramObject[key].customParams.match.length > 0) {
          paramObject[key].customParams.match[0]['runid'] = runid
        }
      }
    },
    getClassifyAllData3Data() {
      const typeValue = this.classifyAllData3Config.typeValue
      classifyParams.classifyAllData3Params.yAxisLabels = [{
        "column": this.marcoOptions.filter(it => it.key === typeValue)[0]['value'],
        "agg": "sum",
        "key": typeValue
      }]
      func_charts_adapter(classifyParams.classifyAllData3Params).then(res=>{
        this.allData.classifyAllData3.data = res.data
      })
    },
    getClassifyAllData1Data() {
      const typeValue = this.classifyAllData1Config.typeValue
      classifyParams.classifyAllData1Params.yAxisLabels = [{
        "column": this.tpfpfnOptions.filter(it => it.key === typeValue)[0]['value'],
        "agg": "sum",
        "key": typeValue
      }]
      func_charts_adapter(classifyParams.classifyAllData1Params).then(res=>{
        this.allData.classifyAllData1.data = res.data
      })
    },
    getChart() {
      this.allData.classifyAllData1.activeContent.x = "class_type"
      this.allData.classifyAllData1.activeContent.y = "fp"
      func_charts_adapter(classifyParams.classifyAllData1Params).then(res=>{
        this.allData.classifyAllData1.data = res.data
      })

      this.allData.classifyAllData3.activeContent.x = "class_type"
      this.allData.classifyAllData3.activeContent.y = "recall"
      func_charts_adapter(classifyParams.classifyAllData3Params).then(res=>{
        this.allData.classifyAllData3.data = res.data
      })

      this.allData.classifyAllData2.activeContent.x = "class_type"
      this.allData.classifyAllData2.activeContent.y = "class_precision"
      func_charts_adapter(classifyParams.classifyAllData2Params).then(res=>{
        this.allData.classifyAllData2.data = res.data
      })

      this.allData.classifyAllData4.activeContent.x = "cat_ref"
      this.allData.classifyAllData4.activeContent.y = "cat_dut"
      this.allData.classifyAllData4.activeContent.z = "obj_num"
      func_charts_adapter(classifyParams.classifyAllData4Params).then(res=>{
        this.allData.classifyAllData4.data = res.data
      })
    },
    getTimeAllData1Data() {
      const typeValue = this.timeAllData1Config.typeValue
      classifyParams.timeAllData1Params.yAxisLabels = [{
        "column": this.tpfpfnOptions.filter(it => it.key === typeValue)[0]['value'],
        "agg": "sum",
        "key": typeValue
      }]
      classifyParams.timeAllData1Params.customParams.paging.limit = this.timeAllData1Config.stepsValue
      classifyParams.timeAllData1Params.customParams.paging.offset = this.timeAllData1Config.slider[0]
      func_charts_adapter(classifyParams.timeAllData1Params).then(res=>{
        this.allData.timeAllData1.data = res.data
      })
    },
    getTimeAllData2Data() {
      const typeValue = this.timeAllData2Config.typeValue
      classifyParams.timeAllData2Params.yAxisLabels = [{
        "column": this.marcoOptions.filter(it => it.key === typeValue)[0]['value'],
        "agg": "sum",
        "key": typeValue
      }]
      classifyParams.timeAllData2Params.customParams.paging.limit = this.timeAllData2Config.stepsValue
      classifyParams.timeAllData2Params.customParams.paging.offset = this.timeAllData2Config.slider[0]
      func_charts_adapter(classifyParams.timeAllData2Params).then(res=>{
        this.allData.timeAllData2.data = res.data
      })
    },
    getTimeChart() {
      this.allData.timeAllData1.activeContent.x = "frame_id"
      this.allData.timeAllData1.activeContent.y = "match_tp_sum"
      classifyParams.timeAllData1Params.customParams.paging.limit = this.timeAllData1Config.stepsValue
      func_charts_adapter(classifyParams.timeAllData1Params).then(res=>{
        this.allData.timeAllData1.data = res.data
      })
      //请求timeAllData1总数量
      func_charts_adapter(classifyParams.timeAllData1TotalParams).then(res=>{
        this.timeAllData1Config.total = res.data ? res.data.total : 0
        this['timeAllData1Config']['slider'][1] = this['timeAllData1Config']['stepsValue']
      })

      this.allData.timeAllData2.activeContent.x = "frame_id"
      this.allData.timeAllData2.activeContent.y = "class_precision"
      classifyParams.timeAllData2Params.customParams.paging.limit = this.timeAllData2Config.stepsValue
      func_charts_adapter(classifyParams.timeAllData2Params).then(res=>{
        this.allData.timeAllData2.data = res.data
      })
      //请求timeAllData2总数量
      func_charts_adapter(classifyParams.timeAllData2TotalParams).then(res=>{
        this.timeAllData2Config.total = res.data ? res.data.total : 0
        this['timeAllData2Config']['slider'][1] = this['timeAllData2Config']['stepsValue']
      })

      this.allData.timeAllData3.activeContent.x = "frame_id"
      this.allData.timeAllData3.activeContent.y = "class_precision"
      func_charts_adapter(classifyParams.timeAllData3Params).then(res=>{
        this.allData.timeAllData3.data = res.data
      })
    },
    // 按距离分段统计统计TP、FP、FN
    getDistanceAllData1Data() {
      const typeValue = this.distanceAllData1Config.typeValue
      classifyParams.distanceAllData1Params.yAxisLabels = [{
        "column": this.tpfpfnOptions.filter(it => it.key === typeValue)[0]['value'],
        "agg": "sum",
        "key": typeValue
      }]
      // classifyParams.distanceAllData1Params.customParams.project.limit = this.distanceAllData1Config.stepsValue
      // classifyParams.distanceAllData1Params.customParams.paging.offset = this.distanceAllData1Config.slider[0]
      classifyParams.distanceAllData1Params.customParams.project = {
          "dis_bins": {
              "$multiply": [{"$trunc": { "$divide": ["$dis_bins", this.distanceAllData1Config.stepsValue] }}, this.distanceAllData1Config.stepsValue]
          }
      }
      classifyParams.distanceAllData1Params.customParams.project[typeValue] = 1
      func_charts_adapter(classifyParams.distanceAllData1Params).then(res=>{
        this.allData.distanceAllData1.data = res.data
      })
    },
    // 按距离分段统计recall、precision、marco-p、marco-r、marco-f1
    getDistanceAllData2Data() {
      const typeValue = this.distanceAllData2Config.typeValue
      classifyParams.distanceAllData2Params.yAxisLabels = [{
        "column": this.marcoOptions.filter(it => it.key === typeValue)[0]['value'],
        "agg": "avg",
        "key": typeValue
      }]
      // classifyParams.distanceAllData2Params.customParams.paging.limit = this.distanceAllData2Config.stepsValue
      // classifyParams.distanceAllData2Params.customParams.paging.offset = this.distanceAllData2Config.slider[0]
      classifyParams.distanceAllData2Params.customParams.project = {
          "dis_bins": {
              "$multiply": [{"$trunc": { "$divide": ["$dis_bins", this.distanceAllData2Config.stepsValue] }}, this.distanceAllData2Config.stepsValue]
          }
      }
      classifyParams.distanceAllData2Params.customParams.project[typeValue] = 1
      func_charts_adapter(classifyParams.distanceAllData2Params).then(res=>{
        this.allData.distanceAllData2.data = res.data
      })
    },
    getDistanceChart() {
      this.allData.distanceAllData1.activeContent.x = "dis_bins"
      this.allData.distanceAllData1.activeContent.y = "tp"
      // classifyParams.distanceAllData1Params.customParams.paging.limit = this.distanceAllData1Config.stepsValue
      func_charts_adapter(classifyParams.distanceAllData1Params).then(res=>{
        this.allData.distanceAllData1.data = res.data
      })
      //请求distanceAllData1总数量
      func_charts_adapter(classifyParams.distanceAllData1TotalParams).then(res=>{
        this.distanceAllData1Config.total = res.data ? res.data.total : 0
        this['distanceAllData1Config']['slider'][1] = this['distanceAllData1Config']['stepsValue']
      })

      this.allData.distanceAllData2.activeContent.x = "dis_bins"
      this.allData.distanceAllData2.activeContent.y = "precision"
      // classifyParams.distanceAllData2Params.customParams.paging.limit = this.distanceAllData2Config.stepsValue
      func_charts_adapter(classifyParams.distanceAllData2Params).then(res=>{
        this.allData.distanceAllData2.data = res.data
      })
      //请求distanceAllData2总数量
      func_charts_adapter(classifyParams.distanceAllData2TotalParams).then(res=>{
        this.distanceAllData2Config.total = res.data ? res.data.total : 0
        this['distanceAllData2Config']['slider'][1] = this['distanceAllData2Config']['stepsValue']
      })

      this.allData.distanceAllData3.activeContent.x = "dis_bins"
      this.allData.distanceAllData3.activeContent.y = "class_precision"
      func_charts_adapter(classifyParams.distanceAllData3Params).then(res=>{
        this.allData.distanceAllData3.data = res.data
      })
    },

    handleCheckAllChange (val) {
      this.checkedTypes = val ? this.typeArray : []
      this.isIndeterminate = false
    },
    handlecheckedTypesChange(value) {
      this.checkedTypes = [value[value.length - 1]]
      // 原有逻辑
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
      position: absolute;
      background: #fff;
      z-index: 2;
      width: 100%;
      height: 50px;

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
      margin-top: 54px;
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

        .slider {
          display: flex;
          position: relative;
          top: 75px;

          .el-select {
            width: 120px;
            margin-right: 20px;
          }

          .el-slider {
            
            .el-slider__bar {
              background-color: #ff7900;
            }

            .el-slider__button {
              border: solid 2px #ff7900;
              
            }
           
          }
        }
      }
    }
 }
</style>