<template>
  <div id="sceneLibInfo">
    <!-- <topVue :sceneInfo="sceneInfo" v-if="isRender" :iconsall="iconsallData"/> -->
    <sceneContainerVue v-if="isRender" :sceneInfo="sceneInfo" :client_name="client_name" :reqip="reqip" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
import topVue from "@/components/scenelibInfo/top.vue";
import sceneContainerVue from "@/components/scenelibInfo/sceneInfoContainer.vue";
import { func_scenes } from '@/api/scene'
import jsCookie from 'js-cookie'
import { ref, getCurrentInstance, onMounted } from 'vue'

const { proxy } = getCurrentInstance()

const sceneInfo = ref()
const urlParams = new URLSearchParams(window.location.search);
const reqip = ref(urlParams.get('reqip'))
const client_name = ref(urlParams.get('client_name'))
const isRender = ref(false)
let iconsallData = []

const getIcons = () => {
  // project: jsCookie.get('projectId'),
  proxy.$api['findAll']('tags',{ category: '行为交互,环境,道路,车辆,trip,项目,批次,自定义场景'}, reqip.value).then(res=>{
    iconsallData = res.data
  })
}

function getSceneInfo(){
  func_scenes({id:route.params.id}).then(res=>{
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
  flex-direction: column;
}
</style>
