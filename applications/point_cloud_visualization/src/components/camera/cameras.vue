<script setup>
import { ref, watch } from 'vue';
import { dataSetStore } from '../../pinia/dataSet';
const dataSet = dataSetStore();
const activeCamInfo = ref(dataSet.activeCamInfo);

const cutActiveCam = (value)=>{
  dataSet.activeCam.cam = value
  dataSet.activeCam.value = dataSet.activeCamInfo[value]
}
// 监听 activeCamInfo 的变化并更新 canvas
watch(
  () => dataSet.activeCamInfo,
  (newVal) => {
    for (const camKey in newVal) {
      const buffer = newVal[camKey];
      const myBlob = new Blob([buffer], { type: 'image' })

      // 2. arrayBuffer 转 image
      const canvas = document.getElementById(`canvas-${camKey}`);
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
  },
  { deep: true }
);
</script>

<template>
  <div id="cameras">
    <div 
      class="cameras-item" 
      v-for="(camData, camKey) in activeCamInfo" 
      :key="camKey" 
      @click="cutActiveCam(camKey)">
      <canvas :id="`canvas-${camKey}`"></canvas>
    </div>
  </div>
</template>

<style lang="scss">
#cameras{
  width: 300px;
  min-height: 300px; 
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
    cursor: pointer;
  }
}
</style>