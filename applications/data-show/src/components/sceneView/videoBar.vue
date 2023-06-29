<template>
  <div id="videoBar">
    <div class="Infobar">
      <div class="file_name">
        064
      </div>
      <div class="current_duration">
        {{framesData.frames?formatDuring(durations[durations.length - 1].duration):'00:00:00'}} (10fps)
      </div>
    </div>
    <div class="controller">
      <svg-icon @click="setPlayingBackUp" icon-class="player_left" class="player_left" style="width:40px;height:40px"/>

      <span class="playing" @click="setPlaying">
        <svg-icon icon-class="player_play" class="player_play" style="width:16px;height:20px" v-if="!playing"/>
        <svg-icon icon-class="pause2" class="pause2" style="width:20px;height:20px" v-else/>
      </span>
      
      <svg-icon @click="setPlayingNext" icon-class="player_rigt" class="player_rigt" style="width:40px;height:40px"/>
    </div>

    <div class="timeBar">
      <div class="timeLine" @mousemove="progressMove" @mousedown="setProgressPosDown" @mouseleave="progressMouseleave">
        <div class="progress-line"></div>

        <div class="moveInfo">
          {{ framesData.frames?formatDuring(durations[moveFrame].duration):'' }}
        </div>
      </div>

      <div class="play-info">
        <div class="play-time">
          {{framesData.frames?formatDuring(durations[activeFrame].duration):'00:00:00'}}
        </div>
        <div class="play-speed">
          <span>
            1.0X
          </span>

          <svg-icon icon-class="player_speed" class="player_speed" style="width:20px;height:20px"/>
        </div>
      </div>
      
      
    </div>
  </div>
</template>

<script>
import $ from 'jquery';
import elementResizeDetectorMaker from 'element-resize-detector'
import { DrawPoint } from './library/initThree'
export default {
  data(){
    return{
      totalFrame:0,
      step:0,
      ProgressWidth:0,
      durations:[],
      offsetX:0,
      moveFrame:0
    }
  },
  computed:{
    loading:{
      get(){
        return this.$store.getters.loading
      },
      set(val){
        this.$store.commit('app/LOADING',val)
      }
    },
    playing:{
      get(){
        return this.$store.getters.playing
      },
      set(val){
        this.$store.commit('app/PLAYING',val)
      }
    },
    framesData() {
      return this.$store.getters.framesData
    },
    activeFrame:{
      get(){
        return this.$store.getters.activeFrame
      },
      set(val){
        this.$store.commit('app/ACTIVE_FRAME',val)
      }
    },
    memoryMatrix() {
      return this.$store.getters.memoryMatrix
    },
  },
  watch:{
    framesData:{
      handler:function(newVal, oldVal) {
        this.totalFrame = newVal.frames.length
        this.ProgressWidth = document.querySelector('.timeLine').offsetWidth;
        this.step = this.ProgressWidth / this.totalFrame
        this.timestampToDuration()
      },
      deep: true
    },
    loading(newVal){
      if(!newVal && this.playing){
        this.timer = setInterval(()=>{
          if(this.activeFrame > this.framesData.frames.length - 1){
            clearInterval(this.timer)
            this.timer = false
            this.$store.commit('app/PLAYING',false)
          }else{
            this.activeFrame++
          }
        },100)
      }
    },
    activeFrame(newVal){
      let progressBar = document.querySelector('.progress-line');
      progressBar.style.width = `${newVal * this.step}px`;
    },
    playing(newVal){
      if(!newVal){
        clearInterval(this.timer)
        this.timer = false
      }else{
        if(!this.loading && this.playing){
          if(this.activeFrame == this.framesData.frames.length){
            this.activeFrame = 0
          }
          this.timer = setInterval(()=>{
            if(this.activeFrame > this.framesData.frames.length - 1){
              clearInterval(this.timer)
              this.timer = false
              this.$store.commit('app/PLAYING',false)
            }else{
              this.activeFrame++
            }
          },100)
        }
      }
    }
  },
  mounted(){
    let erd = elementResizeDetectorMaker();
    erd.listenTo(document.getElementById("videoBar"), () => {
      if(this.framesData.frames){
        setTimeout(()=>{
          this.ProgressWidth = document.querySelector('.timeLine').offsetWidth;
          this.step = this.ProgressWidth / this.totalFrame
          let progressBar = document.querySelector('.progress-line');

          progressBar.style.width = `${this.activeFrame * this.step}px`;
        },1)
      }
    });
  },
  methods:{
    setPlayingBackUp(){
      clearInterval(this.timer)
      this.timer = false
      this.$store.commit('app/PLAYING',false)
      if(this.activeFrame > 0){
        this.activeFrame --
      }
    },
    setPlayingNext(){
      clearInterval(this.timer)
      this.timer = false
      this.$store.commit('app/PLAYING',false)
      if(this.activeFrame <= this.framesData.frames.length-1){
        this.activeFrame ++
      }
    },
    setPlaying(){
      if(this.playing){
        this.playing = false
      }else{
        this.playing = true
      }
    },
    timestampToDuration(){
      for(let i=0;i<this.framesData.frames.length;i++){
        this.durations.push({
          frame_timestamp:this.framesData.frames[i],
          duration:(this.framesData.frames[i] - this.framesData.frames[0]) / 1000
        })
      }
    },
    formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours(),
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    formatDuring(time) {
      let h = parseInt(time / 60 / 60 % 24)
      h = h < 10 ? '0' + h : h
      let m = parseInt(time / 60 % 60)
        m = m < 10 ? '0' + m : m
      let s = parseInt(time % 60)
        s = s < 10 ? '0' + s : s
      return h + ":" + m + ":" + s;
    },
    progressMove(e){
      this.offsetX = e.offsetX;
      this.moveFrame = parseInt(e.offsetX / this.step)
      $('.moveInfo').css('display','block')

      $('.moveInfo').css('left',e.offsetX)
    },
    setProgressPosDown(){
      if(this.framesData.frames){
        this.$store.commit('app/PLAYING',false)
        let progressBar = document.querySelector('.progress-line');
        this.activeFrame = this.moveFrame;
        progressBar.style.width = `${this.moveFrame * this.step}px`;

        DrawPoint(this.memoryMatrix[0][1][this.framesData.frames[this.activeFrame]].result)
      }
    },
    progressMouseleave(){
      $('.moveInfo').css('display','none')
    },
  }
}
</script>

<style lang="scss">
#videoBar{
  width: calc(100% - 32px);
  padding: 9px 16px;
  height: 80px;
  position: absolute;
  left: 16px;
  bottom: 16px;
  /* 01 Netural/N700 */

  background: #2D2F39;
  border-radius: 12px;

  display: flex;
  .Infobar{
    .file_name{
      /* Header/text-3xl/CN-Medium */
      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 600;
      font-size: 28px;
      line-height: 40px;
      /* identical to box height, or 143% */
      /* 02 Brand/P400 */
      color: #FF7900;
    }
    .current_duration{
      /* General/text-md/I-EL-Regular */

      font-family: 'Poppins';
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 22px;
      /* identical to box height, or 157% */

      /* 02 Brand/P400 */
      color: #FF7900;
    }
  }
  .controller{
    display: flex;
    align-items: center;
    margin-left: 32px;
    cursor:pointer;
    .playing{
      width: 56px;
      height: 56px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 0 12px;
    }

    .playing:hover{
      border: 1px solid #FF7900;
    }
  }
  
  .timeBar{
    flex: 1;
    display: flex;
    align-items: center;
    overflow: hidden;
    .timeLine{
      width: 100%;
      height: 8px;
      display: flex;
      margin-left: 32px;
      margin-right: 12px;
      align-items: center;
      cursor:pointer;
      position: relative;

      /* N000 Transparency/N000 12% */

      background: rgba(255, 255, 255, 0.12);
      border-radius: 99px;

      .progress-line{
        // width: 187.95px;
        height: 6px;

        /* 02 Brand/P400

        品牌色
        */
        background: #FF7900;
        border-radius: 99px;
      }

      .moveInfo{
        position: absolute;
        left: 0;
        top: -30px;
        padding: 5px;
        background: rgba($color: #FF7900, $alpha: .5);
        color: #ffffff;
        border-radius: 7px;
        display: none;
      }
    }

    .play-info{
      display: flex;
      align-items: center;

      .play-time{
        /* General/text-lg/I-EL-Regular

        可用标题（部分正文可用）
        */
        font-family: 'Poppins';
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 24px;
        /* identical to box height, or 150% */

        /* 01 Netural/N300 */

        color: #8D91A5;
      }
      

      .play-speed{
        margin-left: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;

        width: 67px;
        height: 32px;

        /* N000 Transparency/N000 12% */

        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;

        span{
          margin-right: 6.7px;
          /* General/text-lg/I-EL-Regular
          
          可用标题（部分正文可用）
          */
          font-family: 'Poppins';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 24px;
          /* identical to box height, or 150% */

          /* 01 Netural/N000 */

          color: #FFFFFF;
        }
      }
    }
  }
}
</style>