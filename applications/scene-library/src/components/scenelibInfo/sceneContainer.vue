<template>
  <div id="sceneContainer">
    <video 
      style="width: 100%;"
      controls autoplay>
      <source 
        src="http://ca.dms.10.86.46.254.nip.io/oss/ld_dms/od_video/scene_mining_ca_pandas__2023-07-06__16:49:29__8z8hjrWAMEHKftAy3VdVGy-grenerate_video/od.mp4" 
        type="video/mp4">
    </video>
  </div>
</template>

<script setup>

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