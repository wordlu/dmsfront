<script setup>
import { ref, watch } from 'vue';
import { dataSetStore } from '@/pinia/dataSet';
const dataSet = dataSetStore();
const showName = ref(false)
const currentname = ref('')
const cameraData = ref({})
watch(
  () => dataSet.activeCamInfo,
  (newVal) => {
    // currentname.value = dataSet.currentCamera?.slot || dataSet.currentCamera
    cameraData.value = newVal
    for (const key in cameraData.value) {
      if (cameraData.value[key]?.byteLength) {
        const currentCameraValue = key
        const buffer = newVal[currentCameraValue];
        if (!buffer) return;
        const myBlob = new Blob([buffer], { type: 'image' })
        const canvas = document.getElementById(`canvas-${currentCameraValue}`);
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
          if (canvas) {
            canvas.width = fixedWidth;
            canvas.height = autoHeight;
          }

          ctx?.drawImage(img, 0, 0, fixedWidth, autoHeight);
          showName.value = true
        }
      }
    }
    
  },
  { deep: true }
);
</script>

<template>
  <div class="cameras-container">
    <div id="cameras" v-for="(buffer, currentname) in cameraData" :key="currentname">
      <canvas :id="`canvas-${currentname}`"></canvas>
      <div v-show="showName" class="text">{{ currentname }}</div>
    </div>
  </div>
</template>

<style lang="scss">
.cameras-container{
  width: 100%;
  display: flex;
  position: absolute;
  left: 8px;
  top: 8px;
}
#cameras{
  width: 300px;
  background: #000;
  // position: absolute;
  // left: 8px;
  // top: 8px;
  z-index: 999;
  display: flex;
  flex-wrap: wrap;
  color: #fff;
  margin-right: 10px;
  .text {
    width: 100%;
    text-align: center;
  }
}
</style>