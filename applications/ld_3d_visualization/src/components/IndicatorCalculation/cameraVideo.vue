<template>
  <div id="cameraVideo">
    <!-- <video :src="this.videoUrl" style="width:100%" loop autoplay muted></video> -->
    <img :src="imgUrl">
  </div>
</template>

<script>
export default {
  data(){
    return{
      videoUrl:require('@/assets/test.mp4')
    }
  },
  computed:{
    imgUrl:{
      get() {
        return this.$store.getters.imgUrl
      },
      set(val) {
        this.$store.commit('videoStatus/SET_IMG_URL', val);
      }
    }
  },
}
</script>

<style lang="scss">
#cameraVideo{
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  color: #ffffff;
}
</style>