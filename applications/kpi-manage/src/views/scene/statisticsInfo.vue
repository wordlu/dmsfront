<template>
  <div id="sceneLibInfo">
    <statisticsInfo v-if="isRender" :iconsall="iconsallData" :sceneInfo="sceneInfo"/>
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
    isRender.value = true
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
}
</style>
