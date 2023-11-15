<template>
  <div id="sceneLibInfo">
    <leftVue :sceneInfo="sceneInfo" v-if="isRender" :iconsall="iconsallData"/>
    <sceneContainerVue v-if="isRender" :sceneInfo="sceneInfo" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
import leftVue from "@/components/scenelibInfo/left.vue";
import sceneContainerVue from "@/components/scenelibInfo/sceneContainer.vue";
import { func_kpi_executions } from '@/api/scene'
import jsCookie from 'js-cookie'
import { ref, getCurrentInstance } from 'vue'

const { proxy } = getCurrentInstance()

const sceneInfo = ref()
const isRender = ref(false)
let iconsallData = []

const getIcons = () => {
  // project: jsCookie.get('projectId'),
  proxy.$api['findAll']('tags',{ category: '行为交互,环境,道路,车辆,trip'}).then(res=>{
    iconsallData = res.data
  })
}

function getSceneInfo(){
  func_kpi_executions({id:route.params.id}).then(res=>{
    let data = res.data.attributes
    data.id = res.data.id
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
}
</style>
