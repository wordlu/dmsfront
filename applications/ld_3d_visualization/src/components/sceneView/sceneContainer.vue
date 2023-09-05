<template>
  <div id="sceneContainer">
    <div class="video-container">
      <div class="video-item"></div>
      <div class="video-item"></div>
      <div class="video-item"></div>
      <div class="video-item"></div>


      
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="scss">
#sceneContainer{
  width: 100%;
  height: calc(100% - 24px);
  background: #000000;
  border-radius: 15px;
  position: relative;
  .video-container{
    position: absolute;
    width: calc(100% - 32px);
    height: 153px;
    top: 16px;
    left: 16px;
    display: flex;
    justify-content: space-between;
    .video-item{
      width: calc((100% - 40px) / 4);
      background: rgba($color: #e2dddd, $alpha: .2);
    }
  }
}
</style>