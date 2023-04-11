<template>
  <div id="objectLiraryInfo">
    <div id="Detail_container">
      <div class="scenceDetail-header">
        <span></span>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <span style="color:#ffffff">
              <!-- 物体库详情 -->
              {{$t('sceanrioBank.ObjectLibraryDetails')}}
            </span>
          </el-breadcrumb-item>
        </el-breadcrumb>
        <div>
          <!-- <svg-icon :icon-class="isloading? 'loading':'download'" @click="exportdetail"  style="font-size:14px;margin-right:7px;color:#ffffff" />
          <svg-icon :icon-class="isFullscreen?'exit-fullscreen':'fullscreen'" @click="click" style="font-size:14px;color:#ffffff" /> -->
        </div>
      </div>
      <el-card class="box-card" style="margin-top:40px">
        <div class="topBox">
          <el-card class="box-card left-card">
            <div slot="header" class="clearfix">
              <!-- <span>基本信息列表</span> -->
              <span>{{$t('sceanrioBank.BasicInformationList')}}</span>
            </div>
            <div>
              <el-table
                :data="objInfo"
                border
                style="width: 100%">
                <!-- 物体展示项 -->
                <el-table-column
                  :label="$t('sceanrioBank.Object_display_item')"
                  width="180">
                  <template slot-scope="scope">
                    {{scope.row.key}} <br>
                  </template>
                </el-table-column>
                <!-- 数值 -->
                <el-table-column
                :label="$t('sceanrioBank.numerical')"
                  width="180">
                  <template slot-scope="scope">
                    {{scope.row.value}} <br>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-card>
          <el-card class="box-card right-card">
            <div slot="header" class="clearfix">
              <!-- 截图 -->

              <span>{{$t('sceanrioBank.screenshots')}}</span>
            </div>
            <div class="imgBox" style="height:100%">
              <el-image :src="imgUrl.image_screen"></el-image>
              <br>
              <el-image :src="imgUrl.image_url"></el-image>
            </div>
          </el-card>
        </div>
      </el-card>

      <div class="container">
        <div class="Video_info" v-if="video_status">
            <div class="video_box">
              <video-player class="video-player vjs-custom-skin"
                  ref="videoPlayer"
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
          </div>
      </div>
    </div>
  </div>
</template>

<script>
import CsvExportor from 'csv-exportor'
import screenfull from 'screenfull'
import { object_info } from '@/api/objectLib'
export default {
  data(){
    return {
      video_status:false,
      playerOptions: {
        controls: true, // 是否显示控制栏
        playbackRates: [0.5, 1.0, 1.5, 2.0], //播放速度
        autoplay: true, //如果true,浏览器准备好时开始回放。
        muted: true, // 默认情况下将会消除任何音频。
        loop: false, // 导致视频一结束就重新开始。
        // preload: 'auto', // 建议浏览器在<video>加载元素后是否应该开始下载视频数据。auto浏览器选择最佳行为,立即开始加载视频（如果浏览器支持）
        language: 'zh-CN',
        aspectRatio: '16:5', // 将播放器置于流畅模式，并在计算播放器的动态大小时使用该值。值应该代表一个比例 - 用冒号分隔的两个数字（例如"16:9"或"4:3"）
        fluid: true, // 当true时，Video.js player将拥有流体大小。换句话说，它将按比例缩放以适应其容器。
        sources: [{
          type: "video/mp4",
          src:""
          //src: "http://clips.vorwaerts-gmbh.de/big_buck_bunny.mp4" //你的视频地址（必填）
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
      objInfo:[
        {
          key:'Trip ID',
          value:'',
          code:'trip_id'
        },{
          key:'inVideo_ObjId',
          value:'',
          code:'objid_video'
        },{
          // 摄像头类型
          key:this.$t('new.CameraType'),
          value:'',
          code:'cam_type'
        },{
          // 物体类型
          key:this.$t('new.ObjectType'),
          value:'',
          code:'obj_type'
        },{
          // 采集日期
          key:this.$t('new.collect_date'),
          value:'',
          code:'collect_date'
        },{
          // 开始时间
          key:this.$t('new.start_time'),
          value:'',
          code:'start_time'
        },{
          // 结束时间
          key:this.$t('new.end_time'),
          value:'',
          code:'end_time'
        },{
          // 物体时长
          key:this.$t('new.duration_s'),
          value:'',
          code:'duration_s'
        },{
          // 与主车关系
          key:this.$t('new.ego_pos'),
          value:'',
          code:'ego_pos'
        },{
          // 典型帧
          key:this.$t('new.pixel_m'),
          value:'',
          code:'pixel_m'
        },{
          // 典型帧-对角线
          key:this.$t('new.diag_m'),
          value:'',
          code:'diag_m'
        }
      ],
      imgUrl:{}
    }
  },
  watch:{
    playtimes(val, oldVal){//普通的watch监听
      this.playerReadied(this.$refs.videoPlayer.player,val);
    },
    gklog(newVal,oldVal){
      if(newVal >= this.endTimes || newVal <= this.playtimes){
        this.$refs.videoPlayer.player.pause()
        this.playerReadied(this.$refs.videoPlayer.player,this.playtimes);
        this.$refs.videoPlayer.player.play()
      }
    },
  },
  mounted () {
    this.$nextTick(() => {
      // setTimeout(() => {
        this.getobject_info()
      // },5000)

    })
  },
  methods:{
    getobject_info() {
      let _this = this;
      object_info(this.$route.params.id).then(res=>{
        this.imgUrl = res
        _this.video_status = true;
        _this.playerOptions.sources[0].src = res.video_url;
        // _this.playerOptions.sources.src='https://media.w3.org/2010/05/sintel/trailer.mp4'

        console.log(res.video_url, 'aaaaaa');
        // this.objInfo = res
        for(let item in res){
          for(let j=0;j<this.objInfo.length;j++){
            if(item == this.objInfo[j].code){
              this.objInfo[j].value = res[item]
            }
          }
        }
      })
    },
    //接口获取的视频观看起点
    fetchData(id){ //id为传的参数
        // this.$http
        //   .get(`请求地址`+id, {
        //   })
        //   .then(res => {
        //       //console.log(res.data)
        //       this.playtimes=res.data;
        //   });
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
      if(self.isStop){
        self.gklog = player.cache_.currentTime
      }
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
    playerReadied(player, playtimes) {

      this.$refs.videoPlayer.player.play()
    }
  }
}
</script>

<style lang="scss">
#objectLiraryInfo{
  width: 100%;
  height: 100%;
  box-sizing: border-box;
	padding:  0;
  overflow: auto;
  display: flex;
  justify-content: center;
  background-color: rgb(240, 242, 245);
  #Detail_container{
    width: 1000px;
  }
  .topBox{
    width: 100%;
    display: flex;
    .left-card{
      width: 40%;
    }
    .right-card{
      flex: 1;
      .el-card__body{
        height: 100%;
      }
    }
  }
  .Video_info{
    display: flex;
    justify-content: space-between;
    margin-bottom: 2px;
    .video_box{
      width: 100%;
      background: #000000;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      flex-direction: column;
      .video-player{
        width: 100%;
      }
    }
    .info_box{
      width: calc(25% - 2px);
      background: #ffffff;
      .export{
        padding: 3px;
      }
    }
  }
  .imgBox{
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .el-image{
    width: 60%;
    height: 45%;
  }
  .scenceDetail-header{
    width: 100%;
    height: 35px;
    padding: 0 20px;
    background: #eb5e24;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 100;
  }
  .container{
    padding: 5px 0;
  }
  .camera_box{
    padding: 5px;
  }
  .el-card__header{
    padding: 10px;
    position: relative;

  }
  .el-card__body{
    padding: 10px;
  }
}
@media (max-width:1224px) {

  .Speed_and_path{
    width: 100%;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    .speed,.path{
      background: #ffffff;
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 3px;
      img{
        width: 100%;
      }
    }
    .is_trigger{
      width:100%;
      background: #cccccc;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #000000;
      margin: 3px;
      img{
        width: 100%;
      }
    }
  }
  #objectLiraryInfo{
    #Detail_container{
      width: 100%;
    }
    .Video_info{
      display: flex;
      height: 500px!important;
      justify-content: space-between;
      margin-bottom: 2px;
      .video_box{
        width: 100%;
        background: #000000;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        flex-direction: column;
        .video-player{
          width: 100%;
        }
      }
      .info_box{
        width: calc(25% - 2px);
        background: #ffffff;
        .export{
          padding: 3px;
        }
      }
    }
  }
}
</style>
