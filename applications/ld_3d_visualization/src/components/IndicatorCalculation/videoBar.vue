<template>
  <div id="videoBar">
    <div class="timeLine" @mouseleave="setProgressPosMouseleave">
      <span style="margin-right: 10px;">
        <svg-icon @click="cutVideoStart" :name="isStart?'pause':'play'" color="#ffffff" size="18"/>
      </span>
      <span class="startTime">
        {{ dateList[0] }}
      </span>
      <div 
        class="playbackcontrol" 
        @mouseleave="progressMouseleave"
        @mousedown="setProgressPosDown" 
        @mouseup="setProgressPosUp"
        @mousemove="progressMove">
        <div class="Progress" 
          >
          <span class="playbackcontrol-rate-span">
            <img class="logo-icon" :src="logoUrl" alt="">
          </span>
          <span class="playbackcontrol-rate-info">
            {{ dateList[moveFrame] }}
          </span>
        </div>
      </div>

      <span class="endTime">
        {{ dateList[dateList.length-1] }}
      </span>

      <span class="control_progress">
        <svg-icon name="firstSquare" color="#ffffff" size="18"/>
        <svg-icon name="lastSquare" @click="lastSquare" color="#ffffff" size="18"/>
      </span>

      <span class="speed_button">
        <span class="speed" @click="showPlaySpeed">
          {{playSpeed}} <svg-icon name="triangle" color="#ffffff" size="14"/>
        </span>
        <ul class="playSpeeds_ul">
          <li :class="`playSpeeds_ul_li_${index}`" @click="setPlaySpeed(item)" v-for="(item,index) in playSpeeds" :key="index">{{ item }}</li>
        </ul>
      </span>
    </div>
  </div>
</template>

<script>
import $ from 'jquery';
import './library/socket';
import { kpi_open_file } from '@/api/kpi'
import { useRouter } from "vue-router";
import { setSocket } from './library/socket'
export default {
  data(){
    return{
      isStart:false,
      playSpeeds:[
        '0.5x','1x','2x','4x'
      ],
      playSpeed:"1x",
      frames:[],
      logoUrl:require('@/assets/logo.png'),
      step:0,
      offsetX:0,
      isDown:false,
      is_playSpeeds_ul:false,
      timer:null,
      socket:null,
      dateList:[],
      moveFrame:0
    }
  },
  created(){
    
  },
  computed:{
    countFrame:{
      get() {
        return this.$store.getters.countFrame
      },
      set(val) {
        this.$store.commit('videoStatus/SET_COUNT_FRAME', val);
      }
    },
    frameList:{
      get() {
        return this.$store.getters.frameList
      },
      set(val) {
        this.$store.commit('videoStatus/SET_FRAME_LIST', val);
      }
    },
    frame_idx:{
      get() {
        return this.$store.getters.frame_idx
      },
      set(val) {
        this.$store.commit('videoStatus/SET_FRAME_IDX', val);
      }
    }
  },
  watch:{
    frameList:{
      handler:function(val){
        val.forEach((item,index) => {
          let time = item.pc_file_name.substring(0,item.pc_file_name.indexOf('.')-6)
          this.dateList.push(this.formatDate(time))
          let ProgressWidth = document.querySelector('.Progress').offsetWidth;
          let countFrame = this.countFrame;
          this.step = ProgressWidth / countFrame;
        });
      },
      deep:true
    }
  },
  mounted(){
    const router = useRouter();
    this.task_id = router.currentRoute._value.query.task_id
    this.socket = setSocket(this.task_id)
    for(let i=0;i<this.countFrame;i++){
      this.frames.push({
        frameID:i
      })
    }
    this.getKpiFileInfo()
    
  },  
  methods:{
    getKpiFileInfo(){
      kpi_open_file(this.task_id).then(res=>{
        this.frameList = res.data
        this.countFrame = res.data.length
        this.socket.send(JSON.stringify({csv:true}))
        this.socket.send(JSON.stringify(this.frameList[this.frame_idx - 1]))
      }).catch((err)=>{
        console.log(err,'err')
      })
    },
    lastSquare(){
      let progressBar = document.querySelector('.playbackcontrol-rate-span');
      this.frame_idx ++
      this.socket.send(JSON.stringify(this.frameList[this.frame_idx - 1]))
      progressBar.style.width = `${this.frame_idx * this.step}px`;
    },
    cutVideoStart(){
      if(this.isStart){
        this.isStart = false
        this.pause()
        let progressBar = document.querySelector('.playbackcontrol-rate-span');
        console.log(this.frame_idx,progressBar.style.width)
      }else{
        this.isStart = true
        this.start()

      }
    },
    start(){
      let ProgressWidth = document.querySelector('.Progress').offsetWidth;
      let progressBar = document.querySelector('.playbackcontrol-rate-span');
      let countFrame = this.countFrame;
      this.step = ProgressWidth / countFrame;
      for(let i=0;i<countFrame;i++){
        setTimeout(()=>{
          progressBar.style.width = `${i * this.step}px`;
        },1000);
      }
      let i = this.frame_idx;
      this.timer = setInterval(()=>{
        i ++;
        if(i < countFrame){
          progressBar.style.width = `${i * this.step}px`;
          this.frame_idx = i
          this.socket.send(JSON.stringify(this.frameList[this.frame_idx - 1]))
        }else if(i == countFrame){
          progressBar.style.width = `${i * this.step}px`;
          this.frame_idx = i
          this.socket.send(JSON.stringify(this.frameList[this.frame_idx - 1]))
          this.isStart = false
          clearTimeout(this.timer);
          this.timer = null;
        }
      },100)
      // windows
      function onWindowResize() {
        let ProgressWidth = document.querySelector('.Progress').offsetWidth;
        this.step = ProgressWidth / countFrame;
      }
      window.onresize = onWindowResize;
    },
    pause(){
      clearTimeout(this.timer);
      this.timer = null;
    },
    progressMove(e){
      this.offsetX = e.offsetX;
      let info =  document.querySelector('.playbackcontrol-rate-info')
      info.style.left = `${e.offsetX}px`;
      info.style.top = `${-25}px`;
      this.moveFrame = parseInt(e.offsetX / this.step)
      $('.playbackcontrol-rate-info').show()
      if(this.isDown){
        let progressBar = document.querySelector('.playbackcontrol-rate-span');
        progressBar.style.width = `${this.offsetX}px`;
      }
    },
    progressMouseleave(){
      let info =  document.querySelector('.playbackcontrol-rate-info')
      info.style.left = `${10000}px`;
      info.style.top = `${-10000}px`;
      $('.playbackcontrol-rate-info').hide()
    },
    setProgressPosDown(){
      this.isDown = true;
      let progressBar = document.querySelector('.playbackcontrol-rate-span');
      this.frame_idx = this.moveFrame
      progressBar.style.width = `${this.offsetX}px`;
      this.socket.send(JSON.stringify(this.frameList[this.frame_idx - 1]))
    },
    setProgressPosUp(){
      this.isDown = false;
    },
    setProgressPosMouseleave(){
      this.setProgressPosUp();
    },
    showPlaySpeed(){
      if(this.is_playSpeeds_ul){
        $('.playSpeeds_ul').hide()
        this.is_playSpeeds_ul = false;
      }else{
        $('.playSpeeds_ul').show()
        this.is_playSpeeds_ul = true;
      }
    },
    setPlaySpeed(item){
      this.playSpeed = item;
      $('.playSpeeds_ul').hide()
      this.is_playSpeeds_ul = false;
    },
    formatDate (d) {
      var now = new Date(parseFloat(d));
      var year=now.getFullYear();
      var month=now.getMonth()+1;
      var date=now.getDate();
      if (month >= 1 && month <= 9) {
      month = "0" + month;
      }
      if (date >= 0 && date <= 9) {
      date = "0" + date;
      }
      var hour=now.getHours();
      var minute=now.getMinutes();
      var second=now.getSeconds();
      var milliseconds=now.getMilliseconds()
      if (hour >= 1 && hour <= 9) {
      hour = "0" + hour;
      }
      if (minute >= 0 && minute <= 9) {
      minute = "0" + minute;
      }
      if (second >= 0 && second <= 9) {
      second = "0" + second;
      }
      if(milliseconds<10){
        milliseconds = "00" + milliseconds;
      }else if(milliseconds>=10 && milliseconds<100){
        milliseconds = "0" + milliseconds;
      }
      return year+"-"+month+"-"+date+" "+hour+":"+minute+":"+second+":"+milliseconds;
    }
  }
}
</script>

<style lang="scss">
@keyframes ball {
  0% { transform: rotate(90deg) scale(1.2) ;}
  25% { transform: rotate(90deg) scale(1.5) ;}
}

#videoBar{
  width: 100%;
  height: 39px;
  margin-top: 10px;
  padding: 0 10px;
  background: #08080A;
  border-top:1px solid #000000;
  box-sizing: border-box;
  .timeLine{
    width: 100%;
    height: 39px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #ffffff;
    font-size: 12px;
    .playbackcontrol{
      flex: 1;
      height: 25px;
      margin:0 7px;
      position: relative;
      cursor:pointer;
      .Progress{
        position: absolute;
        width: 100%;
        height: 4px;
        top: calc((25px - 4px) / 2);
        left: 0;
        background: #55555c;
        display: flex;
        border-radius: 5px;
        .playbackcontrol-rate-span{
          width: 0px;
          height: 4px;
          background:rgb(241, 155, 105);
          border-radius: 5px;
          position: relative;
          .logo-icon{
            width: 15px;
            height: 15px;
            position: absolute;
            right: -5px;
            top: -5px;
            display: none;
            pointer-events: none;
          }
        }
        .playbackcontrol-rate-info{
          position: absolute;
          display: none;
          top:-25px;
          left: -1000px;
        }
      }
    }
    .playbackcontrol:hover{
      .playbackcontrol-rate-span{
        background:rgb(252, 137, 6);
        .logo-icon{
          display: block;
          animation: ball .7s;
          animation-name: ball;
        } 
      }
    }
    .speed_button{
      margin-left: 15px;
      width: 60px;
      position: relative;
      .speed{
        padding: 3px 0px;
        border-radius: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba($color: #dddbdb, $alpha: .2);
      }
      .speed:hover{
        background: rgba($color: #dddbdb, $alpha: .3);
        cursor:pointer;
      }
      .playSpeeds_ul{
        position: absolute;
        bottom: 25px;
        left:0;
        background: rgba($color: #dddbdb, $alpha: .2);
        padding: 3px 0;
        border-radius: 3px;
        display: none;
        li{
          list-style: none;
          padding: 3px 15px;
        }
        li:hover{
          background: rgba($color: #dddbdb, $alpha: .3);
          cursor:pointer;
        }
      }
    }
    .control_progress{
      display: flex;
      margin-left: 10px;
    }
  }
}
</style>