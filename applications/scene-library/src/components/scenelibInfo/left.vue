<template>
  <div id="scenelibInfo-left">
    <div class="dataInfo">
      <div class="dataName">
        {{sceneInfo.id}}
      </div>
      <div class="dataTime">
        <svg-icon icon-class="dateTime" class="dateTime" style="width:15px;height:15px"/>
        {{ formatter(sceneInfo.created,"yyyy-MM-dd hh:mm:ss") }}
      </div>
      <div class="dataPathAndSize">
        <svg-icon icon-class="timeLine" class="timeLine" style="width:212px;"/>
        <svg-icon icon-class="box" class="box" style="width:71px;height: 20px;"/>
      </div>
      <div class="sceneTime-container">
        <div class="sceneTime">
          <div class="start sceneTime-item">
            <svg-icon icon-class="start" class="start" style="width:16px;height: 16px;"/>
            {{ format(sceneInfo.scene_play_starttime) }}
          </div>
          <div class="end sceneTime-item">
            <svg-icon icon-class="end" class="end" style="width:16px;height: 16px;"/>
            {{ format(sceneInfo.dataset_play_endtime) }}
          </div>
        </div>
      </div>
      
      <!-- <tagsVue :icons="icons" style="margin:29px 0px"/> -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  sceneInfo: {
    type: Object,
    required: true
  }
})

const sceneInfo = ref(props.sceneInfo)

function formatter(thistime, fmt) {
  if (!thistime) return '--'
  const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
  let $this = new Date(thistime)
  let o = {
    'M+': $this[`get${isUTC}Month`]() + 1,
    'd+': $this[`get${isUTC}Date`](),
    'h+': $this[`get${isUTC}Hours`](),
    'm+': $this[`get${isUTC}Minutes`](),
    's+': $this[`get${isUTC}Seconds`](),
    'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
    'S': $this[`get${isUTC}Milliseconds`]()
  }
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
  }
  for (var k in o) {
    if (new RegExp('(' + k + ')').test(fmt)) {
      fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
    }
  }
  return fmt
}

function format(seconds) {
  let hour = Math.floor(seconds / 3600) >= 10 ? Math.floor(seconds / 3600) : '0' + Math.floor(seconds / 3600);
  seconds -= 3600 * hour;
  let min = Math.floor(seconds / 60) >= 10 ? Math.floor(seconds / 60) : '0' + Math.floor(seconds / 60);
  seconds -= 60 * min;
  let sec = seconds >= 10 ? seconds : '0' + seconds;
  return hour + ':' + min + ':' + sec;
}

</script>

<style lang="scss">
#scenelibInfo-left{
  width: 280px;
  padding: 24px 0px;
  padding-right: 24px;
  .dataInfo{
    .dataName{
      /* Header/text-2xl/CN-Medium */

      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 600;
      font-size: 24px;
      line-height: 32px;
      /* identical to box height, or 133% */


      /* 01 Netural/N700 */

      color: #2D2F39;
    }
    .dataTime{
      margin-top: 4px;
      /* General/text-md/CN-Regular */

      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 22px;
      /* identical to box height, or 157% */


      /* 01 Netural/N300 */

      color: #8D91A5;
    }
    .dataPathAndSize{
      margin-top: 8px;
      font-family: 'Noto Sans SC';
      font-style: normal;
      font-weight: 400;
      font-size: 12px;
      line-height: 20px;

      position: relative;
      .box{
        position: absolute;
        left: 22px;
        top: 0;
      }

      /* identical to box height, or 167% */


      /* 01 Netural/N500 */

      color: #5A5E72;
    }
    .setView{
      margin-top: 49px;
      .video_show{
        display: flex;
        justify-content: space-between;
        margin-bottom: 18px;
        .video_show_label{
          /* General/text-md/CN-Medium */

          font-family: 'PingFang SC';
          font-style: normal;
          font-weight: 600;
          font-size: 14px;
          line-height: 22px;
          /* identical to box height, or 157% */

          display: flex;
          align-items: center;

          /* 01 Netural/N700 */

          color: #2D2F39;
        }
        .video_show_btn{
          /* Small/text-sm/CN-Regular */

          font-family: 'PingFang SC';
          font-style: normal;
          font-weight: 400;
          font-size: 12px;
          line-height: 20px;
          /* identical to box height, or 167% */

          display: flex;
          align-items: center;
          text-align: right;

          /* 02 Brand/P400 */

          color: #FF7900;
        }
      }

      .setView-Item{
        display: flex;
        justify-content: space-between;
        margin-bottom: 18px;
        .setView-Item-label{
          /* General/text-md/CN-Regular */

          font-family: 'PingFang SC';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          /* identical to box height, or 157% */

          display: flex;
          align-items: center;

          /* 01 Netural/N700 */

          color: #2D2F39;
        }
      }
    }
    .sceneTime-container{
      font-family: PingFang SC;
      color: #5A5E72;
      font-size: 12px;
      font-weight: 400;
      .sceneTime{
        display: flex;
        .sceneTime-item{
          display: flex;
        }
      }
    }
  }
}
</style>