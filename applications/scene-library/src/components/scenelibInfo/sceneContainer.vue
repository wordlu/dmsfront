<template>
  <div id="sceneContainer">
    <div class="camera-area">
      <div  
        class="camera-video-item"
        v-for="(item, index) in get_camera_video()"
        :key="item.type + index">
        <video 
          style="width: 100%;"
          controls autoplay>
          <source 
            :src="item.url">
        </video>
      </div>
    </div>
    <video 
      style="width: 100%;"
      controls autoplay>
      <source 
        :src="get_od_video()">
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

const get_od_video = () => {
  if (props.sceneInfo.videos && props.sceneInfo.videos.length > 0) {
    const od_video = props.sceneInfo.videos.filter(it => it.type === 'od')[0]
    if (od_video) return od_video.url
  }
  return ''
}

const get_camera_video = () => {
  if (props.sceneInfo.videos && props.sceneInfo.videos.length > 0) {
    return props.sceneInfo.videos.filter(it => it.type !== 'od')
  }
  return []
}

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
  box-sizing: border-box;

  .camera-area {
    height: auto;
    width: 100%;
    position: absolute;
    // background: red;
    display: flex;
    top: 0;
    left: 0;
    z-index: 2;
    padding: 0 10px;

    .camera-video-item {
      width: 25%;
      height: 153px;
      padding: 20px 10px;
      box-sizing: content-box;
    }
  }
}
</style>