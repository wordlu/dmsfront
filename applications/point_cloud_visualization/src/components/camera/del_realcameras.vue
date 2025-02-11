<script setup>
import { ref, watch } from 'vue';
import { dataSetStore } from '@/pinia/dataSet';
const dataSet = dataSetStore();
const showName = ref(false)

watch(
  () => dataSet.activeCamInfo,
  (newVal) => {
      const buffer = newVal[dataSet.currentCamera?.slot];
      if (!buffer) return;
      const myBlob = new Blob([buffer], { type: 'image' })
      const canvas = document.getElementById(`canvas-${dataSet.currentCamera?.slot}`);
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
        showName.value = true
      }
  },
  { deep: true }
);
</script>

<template>
  <div id="cameras">
    <canvas :id="`canvas-${dataSet.currentCamera?.slot}`"></canvas>
    <div v-show="showName" class="text">{{ dataSet.currentCamera?.slot || '' }}</div>
  </div>
</template>

<style lang="scss">
#cameras{
  width: 300px;
  background: #000;
  position: absolute;
  left: 8px;
  top: 8px;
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