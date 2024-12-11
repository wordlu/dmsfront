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
        console.log('img loaded')
        ctx?.drawImage(img, 0, 0, 300, 300)
      }
      // const canvas = document.getElementById(`canvas-${camKey}`);
      // if (canvas) {
      //   canvas.width = width;
      //   canvas.height = height;
      //   const ctx = canvas.getContext('2d');
      //   const imageData = new ImageData(buffer, width, height);
      //   ctx.putImageData(imageData, 0, 0);
      // }
    }
  },
  { deep: true }
);
</script>

<template>
  <div id="cameras">
    <!-- <div class="cameras-item" v-for="(key,value) in activeCamInfo" :key="value" @click="cutActiveCam(value)">
      <img :src="key" style="width: 100%;">
    </div> -->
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
  // width: 400px;
  // height: 250px;
  // background: #191919;
  // position: absolute;
  // right: 8px;
  // bottom: 65px;
  // z-index: 999;
  // display: flex;
  // flex-wrap: wrap;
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
    // width: 200px;
    // height: 125px;
    width: 100%;
    height: 100%;
    color: aliceblue;
    // box-shadow: 0px 0px 2px 0px rgba(235, 233, 233, 0.2);
    cursor: pointer;
  }
}
</style>