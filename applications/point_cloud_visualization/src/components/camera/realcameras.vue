<script setup lang="ts">
import { ref, watch, defineProps } from 'vue';
import { dataSetStore } from '../../pinia/dataSet';
const dataSet = dataSetStore();
const activeCamInfo = ref(dataSet.activeCamInfo);
const showPic = ref(true);
const loading = ref(false);
const imgOnError = (e) => {
  showPic.value = false
}
const props = defineProps({
  timeoutLoading: Boolean
});

const cutActiveCam = (value)=>{
  dataSet.activeCam.cam = value
  dataSet.activeCam.value = dataSet.activeCamInfo[value]
}

watch(()=>props.timeoutLoading,(newVal)=>{
  if (newVal) {
    loading.value = false
  }
})

watch(()=>dataSet.currentCamera,(newVal)=>{
  if (newVal) {
    loading.value = true
    showPic.value = true
  }
},{deep:true})

watch(()=>dataSet.activeCamInfo,(newVal)=>{
  activeCamInfo.value = dataSet.activeCamInfo
  loading.value = false
  showPic.value = true
  for (const camKey in newVal) {
    const buffer = newVal[camKey];
    const myBlob = new Blob([buffer], { type: 'image' })

    // 2. arrayBuffer 转 image
    const canvas = document.getElementById(`canvas-${camKey}`);
    if (!canvas) continue;
    const ctx = canvas?.getContext("2d")
    let objectURL = '';
    const img = new Image()
    objectURL && URL.revokeObjectURL(objectURL);
    objectURL = URL.createObjectURL(myBlob); 
    img.src = objectURL
    img.onload = () => {
      //设置高度自动
      const fixedWidth = 300; // 固定宽度
      const aspectRatio = img.height / img.width;
      const autoHeight = fixedWidth * aspectRatio;

      canvas.width = fixedWidth;
      canvas.height = autoHeight;

      ctx?.drawImage(img, 0, 0, fixedWidth, autoHeight);
    }
  }
},{deep:true})

</script>

<template>
  <div id="realCameras">
    <!-- <div class="cameras-item" v-for="(key,value) in activeCamInfo" :key="value">
      <img :src="key" alt="暂无图片" :onerror="imgOnError" style="width: 100%;" v-show="showPic">
    </div> -->
    <div 
      class="cameras-item" 
      v-for="(camData, camKey) in activeCamInfo" 
      :key="camKey" 
      @click="cutActiveCam(camKey)">
      <canvas :id="`canvas-${camKey}`"></canvas>
    </div>
    <div class="text">{{ dataSet.currentCamera ? dataSet.currentCamera.slot : '' }}</div>
  </div>
</template>

<style lang="scss">
#realCameras{
  width: 300px;
  min-height: 150px;
  // background: #191919;
  background: #000;
  position: absolute;
  left: 8px;
  top: 8px;
  z-index: 999;
  display: flex;
  flex-wrap: wrap;
  color: #fff;

  .cameras-item{
    width: 100%;
    height: 100%;
    color: aliceblue;
    // box-shadow: 0px 0px 2px 0px rgba(235, 233, 233, 0.2);
    cursor: pointer;
  }

  .text {
    width: 100%;
    text-align: center;
  }
}
</style>