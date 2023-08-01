<template>
  <div id="sceneLibInfo">
    <statisticsInfo v-if="isRender" :iconsall="iconsallData" :sceneInfo="sceneInfo"/>
    <div class="page-content">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane label="总览" name="first">总览</el-tab-pane>
        <el-tab-pane label="分类指标" name="second">分类指标</el-tab-pane>
        <el-tab-pane label="误差指标" name="third">误差指标</el-tab-pane>
        <el-tab-pane label="错误场景" name="fourth">错误场景</el-tab-pane>
        <el-tab-pane label="帧数分布图" name="fifth">帧数分布图</el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
import statisticsInfo from "@/components/statistics/basicInfo.vue";
import { func_scenes } from '@/api/scene'
import jsCookie from 'js-cookie'
import { ref, getCurrentInstance } from 'vue'

const { proxy } = getCurrentInstance()

const sceneInfo = ref({})
const isRender = ref(false)
let iconsallData = []

const getIcons = () => {
  proxy.$api['findAll']('tags',{project: jsCookie.get('projectId'), category: '行为交互,环境,道路,车辆,trip'}).then(res=>{
    iconsallData = res.data
  })
}

function getSceneInfo(){
  func_scenes({id:route.params.id}).then(res=>{
    let data = res.attributes
    data.id = res.id
    sceneInfo.value = data
    isRender.value = true
  })
}

getIcons()
getSceneInfo()

</script>

<style lang="scss">
#sceneLibInfo{
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  display: flex;
  flex-direction: column;

  .page-content {
    margin-top: 24px;

    .el-tabs__item {
      border-radius: 12px;
      border: 1px solid var(--01-netural-n-080, #E1E3EB);
      background: var(--01-netural-n-000, #FFF);
      width: 156px;
      height: 64px;
      margin-right: 16px;
    }
    
    .el-tabs__nav-wrap::after {
      display: none;
    }
  }
}
</style>
