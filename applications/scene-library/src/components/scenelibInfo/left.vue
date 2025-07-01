<template>
  <div id="scenelibInfo-left">
    <div class="dataInfo">
      <div class="dataName">
        <el-tooltip class="item"  :key="index" effect="dark" :content="filterTags(sceneInfo.tag) ? filterTags(sceneInfo.tag).name : '--'" placement="top">
          <span v-if="filterTags(sceneInfo.tag)?.sub =='custom'">
              <div class="tagclass" :style="{background:filterTags(sceneInfo.tag)?.color }">{{ filterTags(sceneInfo.tag).name }}</div>
          </span>
            <img v-else
              class="tag-icon scene-name-tag-icon"
              :src="`/${filterTags(sceneInfo.tag)?.pattern}`" 
              alt="">
        </el-tooltip>
        <span v-if="filterTags(sceneInfo.tag)?.sub !=='custom'">{{ filterTags(sceneInfo.tag) ? filterTags(sceneInfo.tag).name : '--' }}</span>
      </div>
      <div class="dataTime">
        <svg-icon icon-class="dateTime" class="dateTime" style="width:15px;height:15px"/>
        {{ formatter(sceneInfo.created,"yyyy-MM-dd hh:mm:ss") }}
      </div>

      <div class="dataPathAndSize">
        <div class="timeLine-backgorund">
          <div class="timeLine-left"></div>
          <svg-icon icon-class="timeLine" class="timeLine"/>
          <div class="timeLine-right"></div>
        </div>
        <div class="box" :style="{width: sceneTimeLineWidth + 'px', left: sceneTimeLineLeftWidth + 'px'}"></div>
        <!-- <svg-icon icon-class="box" class="box" 
          :style="{width: sceneTimeLineWidth}"/> -->
      </div>

      <div class="sceneTime-container">
        <div class="sceneTime">
          <div class="start sceneTime-item">
            <svg-icon icon-class="start" class="start" style="width:16px;height: 16px;"/>
            {{ format(sceneInfo.scene_play_starttime) }}
          </div>
          <div class="end sceneTime-item">
            <svg-icon icon-class="end" class="end" style="width:16px;height: 16px;"/>
            {{ format(sceneInfo.scene_play_endtime) }}
          </div>
        </div>

        <el-button type="info" @click="opentimeLineModalBox" :class="opentimeLine?'el-button-click':''" plain>
          <svg-icon :icon-class="opentimeLine?'timeLineBtn-left-click':'timeLineBtn-left'" class="timeLineBtn-left" style="width:16px;height: 16px;"/>
           {{$t(`sceneLib['时间轴']`)}}
          <svg-icon :icon-class="opentimeLine?'timeLineBthClick':'timeLineBthNotclick'" class="timeLineBtn-right" style="width:8px;height: 8px;"/>
        </el-button>

      </div>
      
      <tagsVue :icons="filterTagsArray(sceneInfo.datasettags)" style="margin:29px 0px"/>
      <div class="chart-imgs">
        <div v-for="(item, index) in sceneInfo.images" :key="index">
          <div class="chart-imgs-item" v-if="item.url">
            <div class="title">{{ getImageTitle(item) }}</div>
            <img 
              class="chart-item-img"
              style=""
              :src="item.url" 
              alt="">
          </div>
        </div>
      </div>
      <div class="btns">
        <el-popover :visible="envvisible" placement="top" :width="224">
          <div class="btns-popover">
            <!-- <div class="popover-export-btn" @click="env_click('esmini-app_mac_catalina')">
              <div>mac</div>
              <svg-icon v-if="isExportOpenxIng" icon-class="loading_1" class="loading_1" style="width: 18px; height: 18px;margin-right:4px"/>
              <el-icon v-else style="width: 24px; height: 24px;" ><Download /></el-icon>
            </div> -->
            <!-- <div class="popover-export-btn" @click="env_click('esmini-app_ubuntu')">
              <div>ubuntu</div>
              <svg-icon v-if="isExportOpenxIng" icon-class="loading_1" class="loading_1" style="width: 18px; height: 18px;margin-right:4px"/>
              <el-icon v-else style="width: 24px; height: 24px;" ><Download /></el-icon>
            </div> -->
            <div class="popover-export-btn" @click="env_click('esmini-app_win')">
              <div>windows</div>
              <svg-icon v-if="isExportOpenxIng" icon-class="loading_1" class="loading_1" style="width: 18px; height: 18px;margin-right:4px"/>
              <el-icon v-else style="width: 24px; height: 24px;" ><Download /></el-icon>
            </div>
          </div>
          
          <template #reference>
            <el-button @click="envvisible = !envvisible">
              Export Environment<el-icon style="width: 24px; height: 24px;"><Download /></el-icon>
            </el-button>
          </template>
        </el-popover>


        <el-popover :visible="visible" placement="top" :width="224">
          <div class="btns-popover">
            <!-- <div class="popover-export-btn" @click="ExportScene_click">
              <div>{{$t(`sceneLib['场景数据']`)}}</div>
              <svg-icon v-if="exportStatus=='running'" icon-class="loading_1" class="loading_1" style="width: 18px; height: 18px;margin-right:4px"/>
              <el-icon v-else style="width: 24px; height: 24px;"><Download /></el-icon>
            </div> -->
            <div class="popover-export-btn" @click="Openx_click">
              <div>Openx</div>
              <svg-icon v-if="isExportOpenxIng" icon-class="loading_1" class="loading_1" style="width: 18px; height: 18px;margin-right:4px"/>
              <el-icon v-else style="width: 24px; height: 24px;" ><Download /></el-icon>
            </div>
            <!-- <div class="popover-export-btn" @click="env_click">
              <div>环境导出</div>
              <svg-icon v-if="isExportOpenxIng" icon-class="loading_1" class="loading_1" style="width: 18px; height: 18px;margin-right:4px"/>
              <el-icon v-else style="width: 24px; height: 24px;" ><Download /></el-icon>
            </div> -->
          </div>
          
          <template #reference>
            <el-button @click="visible = !visible">{{$t(`sceneLib['导出']`)}}<el-icon style="width: 24px; height: 24px;"><Download /></el-icon></el-button>
          </template>
        </el-popover>
      </div>
      

    </div>
    <el-dialog v-model="dialogTableVisible" :title="sceneInfo.datasetname" 
      :before-close="handleClose" :width="1000" :height="484" :modal="false">
      <d3MosaicChart :sceneInfo="sceneInfo"/>
    </el-dialog>
  </div>
</template>
<script setup>
import { ref, getCurrentInstance } from 'vue'
import tagsVue from '../tags/tagsNew.vue'
import d3MosaicChart from "@/components/d3MosaicChart/index.vue"
import { Download,  } from '@element-plus/icons-vue'
import { contactMessageBox } from "@/utils/messageBox"
import { func_get_scenes_export, func_create_scenes_export, func_get_scenes_openx_export } from '@/api/scene'
import { findItem } from '@/api/jsonApi'
import axios from "axios"
import jsCookie from 'js-cookie'

const { proxy } = getCurrentInstance()

const dialogTableVisible = ref(false)
const visible = ref(false)
const envvisible = ref(false)
const sceneTimeLineWidth = ref(0)
const sceneTimeLineLeftWidth = ref(0)

const getImageTitle = (item) => {
  // const type = item.type
  // const data = {
  //   TjtDist_EgoObj: "轨迹图",
  //   SpdDist_EgoObj: "速度图",
  //   Relpos_EgoObj: "相对位置图"
  // }
  // return data[type] ? data[type] : type
  return item.title ? item.title : item.type
}

const getTimelineChart = () => {
  const dataset_play_endtime = props.sceneInfo.dataset_play_endtime
  const scale = 240 / dataset_play_endtime // 比例尺
  const scene_play_time = props.sceneInfo.scene_play_endtime - props.sceneInfo.scene_play_starttime
  const scene_play_time_width = scene_play_time * scale //当前场景图上width
  sceneTimeLineWidth.value = scene_play_time_width
  const scene_play_left_width = props.sceneInfo.scene_play_starttime * scale
  sceneTimeLineLeftWidth.value = scene_play_left_width + 4 // 当前场景图上位置
}

getTimelineChart()

const props = defineProps({
  sceneInfo: {
    type: Object,
    required: true
  },
  iconsall: Array,
})

const filterTags = (tag) => {
  let iconsall = props.iconsall
  for(let j=0;j<iconsall.length;j++){
    if(iconsall[j].id == tag){  
      return iconsall[j]
    }else{
      // console.log(iconsall[j].name,tag,'对比');
    }

  }
}

const filterTagsArray = (tags) => {
  let tagsArr = []
  let iconsall = props.iconsall
  for(let i=0;i<tags.length;i++){
    for(let j=0;j<iconsall.length;j++){
      if(iconsall[j].id == tags[i]){
        tagsArr.push(iconsall[j])
      }
    }
  }
  return tagsArr;
}

const Openx_click = () => {
  let params = {scene: props.sceneInfo.id}
  isExportOpenxIng.value = true
  func_get_scenes_openx_export(params).then(res=>{
    console.log("func_get_scenes_openx_export", res)
    downLoadFile(res.data.openx_url)
    isExportOpenxIng.value = false
  }).catch(err=>{
    console.log(err)
  })
}

const env_click = (filename) => {
  let url = `${window.location.protocol}//${window.location.host}/oss/esmini/${filename}.zip`
  downLoadFile(url)
}

// const Openscenario_click = () => {
//   contactMessageBox((err)=>{console.log(err)})
// }


const ExportScene_click = () => {  
  if(exportStatus.value != 'running'){
    func_scene_export()
  }
  console.log('its running')
}

const handleClose = () => {
  opentimeLine.value = false
  dialogTableVisible.value = false
}

const sceneInfo = ref(props.sceneInfo)
const opentimeLine = ref(false)
const exportStatus = ref('')
const isExportOpenxIng = ref(false)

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

function opentimeLineModalBox() {
  if (opentimeLine.value){
    opentimeLine.value = false
    dialogTableVisible.value = false
  } else{
    opentimeLine.value = true
    dialogTableVisible.value = true
  }
}

function func_scene_export() {
  let params = {scene: props.sceneInfo.id}
  proxy.$api['findItem']('scenes', props.sceneInfo.id).then(res=>{
    exportStatus.value = res.attributes.exportstatus
    if (exportStatus.value == "running"){
      getListRefresh()
    } else if (exportStatus.value == "success"){
      downLoadFile(res.attributes.exportpath)
    } else if(exportStatus.value == "failed"){
      // TODO: 第一次是failed，去调broker-shell
      console.log("status:failed")
    } else{
      // 没有状态的逻辑
      // func_create_scenes_export(params)
      brokerShell(params)
      exportStatus.value = "running"
      getListRefresh()
    }
  })
}

function brokerShell(params) {
  const headers = {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Authorization": jsCookie.get('Token'),
      'Ce-Id': params.scene, 
      'Ce-Specversion': '0.3', 
      'Ce-Type': `${window.server.client_name}.event-handle-scenes-split`, 
      'Ce-Source': window.server.client_name, 
      'Content-Type': ' application/json'
    }
    const data = {"scene_id": params.scene}
  axios.post('http://kafka-broker-ingress.knative-eventing.10.86.14.200.nip.io/shell/broker-shell', data, {
      headers: headers
    }).then((res) => {
      console.log('broker-shell', res)
    }).catch(err => {
      const { response: { data: { errorMessage } } } = err
    })
}


function downLoadFile (url){
  console.log('downLoadFile', url)
  window.open(url)
}

function getListRefresh() {
  //延时刷新
  window.setTimeoutID =  setTimeout(() => {
    let params = {scene: props.sceneInfo.id}
    proxy.$api['findItem']('scenes', props.sceneInfo.id).then(res=>{
    // func_get_scenes_export(params).then(res => {
      exportStatus.value = res.attributes.exportstatus
      if (exportStatus.value === "running") {
        getListRefresh()
      } else if (exportStatus.value === "success") {
        downLoadFile(res.attributes.exportpath)
        // 更新完毕清除
        clearTime()
      } else {
        clearTime()
      }
    }).catch(err => {
      console.log('创建报告失败')
    })
  }, 10000);
  }
// 销毁计时器
function clearTime(){
  window.clearTimeout(window.setTimeoutID);
  window.setTimeoutID = null
}

</script>

<style lang="scss">
.el-popper__arrow::before {
  width: 0 !important;
}
.btns-popover {
  display: flex;
  flex-direction: column;
}
.popover-export-btn {
  height: 48px;
  display: flex;
  align-items: center;
  cursor: pointer;
  justify-content: space-between;
  color: #FF7900;
}
#scenelibInfo-left{
  width: 280px;
  min-width: 280px;
  padding-top: 24px;
  padding-right: 24px;
  margin-right: 24px;
  overflow: auto;
  height: 100%;
  .el-dialog {
    --el-dialog-bg-color: rgba(29,29,31,0.52);
    backdrop-filter: saturate(180%) blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    .el-dialog__title {
      color: #fff;
    }
    .el-dialog__headerbtn {
      .el-icon svg {
        color: #fff;
      }
    }
    .el-dialog__body {
      padding-top: 0;
      padding-bottom: 10px;
    }
  }
  .dataInfo{
    .chart-imgs {
      margin-bottom: 60px;
    }
    
    .chart-imgs-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-bottom: 20px;

      .chart-item-img {
        width: 260px;
        height: auto;
        min-height: 120px;
        margin-bottom: 16px;
      }

      .title {
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 22px;
      }
    }

    .btns {
      width: 276px;
      height: 180px;
      background: #fff;
      position: absolute;
      bottom: 0px;
      .el-tooltip__trigger {
        margin-top: 20px;
        width: 258px;
        height: 40px;
        background: #FFF1E5;
        color: #FF7900;
        border: none;
        margin-left: 0;
      }
      .exp-btn {
        margin: 20px 0;
        width: 258px;
        /* height: 40px; */
        background: #FFF1E5;
        color: #FF7900;
        border: none;
      }
    }

    .dataName{
      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 600;
      font-size: 24px;
      line-height: 32px;
      display: flex;
      align-items: center;
      color: #2D2F39;
      
      .scene-name-tag-icon {
        width: 24px; 
        height: 24px; 
        margin-right: 10px;
      }
    }
    .dataTime{
      margin-top: 4px;
      /* General/text-md/CN-Regular */

      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 22px;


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
        left: 0px;
        top: -27px;
        opacity: 0.6;
        height: 18px;
        background: rgba(255, 121, 0, 0.12);
        border: 1px solid #FF7900;
      }
      .timeLine-backgorund{
        width: 100%;
        background: #F9F9FB;
        display: flex;
        border-radius: 2px;
        overflow: hidden;
        align-items: center;
        margin-bottom: 8px;
        .timeLine-left,.timeLine-right{
          background: #E1E3EB;
          width: 4px;
          height: 18px;
        }
        .timeLine{
          // width: 100%;
          width: 240px;
          min-width: 240px;
        }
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
      display: flex;
      justify-content: space-between;
      .sceneTime{
        display: flex;
        .sceneTime-item{
          display: flex;
          line-height: 20px;
          align-items: center;
        }
        .end{
          margin-left: 4px;
        }
      }
      .el-button{
        padding: 4px!important;
        color: #5A5E72;
      }

      .el-button-click{
        padding: 4px!important;
        color: #FF7900!important;
        background: #FFF1E5;
        border-color: #FFF1E5;
      }

      .el-button--info.is-plain:hover, .el-button--info.is-plain:focus{
        background: #FFF1E5;
        border-color: #FFF1E5;        
      }

      .timeLineBtn-left{
        margin-right: 4px;
      }
      .timeLineBtn-right{
        margin-left: 4px;
      }
    }
  }
}
.tagclass{
    min-width: 40px;
    height: 40px;
    min-height: 40px;
    line-height: 40px;
    border-radius: 5px;
    min-width: 32px;
    height: 100%;
    display: flex;
    padding-left: 4px;
    padding-right: 4px;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 500;
    color: #ffffff;
}

</style>