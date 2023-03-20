<!--
 * @Author: your name
 * @Date: 2021-09-03 13:35:53
 * @LastEditTime: 2021-11-05 14:52:37
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\scenario\Detailspage\camera.vue
-->
<template>
  <div id="camera_scenario">
    <video-player class="video-player vjs-custom-skin"
        ref="videoPlayer"
        v-if="isvideoShow"
        :playsinline="true"
        :options="playerOptions"
        @play="onPlayerPlay($event)"
        @pause="onPlayerPause($event)"
        @ended="onPlayerEnded($event)"
        @waiting="onPlayerWaiting($event)"
        @playing="onPlayerPlaying($event)"
        @loadeddata="onPlayerLoadeddata($event)"
        @timeupdate="onPlayerTimeupdate($event)"
        @canplay="onPlayerCanplay($event)"
        @canplaythrough="onPlayerCanplaythrough($event)"
        @statechanged="playerStateChanged($event)"
        @ready="playerReadied">
    </video-player>
  </div>
</template>

<script>
import { parse } from 'path-to-regexp'
export default {
  props:{
    sceneInfo:{
      type:Object
    },
    camera_index:{
      type:Number
    },
    gklog:{
      type:Number
    },
    isStop:{
      type:Boolean
    }
  },
  data(){
    return{
      playerOptions: {
        controls: true, // 是否显示控制栏
        playbackRates: [0.5, 1.0, 1.5, 2.0], //播放速度
        autoplay: true, //如果true,浏览器准备好时开始回放。
        muted: true, // 默认情况下将会消除任何音频。
        loop: false, // 导致视频一结束就重新开始。
        preload: 'auto', // 建议浏览器在<video>加载元素后是否应该开始下载视频数据。auto浏览器选择最佳行为,立即开始加载视频（如果浏览器支持）
        language: 'zh-CN',
        aspectRatio: '16:5', // 将播放器置于流畅模式，并在计算播放器的动态大小时使用该值。值应该代表一个比例 - 用冒号分隔的两个数字（例如"16:9"或"4:3"）
        fluid: true, // 当true时，Video.js player将拥有流体大小。换句话说，它将按比例缩放以适应其容器。
        sources: [{
          type: "video/mp4",
          src:"" //你的视频地址（必填）
        }],
        width: document.documentElement.clientWidth,
        notSupportedMessage: '此视频暂无法播放，请稍后再试', //允许覆盖Video.js无法播放媒体源时显示的默认信息。
        controlBar: {
          timeDivider: true,//当前时间和持续时间的分隔符
          durationDisplay: true,//显示持续时间
          remainingTimeDisplay: true,//是否显示剩余时间功能
          fullscreenToggle: true //全屏按钮
        }
      },
      playtimes:'60', //视频观看起点
      endTimes:'65',//几秒后结束 并重新回到起点播放
      isvideoShow:true
    }
  },
  watch:{
    playtimes(val, oldVal){//普通的watch监听
        this.playerReadied(this.$refs.videoPlayer.player,val);
    },
    gklog(newVal,oldVal){
      if(newVal >= this.endTimes || newVal <= this.playtimes){
        this.$refs.videoPlayer.player.pause()
        this.playtimes = parseInt(this.sceneInfo.video_start)
        this.playerReadied(this.$refs.videoPlayer.player,this.playtimes);
        this.$refs.videoPlayer.player.play()
      }
    },
    camera_index(newVal){
      let self = this
      if(newVal == 1){
        self.playerOptions.sources[0].src = self.sceneInfo.video_front
      }else if(newVal == 2){
        self.playerOptions.sources[0].src = self.sceneInfo.video_back
      }
      setTimeout(()=>{
        self.playtimes = parseInt(self.sceneInfo.video_start)
        self.endTimes = parseInt(self.sceneInfo.video_end) + 3
        self.$refs.videoPlayer.player.pause()
        self.playerReadied(self.$refs.videoPlayer.player,self.playtimes);
        self.$refs.videoPlayer.player.play()
      },200)
    }
  },
  mounted(){
    let self = this
    self.$nextTick(()=>{
      console.log(self.sceneInfo.video_front,'self.sceneInfo.video_front')
      self.playerOptions.sources[0].src = self.sceneInfo.video_front
      setTimeout(()=>{
        self.playtimes = parseInt(self.sceneInfo.video_start)
        self.endTimes = parseInt(self.sceneInfo.video_end) +  3
        self.$refs.videoPlayer.player.pause()
        self.playerReadied(self.$refs.videoPlayer.player,self.playtimes);
        self.$refs.videoPlayer.player.play()
      },500)
    })
  },
  methods:{
    //接口获取的视频观看起点
    fetchData(id){ //id为传的参数

    },
    // 播放回调
    onPlayerPlay(player) {
      //console.log('player play!', player)
    },
    // 暂停回调
    onPlayerPause(player) {
        // console.log(player)
    },
    // 视频播完回调
    onPlayerEnded($event) {
      // console.log(player)
    },
    // DOM元素上的readyState更改导致播放停止
    onPlayerWaiting($event) {
      //console.log(player)
    },
    // 已开始播放回调
    onPlayerPlaying($event) {
      // console.log(player)
    },
    // 当播放器在当前播放位置下载数据时触发
    onPlayerLoadeddata($event) {
      // console.log(player)
    },
    // 当前播放位置发生变化时触发。
    onPlayerTimeupdate(player) {
      let self = this
      // self.gklog = player.cache_.currentTime
      // console.log(' onPlayerTimeupdate!', this.gklog)
    },
    //媒体的readyState为HAVE_FUTURE_DATA或更高
    onPlayerCanplay(player) {
      // console.log('player Canplay!', player)
    },
    //媒体的readyState为HAVE_ENOUGH_DATA或更高。这意味着可以在不缓冲的情况下播放整个媒体文件。
    onPlayerCanplaythrough(player) {
      // console.log('player Canplaythrough!', player)
    },
    //播放状态改变回调
    playerStateChanged(playerCurrentState) {
      //console.log('player current update state', playerCurrentState)
    },
    //将侦听器绑定到组件的就绪状态。与事件监听器的不同之处在于，如果ready事件已经发生，它将立即触发该函数。。
    playerReadied(player,playtimes) {
      // console.log('执行了')
      player.currentTime(playtimes)
      player.play()
      // console.log('example player 1 readied', player,playtimes);
    }
  }
}
</script>

<style lang="scss">
#camera_scenario{
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000;
  .video-player{
    width: 100%;
  }
}
@media (max-width:1224px) {
  #camera_scenario{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #000;
    .video-player{
      width: 100%;
    }
  }
}
</style>
