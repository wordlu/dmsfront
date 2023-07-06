<template>
  <div id="sceneLibInfo">
    <leftVue :sceneInfo="sceneInfo" v-if="isRender"/>
    <sceneContainerVue :sceneInfo="sceneInfo" v-if="isRender"/>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
import leftVue from "@/components/scenelibInfo/left.vue";
import sceneContainerVue from "@/components/scenelibInfo/sceneContainer.vue";
import { func_scenes } from '@/api/scene'
import { ref } from 'vue'

const sceneInfo = ref()
const isRender = ref(false)

getSceneInfo()

function getSceneInfo(){
  console.log('执行了一次')
  func_scenes({id:route.params.id}).then(res=>{
    let data = res.data.attributes
    data.id = res.data.id
    sceneInfo.value = data
    isRender.value = true
  })
}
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
