<script setup>
import { ref, watch } from 'vue';
import { dataSetStore } from '@/pinia/dataSet';
const dataSet = dataSetStore();
const showName = ref(false)
const currentname = ref('')
watch(
  () => dataSet.activeCamInfo,
  (newVal) => {
    currentname.value = dataSet.currentCamera?.slot || dataSet.currentCamera
    const buffer = newVal[currentname.value];
    if (!buffer) return;
    const myBlob = new Blob([buffer], { type: 'image' })
    const canvas = document.getElementById(`canvas-${currentname.value}`);
    const ctx = canvas?.getContext("2d")
    let objectURL = '';
    const img = new Image()
    objectURL && URL.revokeObjectURL(objectURL);
    objectURL = URL.createObjectURL(myBlob); 
    img.src = objectURL
    img.onload = () => {
      // 固定高度为窗口高度减 100
      const fixedHeight = window.innerHeight - 80;
      const aspectRatio = img.width / img.height;
      const autoWidth = fixedHeight * aspectRatio;
      
      if (canvas) {
        canvas.width = autoWidth;
        canvas.height = fixedHeight;
      }
      
      ctx?.drawImage(img, 0, 0, autoWidth, fixedHeight);
      showName.value = true;
    };
  },
  { deep: true }
);
</script>

<template>
  <div class="camera-container">
    <div id="cameras">
      <canvas :id="`canvas-${currentname}`"></canvas>
      <div v-show="showName" class="text">{{ currentname }}</div>
    </div>
  </div>
</template>

<style lang="scss">
.camera-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
}
#cameras{
  // width: 100vw;
  background: #000;
  // position: absolute;
  // left: 8px;
  // top: 8px;
  z-index: 999;
  display: flex;
  flex-wrap: wrap;
  color: #fff;
  .text {
    width: 100%;
    text-align: center;
  }
}
</style>