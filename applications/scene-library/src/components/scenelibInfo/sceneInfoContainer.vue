<template>
  <div id="sceneContainerArea">
    <!-- <div class="iframe-area"> -->
      <iframe :src="iframeUrl" frameborder="0" style="width: 100%;height: 100%"></iframe>
    <!-- </div> -->
    <!-- <div class="timeline">
      <d3MosaicChart :sceneInfo="sceneInfo"/>
    </div> -->
  </div>
</template>

<script setup>
import d3MosaicChart from "@/components/d3MosaicChart/timeline.vue"
import { useRoute } from 'vue-router'
// import pointCloud from '@/views/scene/visualization.vue'
const { query, params } = useRoute()
const route = useRoute()

const props = defineProps({
  sceneInfo: {
    type: Object,
    required: true
  },
  client_name: {
    type: String
  },
  reqip: {
    type: String
  }
})

// const iframeUrl = `http://localhost:5173/bevfront/thumbnailsvisualization?dataset=${query.dataset}&app_name=${query.app_name}&client_name=${props.client_name}&reqip=${props.reqip}&sceneid=${route.params.id}`
const iframeUrl = `${props.reqip}/pointcloud/thumbnailsvisualization?dataset=${query.dataset}&app_name=${query.app_name}&client_name=${props.client_name}&reqip=${props.reqip}&sceneid=${route.params.id}`

const getTitle = (item) => {
  return item.title ? item.title : item.type
}

const get_od_video = () => {
  if (props.sceneInfo.videos && props.sceneInfo.videos.length > 0) {
    const od_video = props.sceneInfo.videos.filter(it => it.type === 'Radar_Video')[0]
    if (od_video) return od_video.url
  }
  return ''
}

const get_camera_video = () => {
  if (props.sceneInfo.videos && props.sceneInfo.videos.length > 0) {
    return props.sceneInfo.videos.filter(it => it.type !== 'Radar_Video')
    // return props.sceneInfo.videos.filter(it => it)
  }
  return []
}

</script>

<style lang="scss">
#sceneContainerArea{
  width: 100%;
  // height: calc(100% - 24px);
  height: 100%;
  // padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 15px;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  // background: #000000;
  .iframe-area {
    width: 100%;
    height: calc(100% - 40px);
  }

  .timeline {
    flex: 1;
    height: 200px;
  }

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

      .video-title {
        position: relative;
        height: 28px;
        background: var(--n-900-transparency-n-90075, rgba(11, 12, 14, 0.75));
        // top: 28px;
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.25);
        line-height: 28px;
        padding: 0 10px;
        z-index: 2;
      }
    }
  }
}
</style>