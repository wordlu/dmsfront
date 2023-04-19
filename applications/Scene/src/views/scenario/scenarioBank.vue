<template>
  <div id="scenarioBank">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- 场景库管理 -->
        <span>{{$t('sceanrioBank.scenarioSetmanagement')}}</span>
      </div>
      <div class="scenarioBank_container">
        <!-- 选择场景集相关div -->
        <div class="select_scenario">
          <!-- 选择场景集 -->
          <label for="">{{$t('sceanrioBank.selectScenarioSet')}}：</label>
          <!-- 选择场景集下拉框 -->
          <el-select v-model="value" @change="selectList(value)" :placeholder="$t('sceanrioBank.Pleaseselect')"
            size="mini">
            <el-option v-for="item in sceneGroupList" :key="item.scene_group_id" :label="item.scene_group_name"
              :value="item.scene_group_id">
            </el-option>
          </el-select>

          <!-- <el-badge :value="selectNumber" class="item" style="margin-left:20px">
            <el-button size="small" @click="openCheckboxListModalbox">{{$t('sceanrioBank.Selected')}}</el-button>
          </el-badge> -->
          <!-- <el-tooltip class="item" effect="dark" :content="exportContent" placement="bottom">
            <span @click="exportSimulationXML(isCheck)">
              <el-button type="success" size="mini" style="margin-left:20px" :disabled="!isCheck">生成仿真文件</el-button>
            </span>
          </el-tooltip> -->

          <!-- <el-button type="danger" size="mini" style="margin-left:20px" icon="el-icon-delete-solid">删除当前集合</el-button>
					<el-button type="danger" size="mini" icon="el-icon-delete">删除已选场景</el-button>
					<el-button type="success" size="mini" icon="el-icon-folder-add">新建场景集</el-button> -->

          <!--删除已选场景 -->
          <el-button type="danger" size="mini" @click="deleteScenes" class="item" style="margin-left:20px" plain>
          <!-- 删除 -->
          {{$t('sceanrioBank.delete')}}
          </el-button>

          <!-- 导出场景数据 -->
          <el-button type="success" style="margin-left:20px" size="mini" @click="openImportCSV">
            <!-- 导出场景数据 -->
            {{$t('sceanrioBank.exportCsv')}}
          </el-button>

          <!-- 新需求自动导出openx -->
          <el-button type="success" style="margin-left:20px" size="mini" @click=" export_typeurl()">
            {{$t('sceanrioBank.exportOpenX')}}
          </el-button>

          <!-- 新需求 导入人工标签 -->
          <el-button type="primary" size="mini" style="margin-left:20px" @click="openImportTagging">
            <!-- 导入人工标签 -->
            {{$t('sceanrioBank.exportTagging')}}
          </el-button>

        </div>
        <!-- 类型筛选 -->
        <div>
          <el-radio-group v-model="scene_type" size="mini" @change="scene_typechange()">
            <el-radio-button label="all" v-if="$store.getters.language === 'zh'">全部</el-radio-button>
            <el-radio-button label="all" v-else>all</el-radio-button>
            <el-radio-button v-for="item in Scene_type_list" :label="item.scene" :key="item.scene">{{$store.getters.language =='en'?item.scene:item.scene_name}}<span class="numstyle"> ：{{item.count}}</span>
            </el-radio-button>
          </el-radio-group>
        </div>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px;overflow: auto;">
      <!-- 场景集列表 -->
      <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" style="width: 100%" :row-key="getRowKeys"
        :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
        @selection-change="handleSelectionChange">
        <el-table-column type="selection" :reserve-selection="true" width="55">
        </el-table-column>
        <el-table-column prop="trip_id" width="70" label="TripId">

          <template slot-scope="scope">
            <el-link @click="seeInfo(scope.row)" type="primary">{{scope.row.trip_id}}</el-link>

          </template>

        </el-table-column>
        <el-table-column width="100" :label="$t('sceanrioBank.scenarioId')" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-link @click="openvideo(scope.row)" type="primary">{{scope.row.scene_id}}</el-link>
          </template>
        </el-table-column>
        <el-table-column  :label="$t('sceanrioBank.sceanrioType')" width="180"  align="center" >
          <template slot-scope="scope" >
            <span  v-if='$store.getters.language=="zh"'>
              <span class="red"> {{ (scope.row.scene_type && scope.row.scene_type.length)?(scope.row.scene_type.join(',')):'' }}</span>
              {{(scope.row.scene_type && scope.row.scene_type.length &&scope.row.assist_scene_type && scope.row.assist_scene_type.length)?',':''}}
            {{ (scope.row.assist_scene_type && scope.row.assist_scene_type.length)?scope.row.assist_scene_type.join(','):'' }}
            </span>
            <span v-else>
              <span class="red"> {{ (scope.row.scene_type_en && scope.row.scene_type_en.length)?(scope.row.scene_type_en.join(',')):'' }}</span>
              {{(scope.row.scene_type_en && scope.row.scene_type_en.length && scope.row.assist_scene_type_en && scope.row.assist_scene_type_en.length)?',':''}}
            {{ (scope.row.assist_scene_type_en && scope.row.assist_scene_type_en.length)?scope.row.assist_scene_type_en.join(','):'' }}
            </span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="end_time" width="180" :label="$t('sceanrioBank.endTime')" show-overflow-tooltip>
        </el-table-column> -->
        <el-table-column prop="duration_s" width="100" :label="$t('sceanrioBank.duration_s')" show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="ego_drive_distance_m" width="100" :label="$t('sceanrioBank.distance_m')"
          show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="start_time" width="180" :label="$t('sceanrioBank.startTime')" show-overflow-tooltip>
        </el-table-column>
        <!-- 目标物体ID -->
        <!-- <el-table-column prop="rel_obj_id" width="100"  :label="$t('sceanrioBank.objectID')" show-overflow-tooltip>
        </el-table-column> -->
        <!-- 预览图片 -->
        <el-table-column :label="$t('sceanrioBank.triggerTimeImage')" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-image style="width: 100%; height: auto" :src="scope.row.jpg" :preview-src-list="scope.row.jpgArr">
              <div class="error_img" slot="error">
                <!-- 此场景不包含Trigger time信息 -->
                {{$t('sceanrioBank.trigger')}}
              </div>
            </el-image>
          </template>
        </el-table-column>
        <!-- 查看详情 跳转场景详情页 -->
        <!-- <el-table-column :label="$t('sceanrioBank.video')" width="200" show-overflow-tooltip>
          <template slot-scope="scope">
            <el-link @click="openvideo(scope.row)" type="primary">{{$t('sceanrioBank.preview')}}</el-link>
          </template>
        </el-table-column> -->
      </el-table>
      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
        :page-sizes="[50]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </el-card>

    <!-- checkbox list modal box -->
    <checkboxList :transmitCheckbox="transmitCheckbox" @gettransmitCheckbox="gettransmitCheckbox"
      @exportOpenX="exportOpenX" v-if="transmitCheckbox.dialogVisible" />

    <el-dialog v-if="dialogVisible" :title="$t('sceanrioBank.video')" top="50" :visible.sync="dialogVisible" width="60%"
      :before-close="handleClose">
      <span>
        <video-player class="video-player vjs-custom-skin" ref="videoPlayer" :playsinline="true"
          :options="playerOptions" @play="onPlayerPlay($event)" @pause="onPlayerPause($event)"
          @ended="onPlayerEnded($event)" @waiting="onPlayerWaiting($event)" @playing="onPlayerPlaying($event)"
          @loadeddata="onPlayerLoadeddata($event)" @timeupdate="onPlayerTimeupdate($event)"
          @canplay="onPlayerCanplay($event)" @canplaythrough="onPlayerCanplaythrough($event)"
          @statechanged="playerStateChanged($event)" @ready="playerReadied">
        </video-player>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="dialogVisible = false">{{$t('sceanrioBank.close')}}</el-button>
      </span>
    </el-dialog>

    <!-- 新增地址选择 -->
    <el-dialog :title="$t('sceanrioBank.exportOpenX')" :visible.sync="openxUrldialogVisible" width="50%">
      <el-col :span="24">
        <el-radio class="m5" v-model="setRadio" label="0">{{$t('sceanrioBank.DefaultDir')}}：{{saveUrl}}</el-radio>
      </el-col>
      <el-col :span="24">
        <el-radio class="m5" v-model="setRadio" label="1">{{$t('sceanrioBank.TargetDir')}}：<el-input minlength="2" v-model="setsaveUrl">
          </el-input>
        </el-radio>
      </el-col>
      <el-checkbox v-model="allexportOpenX">
        <!-- 导出本集合内的全部场景到OpenX -->
        {{$t('sceanrioBank.exportTips')}}
      </el-checkbox>

      <span slot="footer" class="dialog-footer">
        <el-button @click="openxUrldialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button type="primary" @click="exOpenX()">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
    <!-- tagging_tool -->
    <el-dialog title="导入人工标签" :visible.sync="dialogVisibleTag" width="50%">

      <el-form :model="form">
        <el-form-item label="活动名称" :label-width="formLabelWidth">
          <el-input v-model="form.name" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="活动区域" :label-width="formLabelWidth">
          <el-select v-model="form.region" placeholder="请选择活动区域">
            <el-option label="区域一" value="shanghai"></el-option>
            <el-option label="区域二" value="beijing"></el-option>
          </el-select>
        </el-form-item>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button @click="openxUrldialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button type="primary" @click="exOpenX()">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>

    <importTagging :importTaggingProps="importTaggingProps" v-if="importTaggingProps.dialogVisible" @refresh='refresh()'/>
    <importCSV :ImportCSVPorps="ImportCSVPorps" v-if="ImportCSVPorps.dialogVisible"/>

  </div>
</template>

<script>
import checkboxList from './checkboxList/checkboxList'
import importTagging from './import/importTagging.vue'
import importCSV from './import/importCSV.vue'
import { groupid_scene_info, scene_group_list, OpenX , export_OpenXurl , scenesbatch, review_scene_type_list} from '../../api/scenario'
import 'video.js/dist/video-js.css'
import 'videojs-contrib-hls.js/src/videojs.hlsjs'


export default {
	components:{ checkboxList , importTagging , importCSV },
	data(){
		return{
      scene_type:'all',//场景类型筛选，单选
      Scene_type_list:[],//筛选列表
      form: {
        name: '',
        region: '',
        date1: '',
        date2: '',
        delivery: false,
        type: [],
        resource: '',
        desc: ''
      },
      formLabelWidth: '120px',
      params:'',//导出Openx 参数
      saveUrl:'',
      setsaveUrl:'',
      setRadio:'0',
      openxUrldialogVisible:false,
      importTaggingProps:{
        dialogVisible:false
      },
      ImportCSVPorps:{
        dialogVisible:false
      },
      dialogVisibleTag:false,
      allexportOpenX:false,//全部导出
      isCheck:true,
      exportContent:'点击下载按钮即可生成当前场景集所有仿真文件',
			pagesize:50,
      total:0,
      currentPage:1,
			value:'', //scene_group_id
			sceneGroupList:[],
			selectNumber:0,
			selectData:[],
			selectAlls:[],
			tableHeight: window.innerHeight * 0.64,
			multipleSelection:[],
			tableData: [],
			transmitCheckbox:{
				dialogVisible: false,
				selectData:[],
        isCheck:false,
        exportContent:'点击下载按钮即可生成当前场景集所有仿真文件',
			},
      dialogVisible: false,
      playerOptions: {
        controls: true, // 是否显示控制栏
        playbackRates: [0.5, 1.0, 1.5, 2.0], //播放速度
        autoplay: true, //如果true,浏览器准备好时开始回放。
        muted: false, // 默认情况下将会消除任何音频。
        loop: false, // 导致视频一结束就重新开始。
        preload: 'auto', // 建议浏览器在<video>加载元素后是否应该开始下载视频数据。auto浏览器选择最佳行为,立即开始加载视频（如果浏览器支持）
        language: 'zh-CN',
        aspectRatio: '16:9', // 将播放器置于流畅模式，并在计算播放器的动态大小时使用该值。值应该代表一个比例 - 用冒号分隔的两个数字（例如"16:9"或"4:3"）
        fluid: true, // 当true时，Video.js player将拥有流体大小。换句话说，它将按比例缩放以适应其容器。
        sources: [{
          type: "video/mp4",
          src:"https://f.video.weibocdn.com/dlrYy1bolx07Kf0mW1vW01041200ZklA0E010.mp4?label=mp4_hd&template=854x480.25.0&trans_finger=62b30a3f061b162e421008955c73f536&ori=0&ps=1EO8O2oFB1ePdo&Expires=1616742864&ssig=Sgmo3DrzD9&KID=unistore,video" //你的视频地址（必填）
        }],
        poster: "poster.jpg", //你的封面地址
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
      gklog:'',//当前的播放进度
      iSvideo:false,
      pagination:{
        limit:1000,
        offset:0
      },
		}
	},
	created(){
    Date.prototype.Format = function (fmt) {
        var o = {
            "M+": this.getMonth() + 1, // 月份
            "d+": this.getDate(), // 日
            "h+": this.getHours(), // 小时
            "m+": this.getMinutes(), // 分
            "s+": this.getSeconds(), // 秒
            "q+": Math.floor((this.getMonth() + 3) / 3), // 季度
            "S": this.getMilliseconds() // 毫秒
        };
        if (/(y+)/.test(fmt))
            fmt = fmt.replace(RegExp.$1, (this.getFullYear() + ""));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
    }
    // console.log(new Date(1603856479840).Format('yy-MM-dd hh:mm:ss'))

    // 获取列表
    this.refresh()
	},
  computed: {
    player() {
      return this.$refs.videoPlayer.player
    }
  },
	watch:{
    playtimes(val, oldVal){//普通的watch监听
        this.playerReadied(this.$refs.videoPlayer.player,val);
    },
    gklog(newVal,oldVal){
      if(newVal >= this.endTimes){
        this.$refs.videoPlayer.player.pause()
        this.playerReadied(this.$refs.videoPlayer.player,this.playtimes);
        this.$refs.videoPlayer.player.play()
      }
    },
    selectData:{
      deep:true,
      handler:function(val){
        console.log(val);
        if(val.length == 0){
          this.transmitCheckbox.isCheck = false
          // this.isCheck = false
          this.transmitCheckbox.exportContent = '点击按钮即可导出Openx文件'
          this.exportContent = '点击按钮即可导出Openx文件'
        }else if(val.length > 0){
          this.transmitCheckbox.isCheck = true
          // this.isCheck = true
          this.transmitCheckbox.exportContent = '点击导出Openx文件'
          this.exportContent = '点击导出Openx文件'
        }
        this.transmitCheckbox.selectData = val
        this.selectNumber = val.length

        this.cheeckDataHandler(val)//导出参数准备
      }
    },
	},
  methods: {
    // 刷新列表 获取列表
    refresh() {
      scene_group_list(this.pagination).then(res => {
        this.sceneGroupList = res.results
        this.value = res.results[0].scene_group_id
        this.currentPage = 1
        this.getList()
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取scene_type_list
    getScene_type_list(){
      review_scene_type_list({scene_group_id:this.value , is_review:false}).then(res=>{
        this.Scene_type_list = res.message
        console.log(res,'getScene_type_list');

      })
    },
    // 新需求openx 导出
    exOpenX() {
      // 空目录检测
      if (this.setRadio=='1'&&!this.setsaveUrl) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '自定义目录不能为空'
        }else{
          trips = 'The custom directory cannot be empty'
        }
        this.$message({
          message: trips,
          type: 'warning'
        })
        return
      }
      // 未选择检测
      if (this.selectNumber==0&&!this.allexportOpenX) {
        if (this.$store.getters.language === 'zh') {
          this.$message({
          message: '必须选中场景或者全选',
          type: 'warning'
        })
        }else{
          this.$message({
          message: 'You must select the scenario or select both',
          type: 'warning'
        })
        }
        return
      }

      // 是否全选-t只传:id？export_path
      let params = (this.allexportOpenX ? (this.value + '?export_path=') : (this.params + '&export_path=')) + (this.setRadio == '0' ?  this.saveUrl :  this.setsaveUrl)

      OpenX(params).then(res => {
        console.log(params);
        console.log(res)
        this.$message({
          message:this.$store.getters.language === 'zh'?( '数据已导出至'+res.results):( 'The data has been exported to'+res.results),
          type: 'success'
        })

        this.openxUrldialogVisible = false;

      }).catch(err => {
        console.log(err)
        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'error'
        })
      })
    },
    // 打开人工标签
    openImportTagging(){
      this.importTaggingProps.dialogVisible = true
    },
    openImportCSV(){
      let self = this
      let ids = []
      if(self.selectData.length!==0){
        self.selectData.forEach((item,index)=>{
          ids.push(item.scene_id)
        })
      }
      this.ImportCSVPorps.scene_ids = ids
      this.ImportCSVPorps.group_id = this.value
      this.ImportCSVPorps.dialogVisible = true
    },
    exOpenXDialog(){
    },
    deleteScenes(){
      let self = this
      let ids = []
      self.selectData.forEach((item,index)=>{
        ids.push(item.scene_id)
      })
      let trips
      if(ids.length == 0){
        if (this.$store.getters.language === 'zh') {
          trips = '请先选择需要删除的场景'
        }else{
          trips = 'Select the scenario that you want to delete'
        }
        this.$confirm(trips, '提示', {
          confirmButtonText: '确定',
          type: 'warning',
          showCancelButton:false
        })
      }else{
        this.$confirm('此操作将永久删除所选场景, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          scenesbatch({ids:ids}).then(res=>{
            this.$message({
              type: 'success',
              message: this.$store.getters.language === 'zh'?'删除成功!':'Delete successfully'
            });
            this.getList()

          }).catch(err=>{
            this.$message({
              type: 'error',
              message: '删除失败!'
            });
          })

        }).catch(() => {
          this.$message({
            type: 'info',
             message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
          });
        });
      }

    },
    // 多选导出openx
    exportOpenX(data){
      console.log(data,'多选导出');

    },
    // 选中后允许导出前处理
    cheeckDataHandler(selectData){
      let url = ''
      if (selectData&&selectData.length) {

        // 处理数据参数
        selectData.map((item, i) => {
          if (i<=0) {
            url = url+'?scene_ids='+item.scene_id
          }else{
            url = url+','+item.scene_id
          }
        })
      }
      this.params =  this.value+''+url //导出参数

    },
    // 获取默认导出地址
    export_typeurl(){
      this.openxUrldialogVisible = true
      console.log('打开openx');

      export_OpenXurl(this.value).then(res => {

        console.log(res);
        console.log(res)
        this.saveUrl = res.results //默认
        this.setsaveUrl = res.results //默认

        // this.$message({
        //   message:this.$store.getters.language === 'zh'?( '数据已导出至'+res.results):( 'The data has been exported to'+res.results),
        //   type: 'success'
        // })

      }).catch(err => {
        console.log(err)
      })
    },
    exportSimulationXML(isCheck){
      // console.log(isCheck,'isCheck')
      // get_OpenX(this.value).then(res=>{
      //   console.log(res)
      //   let link = document.createElement('a')
      //   link.style.display = 'none'
      //   link.href = res.message
      //   console.log(link.href)
      //   link.setAttribute('download',`esmini_${this.value}.zip`)
      //   document.body.appendChild(link)
      //   link.click()

      // }).catch(err=>{
      //   console.log(err)
      // })
    },
		handleClick(row) {
			console.log(row);
		},
		handleSizeChange(val) {
			this.pagesize = val
      this.currentPage = 1
			this.getList()
		},
		handleCurrentChange(val) {
			this.currentPage = val
      // 获取列表
			this.getList()
		},
    scene_typechange(){
      this.currentPage = 1
			this.getList()
    },
    // 选择scene_group_id
		selectList(scene_group_id){
      this.RemoveTheSelected()//清除选中的场景
			// let self = this
      this.currentPage = 1


      // 记录当前选中 groupid 用于openx导出
      this.groupid_scene_info = scene_group_id
      console.log(this.groupid_scene_info,'this.groupid_scene_info');

      // 重置scene_type筛选条件为all
      this.scene_type = 'all'
      // 获取列表
			this.getList()


		},
    // 清除选中
    RemoveTheSelected(){
      this.selectData=[]
      this.transmitCheckbox.selectData=[]
      this.selectNumber =  this.transmitCheckbox.selectData.length
      this.$refs.multipleTable.clearSelection();
    },
    getList() {
      // 定义参数
      let getListParams = {
        scene_group_id:this.value,
        offset: ((this.currentPage - 1) * this.pagesize),
        limit:this.pagesize,
        scene_type:this.scene_type,

      }
       // 获取scene_type_list
      this.getScene_type_list()
      //this.RemoveTheSelected() //清除选中的场景


			let self = this
			groupid_scene_info(getListParams).then(res=>{
        res.results.forEach((item,index)=>{
					item.start_time = new Date(parseInt(String(item.start_time).substring(0,String(item.start_time).length-6))).Format('yy-MM-dd hh:mm:ss')
					item.end_time = new Date(parseInt(String(item.end_time).substring(0,String(item.end_time).length-6))).Format('yy-MM-dd hh:mm:ss')
          item.jpgArr = [item.jpg,item.jpg]
				})
        self.tableData = res.results
				self.total = res.total
        this.RemoveTheSelected() //清除选中的场景、
			}).catch(err=>{
				console.log(err)
			})
		},
    handleClose(done) {
      this.dialogVisible = false
    },
    openvideo(e){
      let self = this
      let params={
        scene_id:e.scene_id,
        obj_id:e.rel_obj_id
      }
      let routeUrl = self.$router.resolve({
        name:'Detailspage',
        params:{
          id:self.$Base64.encode(JSON.stringify(params))
        }
      })
      window.open(routeUrl.href, '_blank');
    },
		getRowKeys(row){
			return row.scene_id
		},
		handleSelectionChange(val) {
			let self = this
			self.selectData = val
		},
		gettransmitCheckbox(val){
      console.log(val);
		},
		openCheckboxListModalbox(){
			this.transmitCheckbox.dialogVisible = true
		},
		//时间格式转换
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
		//选择checkbox触发
		selectCheckboxIndex(val,row){
			let self = this;
			let switchIndex = false;
			if(self.selectData.length == 0){
				self.selectData.push(row)
			}else{
				for(let i=0;i<self.selectData.length;i++){
					if(self.selectData[i].id == row.id){
						self.selectData.splice(self.selectData.indexOf(self.selectData[i]),1)
						switchIndex = false;
						break;
					}else{
						switchIndex = true
					}
				}
			}
			if(switchIndex == true){
				self.selectData.push(row)
			}
			self.multipleSelection = val;
		},
    clickImage(){
      document.body.style=''
    },
		//全选触发
		selectCheckboxAll(val){
			let self = this
			console.log(self.currentPage)
			// 判断val 是否为0 不为零 将val的值赋给select
			if(self.selectAlls == 0 ){
				let selectAll = val
				selectAll.forEach(item=>{
					self.selectData.forEach((items,indexs)=>{
						if(items.id == item.id){
							self.selectData.splice(self.selectData.indexOf(self.selectData[indexs]),1)
						}
					})
				})
				selectAll.forEach(item=>{
					self.selectData.push(item)
					self.selectAlls.push(item)
				})
				// console.log(selectAll,'selectAlls 为0的情况下')
			}else{
				self.selectAlls.forEach((item,index)=>{
					self.selectData.forEach((items,indexs)=>{
						if(items.id == item.id){
							self.selectData.splice(self.selectData.indexOf(self.selectData[indexs]),1)
							self.selectAlls = []
						}
					})
				})
				// console.log(selectAll,'selectAlls 不为0的情况下')
			}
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
      this.gklog = player.cache_.currentTime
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
      // console.log('example player 1 readied', player,playtimes);
    },
    // 打开trips详情
    seeInfo(row) {
      // this.$router.push({name:'collectionTrip_info',params:{id:row.trip_id}})
      let report_add = process.env.VUE_APP_BASE_API + '/dm/FileManage/collectionTripInfo/' + row.trip_id
      window.open(report_add, '_blank');
    },
	}
}
</script>

<style lang="scss">
#scenarioBank{
	width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .error_img{
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
	.select_scenario{
    padding-bottom:8px;
    display: flex;
    align-items: center;
		label{
			font-size: 14px;
		}
	}
	.cell{
		font-size: 13px;
	}
	// .el-table th, .el-table td{
	// 	padding: 0px 0;
	// }
	.el-card__header{
		padding: 10px 20px;
	}
}
body .el-table th.gutter{
	display: table-cell!important;
}
.vjs-progress-control{
  visibility:hidden!important;
}
.m5{
  margin:5px 0;
}
.numstyle{
  font-weight:bolder;
}
#scenarioBank .red{
  color: red;
}
</style>
