<!-- 此页面为场景详情和场景搜索结果详情页 复用的页面 两个地址都指向此文件 -->
<template>
  <div id="scenceDetail">
    <div id="Detail_container">
      <div class="scenceDetail-header">
        <span></span>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <!-- 复用场景详情页 标题切换 -->
            <span style="color:#ffffff" v-if="!(this.urlParams && this.urlParams.trip_id)">
              {{$t('sceanrioBank.SceneInfo')}}
            </span>
            <span style="color:#ffffff" v-else>

              {{this.$store.getters.language === 'zh'?'场景搜索结果详情页':'Scene search results details page'}}
            </span>
          </el-breadcrumb-item>
        </el-breadcrumb>
        <div>
          <!-- 下载按钮  场景搜索详情页隐藏 场景详情页显示-->
          <svg-icon :icon-class="isloading? 'loading':'download'" v-if="!(this.urlParams && this.urlParams.trip_id)" @click="exportdetail"
            style="font-size:14px;margin-right:7px;color:#ffffff" />

          <svg-icon :icon-class="isFullscreen?'exit-fullscreen':'fullscreen'" @click="click"
            style="font-size:14px;color:#ffffff" />
        </div>
      </div>
      <el-card class="box-card" style="margin-top:40px">
        <div slot="header" class="clearfix" v-if="!(this.urlParams && this.urlParams.trip_id)">
          <span>{{$t('sceanrioBank.scenario_display_list')}}</span>
          <span class="isExamineClass" v-if="!urlParams.isExamine">
            <el-button type="primary" @click="downLoadOpenDrive" size="mini"><a href="/downloadOpenx/e6mini.xodr"
                download="e6mini.xodr">{{$t('new.download')}}OpenDrive</a> </el-button>
            <el-button type="primary" @click="downLoadOpenScenario" size="mini"><a
                href="/downloadOpenx/cut-in_sumo.xosc" download="cut-in_sumo.xosc">{{$t('new.download')}}OpenScenario</a></el-button>
          </span>
        </div>
        <el-table :data="tableData" border style="width: 100%" :header-cell-style="{background:'#7fa077',color:'#606266'}">
          <el-table-column prop="label" :label="$t('sceanrioBank.scenarioDisplay')" width="140">
          </el-table-column>
          <el-table-column prop="value" :label="$t('sceanrioBank.value')">
          </el-table-column>
        </el-table>
        <span class="isExamineClass" v-if="urlParams.isExamine">
          <!-- 审核状态: -->
          {{$t('new.Review_the_status')}}
          <el-select v-model="isExamine" size="mini"  style="width:100px">
            <el-option v-for="(item,index) in ExamineArr" :key="index" :label="$store.getters.language === 'zh'?item.label:item.type" :value="item.type">
            </el-option>
          </el-select>
          <el-button v-if="isChange" @click="updateNewStatus" size="mini" type="danger">
            <!-- 更新状态 -->
            {{$t('new.Update_the_status')}}
          </el-button>
        </span>
      </el-card>

      <div class="container">
        <el-card class="box-card">
          <!-- 终止同步 -->
          <!-- 视频同步 -->
          <el-switch style="display: block;margin:10px" v-model="isStop" active-color="#13ce66" inactive-color="#ff4949"
            :active-text="$t('new.VideoSynchronization')" :inactive-text="$t('new.stopSynchronous')">
          </el-switch>
          <div class="Video_info">
            <div class="video_box">
              <!-- 雷达 -->
              <video-player class="video-player vjs-custom-skin" ref="videoPlayer" v-if="isvideoShow"
                :playsinline="true" :options="playerOptions" @play="onPlayerPlay($event)" @pause="onPlayerPause($event)"
                @ended="onPlayerEnded($event)" @waiting="onPlayerWaiting($event)" @playing="onPlayerPlaying($event)"
                @loadeddata="onPlayerLoadeddata($event)" @timeupdate="onPlayerTimeupdate($event)"
                @canplay="onPlayerCanplay($event)" @canplaythrough="onPlayerCanplaythrough($event)"
                @statechanged="playerStateChanged($event)" @ready="playerReadied">
              </video-player>
            </div>
          </div>
        </el-card>
        <el-card class="box-card" style="margin-top:5px">
          <div class="info_box">
            <div class="camera_box">
              <div class="camera_box_btns">
                <button :class="camera_index == 1?'active':'camera_box_btns_item'"
                  @click="cutamera(1)">{{$t('sceanrioBank.front_camera')}}</button>
                <!-- <button :class="camera_index == 2?'active':'camera_box_btns_item'" @click="cutamera(2)">后置摄像头</button> -->
              </div>
            </div>
          </div>
          <!-- 前置摄像头 -->
          <camera :sceneInfo="sceneInfo" :playtimes="playtimes" :gklog="gklog" :isStop="isStop" :endTimes="endTimes"
            v-if="isvideoShow" :camera_index="camera_index" />
        </el-card>

        <el-card class="box-card" style="margin-top:5px;" v-if="!(this.urlParams && this.urlParams.trip_id)">
          <div class="Speed_and_path">
            <el-card class="box-card" style="margin-bottom:5px">
              <div slot="header" class="clearfix">
                <span>{{$t('sceanrioBank.triggerTime')}}</span>
              </div>
              <div class="is_trigger">
                <div class="block">
                  <el-image :src="is_trigger_img" fit="contain" @error="hideErrorImage(index)"    v-if="notErrorImage&&is_trigger_img">
                    <div slot="error" class="image-slot">
                      <i class="el-icon-picture-outline"></i>
                      <!--  未找到触发时间截图-->
                      {{$t('new.Load_failed')}}

                    </div>
                  </el-image>
                  <div class="map_url_is_null" v-else>
                    {{$t('new.Load_failed')}}
                  </div>


                </div>
              </div>
            </el-card>
<!--
            <div class="item_img">
              <el-card class="box-card" style="margin-bottom:5px">
                <div slot="header" class="clearfix">
                  <span>{{$t('sceanrioBank.SpeedVsdistance')}}</span>
                </div>
                <div class="speed">
                  <div class="block">
                    <el-image :src="speed_img" fit="contain">
                      <div slot="error" class="image-slot">
                        <i class="el-icon-picture-outline"></i>加载失败
                      </div>
                    </el-image>
                  </div>
                </div>
              </el-card>

              <el-card class="box-card" style="margin-bottom:5px">
                <div slot="header" class="clearfix">
                  <span>{{$t('sceanrioBank.relativePosition')}}</span>
                </div>
                <div class="speed">
                  <div class="block">
                    <el-image :src="rel_pos_file" fit="contain">
                      <div slot="error" class="image-slot">
                        <i class="el-icon-picture-outline"></i>加载失败
                      </div>
                    </el-image>
                  </div>
                </div>
              </el-card>

              <el-card class="box-card">
                <div slot="header" class="clearfix">
                  <span>{{$t('sceanrioBank.route')}}</span>
                </div>
                <div class="path">
                  <div class="block">
                    <el-image :src="path_img" fit="fill">
                      <div slot="error" class="image-slot">
                        <i class="el-icon-picture-outline"></i>加载失败
                      </div>
                    </el-image>
                  </div>
                </div>
              </el-card>
            </div> -->

            <renderImgVue :sceneInfo="sceneInfo" v-if="isSceneInfo"/>

          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
import { sceneid_scene_info, sceneid_scene_info_detail, review_scene ,scene_video,sceneid_scene_info_details } from '@/api/scenario'
import CsvExportor from 'csv-exportor'
import camera from './camera.vue'
import screenfull from 'screenfull'
import renderImgVue from './image/renderImg.vue'
import { message } from 'statuses'
export default {
  components:{
    camera , renderImgVue
  },
  data(){
    return{
      notErrorImage:true,
      isloading:false,
      isSceneInfo:false,
      sceneInfo:{},
      isvideoShow:false,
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
      gklog:'',//当 前的播放进度
      iSvideo:false,
      is_trigger_img:'',
      speed_img:'',
      path_img:'',
      rel_pos_file:'',
      tableData:[],
      isFullscreen: false,
      camera_index:1,
      ExamineArr:[ //'RIGHT','WRONG','FLAW'
        {
          type:'RIGHT',
          label:"正确"
        },
        {
          type:'WRONG',
          label:"错误"
        },
        {
          type:'FLAW',
          label:"瑕疵"
        }
      ],
      isExamine:'',
      isChange:false,
      index:0,
      isStop:true,
      urlParams:null,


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
    isExamine(newVal){
      this.index ++
      if(this.index >1){
        this.isChange = true
      }
    }
	},
  created(){
    let self = this
    this.urlParams = JSON.parse(this.$Base64.decode(this.$route.params.id))
    console.log(this.urlParams,'this.urlParams');
    //以下代为码场景搜索打开详情跳转相关内容 场景详情页 场景搜索和场景库复用-----------
    if (this.urlParams && this.urlParams.trip_id) {//trip_id存在代表是来自场景搜索
      this.sceneDetailPageFromSearch() //显示场景详情页 来自场景搜素
      return //与后续代码互斥 后续代码为场景库相关
    }
    //以上代码为场景搜索打开详情跳转相关内容-------------------


    // 以下为场景库详情页相关
    if(this.urlParams.isExamine == 'NO'){
      this.isExamine =  this.$store.getters.language === 'zh'?'未审核':'unreview'
    }else{
      this.isExamine = this.urlParams.isExamine
    }
    self.$nextTick(()=>{
      self.init()
      sceneid_scene_info(self.urlParams.scene_id).then(res=>{
        self.sceneInfo = res.message[0]
        self.sceneInfo.video_end = self.sceneInfo.video_end + 5
        self.sceneInfo.video_start = self.sceneInfo.video_start - 5
        self.playerOptions.sources[0].src = self.sceneInfo.video_file
        self.isvideoShow = true
        self.is_trigger_img = self.sceneInfo.TriggerTime_file
        self.speed_img = self.sceneInfo.speed_file
        self.path_img = self.sceneInfo.Trajectory_file
        self.rel_pos_file = self.sceneInfo.rel_pos_file



        for(let item in self.sceneInfo){
          if(item !== 'speed_file' && item !== 'Trajectory_file' && item !== 'TriggerTime_file' && item !== 'video_file'){
            if(item == 'scene_id'){
              self.tableData.push({label:this.$t('sceanrioBank.scenarioId'),value:self.sceneInfo[item]})
            }else if(item == 'start_time'){
              self.tableData.push({label:this.$t('sceanrioBank.scenarioStartTime'),value:self.formatterStart(self.sceneInfo[item],"yyyy-MM-dd hh:mm:ss")})
            }else if(item == 'trigger_relative_time'){//
              // self.tableData.push({label:this.$t('sceanrioBank.triggerTime_absolute'),value:self.sceneInfo[item]})
            }else if(item == 'duration_s'){
              self.tableData.push({label:this.$t('sceanrioBank.duration'),value:self.sceneInfo[item]})
            }else if(item == 'code_name'){
              if (this.$store.getters.language === 'zh') {
                self.tableData.push({label:this.$t('sceanrioBank.MainscenarioType'),value:self.sceneInfo.scene_type})
                self.tableData.push({label:this.$t('sceanrioBank.Sub_scenario_type'),value:self.sceneInfo.assist_scene_type.join('，')})
                self.tableData.push({label:this.$t('sceanrioBank.MainObjectType'),value:self.sceneInfo.obj_type})
                self.tableData.push({label:this.$t('sceanrioBank.OthorObjectType'),value:self.sceneInfo.assist_obj_type.join(',')})

              }else{
                self.tableData.push({label:this.$t('sceanrioBank.MainscenarioType'),value:self.sceneInfo[item]})
                self.tableData.push({label:this.$t('sceanrioBank.Sub_scenario_type'),value:self.sceneInfo.assist_scene_type_en.join('，')})
                self.tableData.push({label:this.$t('sceanrioBank.MainObjectType'),value:self.sceneInfo.obj_type_en})
                self.tableData.push({label:this.$t('sceanrioBank.OthorObjectType'),value:self.sceneInfo.assist_obj_type_en.join('，')})
              }

            }else if(item == 'rel_obj_id'){
              self.tableData.push({label:'Obj ID',value:self.sceneInfo[item]})
            }else if(item == 'obj_class'){
              // self.tableData.push({label:this.$t('sceanrioBank.MainObjectType'),value:self.sceneInfo[item]})
            }else if(item == 'end_time'){//结束时间 触发时间
              self.tableData.push({label:this.$t('sceanrioBank.scenarioEndTime'),value:self.formatterEnd(self.sceneInfo[item],"yyyy-MM-dd hh:mm:ss")})
              self.tableData.push({label:this.$t('sceanrioBank.triggerTime_absolute'),value:self.formatterEnd(self.sceneInfo.trigger_time,"yyyy-MM-dd hh:mm:ss")})
            }
          }
        }

        this.isSceneInfo = true
      }).catch(err=>{
        this.$message({
          message:this.$store.getters.language == 'zh' ?err.error_message_cn||err.error_message:err.error_message,
          type: 'error'
        });

        console.log(err)
      })
    })
  },
  methods: {
    hideErrorImage(index){
      this.notErrorImage = false
    },
    // 搜索详情页---从场景搜索详情跳转来的
    sceneDetailPageFromSearch() {

      let self = this
      self.$nextTick(() => {
        self.init()


        for (let item in self.urlParams) {
          if (item !== 'speed_file' && item !== 'Trajectory_file' && item !== 'TriggerTime_file' && item !== 'video_file') {

            if (item == 'trip_id') {

            } else if (item == 'start_time') {//2
              self.tableData.push({ label: this.$t('sceanrioBank.scenarioStartTime'), value: self.urlParams.start_times })
            } else if (item == 'duration_s') {//4
              self.tableData.push({ label:this.$t('sceanrioBank.ResultsNum'), value: self.urlParams.result_id }) //1  结果序号
              self.tableData.push({ label:this.$t('sceanrioBank.duration_s'), value: self.urlParams.duration_s }) //时长（秒）
              self.tableData.push({ label:this.$t('sceanrioBank.distance_m'), value: self.urlParams.ego_drive_distance_m }) //里程（米）
              self.tableData.push({ label:this.$t('sceanrioBank.trigger_time'), value: self.urlParams.trigger_time }) //触发时间
              self.tableData.push({ label:this.$t('sceanrioBank.rel_obj_id'), value: self.urlParams.rel_obj_id }) //对象ID
              // 待
              //self.tableData.push({ label:this.$t('sceanrioBank.scenarioType'), value: self.urlParams.scece_type }) //场景类型
              //self.tableData.push({ label:this.$t('sceanrioBank.ObjectType'), value: self.urlParams.object_type }) //物体类型
            } else if (item == 'end_time') {//3
              self.tableData.push({ label: this.$t('sceanrioBank.scenarioEndTime'), value: self.urlParams.end_times })
            }
          }
        }

        sceneid_scene_info_details({
          trip_id: self.urlParams.trip_id,
          start_time: self.urlParams.start_time,
          end_time: self.urlParams.end_time,
          main_scene_tree_id: self.urlParams.main_scene_tree_id,
          rel_obj_id: self.urlParams.rel_obj_id
        }).then(res => {
          // self.urlParams = {...self.urlParams, ...res.message}


          if (this.$store.getters.language === 'zh') {
            self.tableData.push({ label: this.$t('sceanrioBank.MainscenarioType'), value: res.message.scene_type })
            self.tableData.push({ label: this.$t('sceanrioBank.Sub_scenario_type'), value: res.message.assist_scene_type.join('，') })
            self.tableData.push({ label: this.$t('sceanrioBank.MainObjectType'), value: res.message.obj_type })
            self.tableData.push({ label: this.$t('sceanrioBank.OthorObjectType'), value: res.message.assist_obj_type.join(',') })

          } else {
            self.tableData.push({ label: this.$t('sceanrioBank.MainscenarioType'), value: res.message.scene_type_en })
            self.tableData.push({ label: this.$t('sceanrioBank.Sub_scenario_type'), value: res.message.assist_scene_type_en.join('，') })
            self.tableData.push({ label: this.$t('sceanrioBank.MainObjectType'), value: res.message.obj_type_en })
            self.tableData.push({ label: this.$t('sceanrioBank.OthorObjectType'), value: res.message.assist_obj_type_en.join('，') })
          }


          console.log(res, '场景详情增量');
        }).catch(err => {
        })

        // this.urlParams.trip_id = '303' //测试数据-------------------------

        let start_time = new Date(this.urlParams.start_times).getTime() * 1000000 || '1637069115478266112'   //开始时间
        let end_time = new Date(this.urlParams.end_times).getTime() * 1000000 || '1637069295378266112'      //结束时间
        scene_video({ 'trip_id': this.urlParams.trip_id, 'start_time': start_time, "end_time": end_time }).then(res => {//trip_id=303&start_time=1637069115478266112&end_time=1637069295378266112
          console.log(res, 'res');


          self.playerOptions.sources[0].src = res.results.video.lidar_video //雷达
          // res.results.video.camera_video_front
          self.isvideoShow = true
          // self.is_trigger_img = res.results.video.lidar_video
          // self.speed_img = res.results.video.lidar_video
          // self.path_img = res.results.video.lidar_video
          // self.rel_pos_file = res.results.video.lidar_video
          self.sceneInfo.video_front = res.results.video.camera_video_front //传值给组件视频地址在组件

          self.sceneInfo.video_end = res.results.video.video_end + 5
          self.sceneInfo.video_start = res.results.video.video_start - 5

        }).catch(err => {
          console.log(err, 'err')
          if (err.error_message == "Not Found the video!") {
            this.$message({
              message: '没有找到对应视频',
              type: 'warning'
            });
            return
          }
          this.$message({
            message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
            type: 'warning'
          });
        })
      })



    },
    downLoadOpenDrive(){
    },
    downLoadOpenScenario(){

    },
    updateNewStatus(){
      review_scene({scene_id:this.urlParams.scene_id,review_status:this.isExamine}).then(res=>{
        if(res.message == '审核完成！'){
          // this.urlParams.isExamine = this.isExamine
          let params={
            scene_id:this.urlParams.scene_id,
            isExamine:this.isExamine
          }
          this.$router.replace({
            params:{
              id:this.$Base64.encode(JSON.stringify(params))
            }
          })
          this.isChange = false
          if (this.$store.getters.language === 'zh') {
            this.$message({
              message: '成功更新审核状态为 - ' + this.isExamine,
              type: 'success'
            });
          }else{
            this.$message({
              message: 'The audit status was successfully updated - ' + this.isExamine,
              type: 'success'
            });
          }



        }

      }).catch(err=>{
        console.log(err,'err')
      })
    },
    cutamera(index){
      if(index !== this.camera_index){
        this.camera_index = index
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
    formatterStart(thistime, fmt) {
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
    formatterEnd(thistime, fmt) {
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
    exportdetail(){
      let self = this;
      self.isloading = true

      if (this.urlParams.obj_id == null) {
        this.$message({
          // message: '警告哦，这是一条警告消息',

          message:this.$store.getters.language === 'zh'?('没有csv文件可以下载'):'There is no csv file to download',
          type: 'warning'
        });
        return
      }

      sceneid_scene_info_detail(self.urlParams.scene_id).then(res=>{
        let heads = ['obj_id', 'ts','obj_class',"speed","acc_value",'ego_lane_left_x','ego_lane_left_y','ego_lane_right_x','ego_lane_right_y','frame_id',
          'pos_x','pos_y','pos_z','height_cm','length_cm','line_distance2ego_cm','velocity_x','velocity_y','velocity_z','width_cm','yaw'
        ]  // csv表格的头部
        let csvData = []    // csv表格的内容
        let arrNew = res.message
        for(let i=0; i<arrNew.length; i++) {
          let obj = arrNew[i];    // 每行都是obj
          csvData.push({
            [heads[0]]: obj.obj_id,
            [heads[1]]: obj.ts,
            [heads[2]]: obj.obj_class,
            [heads[3]]: obj.speed,
            [heads[4]]: obj.acc_value,
            [heads[5]]: obj.ego_lane_left_x,
            [heads[6]]: obj.ego_lane_left_y,
            [heads[7]]: obj.ego_lane_right_x,
            [heads[8]]: obj.ego_lane_right_y,
            [heads[9]]: obj.frame_id,
            [heads[10]]: obj.pos_x,
            [heads[11]]: obj.pos_y,
            [heads[12]]: obj.pos_z,
            [heads[13]]: obj.height_cm,
            [heads[14]]: obj.length_cm,
            [heads[15]]: obj.line_distance2ego_cm,
            [heads[16]]: obj.velocity_x,
            [heads[17]]: obj.velocity_y,
            [heads[18]]: obj.velocity_z,
            [heads[19]]: obj.width_cm,
            [heads[20]]: obj.yaw,
          })
        }
        // 导出csv文件:
        CsvExportor.downloadCsv(
          csvData,
          { header: heads },
          'sceneid_'+self.urlParams.scene_id+'_objid_'+self.urlParams.obj_id+'.csv'
        )
        self.isloading = false
      }).catch(err=>{
        console.log(err)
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
    playerReadied(player,playtimes) {
      this.playtimes = parseInt(this.sceneInfo.video_start) - 5
      this.endTimes = parseInt(this.sceneInfo.video_end) +  5
      player.currentTime(playtimes)
      this.$refs.videoPlayer.player.play()
    },
    click() {
      if (!screenfull.enabled) {
        this.$message({
          message: 'you browser can not work',
          type: 'warning'
        })
        return false
      }
      screenfull.toggle()
    },
    change() {
      this.isFullscreen = screenfull.isFullscreen
    },
    init() {
      if (screenfull.enabled) {
        screenfull.on('change', this.change)
      }
    },
    destroy() {
      if (screenfull.enabled) {
        screenfull.off('change', this.change)
      }
    }
  },
  beforeDestroy() {
    this.destroy()
  },
}
</script>

<style lang="scss">
#scenceDetail{
  width: 100%;
  height: 100%;
  box-sizing: border-box;
	padding:  0;
  overflow: auto;
  display: flex;
  justify-content: center;
  background-color: rgb(240, 242, 245);
  #Detail_container{
    width: 1200px;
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
  .camera_box_btns_item{
    cursor: pointer;
    font-size: 12px;
    margin-right: 5px;
    padding: 6px 10px;
    outline: none;
    border-radius: 5px;
    border: 1px solid #dcdfe6;
  }
  .active{
    cursor: pointer;
    font-size: 12px;
    margin-right: 5px;
    padding: 6px 10px;
    outline: none;
    border-radius: 5px;
    border: 1px solid #dcdfe6;
    background: #67c23a;
    color: #ffffff;
  }
  .active:hover{

  }
  .el-card__header{
    padding: 10px;
    position: relative;

  }

  .camera_box_btns_item:hover{
    background:rgba($color: #409eff, $alpha: .1);
    color:#409eff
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
  .isExamineClass{
    padding: 10px 5px;
    display: inline-block;
    // position: absolute;
    // right: 0;
    // top: 5px;
    font-size: 14px;
  }
  .Speed_and_path{
    width: 100%;
    display: flex;
    flex-direction: column;
    .item_img{
      width: 100%;
      display: flex;
      justify-content: space-between;
      .el-card{
        width: 100%;
      }
      .speed,.path{
        width: 100%;
        background: #ffffff;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 3px;
        img{
          width: 100%;
        }
        .image-slot{
          height:150px;
          display: flex;
          align-items: center;
        }
      }
    }

    .is_trigger{
      width:100%;
      background: #cccccc;
      display: flex;
      justify-content: center;
      align-items: center;
      // background: #000000;
      margin: 3px;
      img{
        width: 100%;
      }
      .image-slot{
        height:200px;
        display: flex;
        align-items: center;
      }
    }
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
      .image-slot{
        height:150px;
        display: flex;
        align-items: center;
      }
    }
    .is_trigger{
      width:100%;
      background: #cccccc;
      display: flex;
      justify-content: center;
      align-items: center;
      // background: #000000;
      margin: 3px;
      img{
        width: 100%;
      }
      .image-slot{
        height:150px;
        display: flex;
        align-items: center;
      }
    }
  }
  #scenceDetail{
    #Detail_container{
      width: 100%;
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
  }
}
.map_url_is_null{
    width: 100%;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 500;
  }
</style>
