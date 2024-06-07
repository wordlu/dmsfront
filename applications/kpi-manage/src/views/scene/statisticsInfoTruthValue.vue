<template>
  <div id="sceneLibInfo" ref="sceneLibInfo">
    <statisticsInfo v-if="isRender" :iconsall="iconsallData" :sceneInfo="sceneInfo"  @getChartRowWidth="getChartRowWidth" />
    <div class="page-content" v-if="isRender">
      <el-tabs v-model="tabActiveName" class="tabs" @tab-click="handleClick">
        <el-tab-pane name="overview">
          <template #label>
            <span class="custom-tabs-label">
              <img src="/icon/default/kpi/总览.svg" alt="" class="tab-icon">
              <span>{{ $t(`kpi['总览']`) }}</span>
            </span>
          </template>
          <overview @getChartWidth="getChartWidth" :runid="runid"></overview>
        </el-tab-pane>
        <el-tab-pane name="classify">
          <template #label>
            <span class="custom-tabs-label">
              <img src="/icon/default/kpi/分类统计.svg" alt="" class="tab-icon">
              <span>{{ $t(`kpi['分类指标']`) }}</span>
            </span>
          </template>
          <classifyVue :chartItemWidth="chartItemWidth" ref="classify"/>
        </el-tab-pane>
        <el-tab-pane name="errorIndicator">
          <template #label>
            <span class="custom-tabs-label">
              <img src="/icon/default/kpi/误差统计.svg" alt="" class="tab-icon">
              <span>{{ $t(`kpi['误差指标']`) }}</span>
            </span>
          </template>
          <errorIndicatorVue :chartItemWidth="chartItemWidth" ref="errorIndicator"/>
        </el-tab-pane>
        <el-tab-pane name="errorScenario">
          <template #label>
            <span class="custom-tabs-label">
              <img src="/icon/default/kpi/错误场景.svg" alt="" class="tab-icon">
              <span>{{ $t(`kpi['错误场景']`) }}</span>
            </span>
          </template>
          <errorScenarioVue :runid="runid" ref="errorScenario"/>
        </el-tab-pane>
        <el-tab-pane name="kpiScenario">
          <template #label>
            <span class="custom-tabs-label">
              <img src="/icon/default/kpi/帧数分布.svg" alt="" class="tab-icon">
              <span>{{ $t(`kpi['KPI可视化']`) }}</span>
            </span>
          </template>
          <visualizationVue :runid="runid" :sceneInfo="sceneInfo" ref="visualization"/>
          <!-- <errorScenarioVue :runid="runid" ref="errorScenario"/> -->
        </el-tab-pane>
        <!-- <el-tab-pane label="帧数分布图" name="frameDistribute">
          <template #label>
            <span class="custom-tabs-label">
              <img src="/icon/default/kpi/帧数分布.svg" alt="" class="tab-icon">
              <span>帧数分布图</span>
            </span>
          </template>
          <frameDistributeVue :chartRowWidth="chartRowWidth" ref="frameDistribute"/>
        </el-tab-pane> -->
      </el-tabs>
        <paramsContainer
          @createReport="createReport"  
          :systemParamsInfo="getSystemParamsInfo(sceneInfo)"
          v-if="tabActiveName === 'overview'"/>

        <paramsContainerOverallVue
          @createReport="createReport"  
          :overallParamsInfo="overallParamsInfo"
          v-if="tabActiveName === 'classify' || tabActiveName === 'errorIndicator'"/>

        <!-- 创建报告 -->
          <!-- <el-dialog v-model="createKpiVisible" 
            :before-close="handleClose" :title="$t(`kpi['创建KPI报告']`)"
            :width="800" :height="484">
            <createKpiVue :createKpi="createKpi" :sceneInfo="sceneInfo" @closeDialog="handleClose" />
          </el-dialog> -->
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
import statisticsInfo from "@/components/statistics/basicInfo.vue";
import paramsContainer from "@/components/statistics/paramsContainerTruthValue.vue";
import paramsContainerOverallVue from "@/components/statistics/paramsContainerOverallTruthValue.vue";
import classifyVue from "@/components/statistics/classify.vue";
import overview from "@/components/statistics/overview.vue";
import errorIndicatorVue from "@/components/statistics/errorIndicator.vue";
import errorScenarioVue from "@/components/statistics/errorScenario.vue";
import frameDistributeVue from "@/components/statistics/frameDistribute.vue";
import createKpiVue from "@/components/statistics/createKpi.vue";
import visualizationVue from '@/components/statistics/visualization.vue'

import { func_kpi_executions_truthvalue, func_kpi_detail_target_stat } from '@/api/scene'
import jsCookie from 'js-cookie'
import { ref, getCurrentInstance } from 'vue'


const classify = ref(null)
const errorIndicator = ref(null)
const errorScenario = ref(null)
const frameDistribute = ref(null)
const sceneLibInfo = ref(null)
const visualization = ref(null)

const { proxy } = getCurrentInstance()
const tabActiveName = ref("overview")
const sceneInfo = ref({})
const runid = ref('')
const isRender = ref(false)
const chartItemWidth = ref(0)
const chartRowWidth = ref(0)
const overallParamsInfo = ref([])
const createKpiVisible = ref(false)
const createKpi = ref({})

const reqip = ref('')


let iconsallData = []
const getIcons = () => {
  // project: jsCookie.get('projectId'), 
  proxy.$api['findAll']('tags',{category: '行为交互,环境,道路,车辆,trip'}).then(res=>{
    iconsallData = res.data
  })
}
const handleClose = () => {
  createKpiVisible.value = false
}

const createReport = () => {
  createKpiVisible.value = true
}

const getSceneInfo = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const reqip= urlParams.get('reqip');
  func_kpi_executions_truthvalue(reqip, {id:route.params.id}).then(res=>{
    let data = res.attributes
    data.id = res.id
    sceneInfo.value = data
    runid.value = data.runid
    isRender.value = true
  })
}

const getParams = (type) => {
  func_kpi_detail_target_stat({
    runid:runid.value,
    target_type: type
  }).then(res=>{
    overallParamsInfo.value = res.data
  })
}

const getSystemParamsInfo = (data) => {
  if (data.system_params_info) return data.system_params_info
  return []
}

const getChartWidth = (data) => {
  chartItemWidth.value = data
}

const getChartRowWidth = (data) => {
  chartRowWidth.value = data
}

const handleClick = (data) => {
  if (data.paneName === "classify") {
    classify.value.setRunid({}, runid.value) // 更改runid
    classify.value.getChart() // 请求图表数据
    getParams('classify') // 请求指标参数
  } else if (data.paneName === "errorIndicator") {
    errorIndicator.value.setRunid({}, runid.value)
    errorIndicator.value.getChart()
    getParams('mistake')
  } else if (data.paneName === "errorScenario") {
    errorScenario.value.getData()
  } else if (data.paneName === "frameDistribute") {
    frameDistribute.value.setRunid({}, runid.value)
    frameDistribute.value.getChart()
  }
}

getIcons()
getSceneInfo()

</script>

<style lang="scss">

.el-button--primary {
  background-color: #FF7900;
  border-color: #FF7900;
}

.el-checkbox__input.is-checked+.el-checkbox__label {
  color: #ff7900;
}

.el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: #ff7900;
  border-color: #ff7900;
}

#sceneLibInfo{
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding: 0 24px;
  display: flex;
  flex-direction: column;

  .page-content {
    margin-top: 24px;
    display: flex;
    // align-items: center;
    justify-content: space-between;

    .tabs {
      flex: 1;
    }

    .system-param {
      height: 100%;
      width: 23%;
    }

    .el-tabs__item {
      border-radius: 12px;
      border: 1px solid var(--01-netural-n-080, #E1E3EB);
      background: var(--01-netural-n-000, #FFF);
      // width: 156px;
      height: 64px;
      margin-right: 16px;
      padding: 16px;
      font-weight: 600;
      font-size: 20px;
      color: #5A5E72;

      .custom-tabs-label {
        display: flex;
        align-items: center;

        .tab-icon {
          width:32px;
          height:32px;
          margin-right: 12px;
        }
      }
    }
    
    .el-tabs__nav-wrap::after {
      display: none;
    }

    .el-tabs__active-bar.is-top {
      display: none;
    }
    .el-tabs__item.is-active {
      background: #FF7900;
      color: #fff;
      font-weight: bold;
    }
  }
}
</style>
