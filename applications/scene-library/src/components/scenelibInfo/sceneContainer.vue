<template>
  <div id="sceneContainer">
    <video 
      style="width: 100%;"
      controls autoplay>
      <source 
        :src="sceneInfo.od_video">
    </video>
  </div>
</template>

<script setup>

const props = defineProps({
  sceneInfo: {
    type: Object,
    required: true
  }
})

</script>

<style lang="scss">
#sceneContainer{
  width: 100%;
  height: calc(100% - 24px);
  background: #000000;
  padding: 15px;
  display: flex;
  align-items: center;
  border-radius: 15px;
  position: relative;
  overflow: hidden;
}
</style>