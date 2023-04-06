<template>
  <div id="tripInfo">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('aware.PerceptualSceneDetail')}}</span>
        <!-- <span>{{$t('aware.PerceptualSetDetail')}}</span> -->
      </div>
      <div>
        <el-descriptions class="margin-top" :column="2" size="mini" border>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              <!-- 集合 ID -->
              {{$t('aware.Perception_scenario_ID')}}
            </template>
            {{$route.params.id}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.label_content')}}
            </template>
            <span v-if="!isEidet">
              <span v-for="(item,index) in label_content_list" :key="index">
                {{lang == "zh"?item.name:item.code_name}} <span v-if="index < labelData.length-1">,</span>
              </span>
            </span>
            <el-input size="mini" v-model.trim="ruleForm.label_content_names" disabled :placeholder="$t('aware.Please_select_label_content')" style="width:420px" v-else>
              <el-button slot="append" icon="el-icon-search" @click="selectLabel()"></el-button>
            </el-input>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 源Trip ID -->
              {{$t('aware.SourceTripID')}}
            </template>
            <span>
              <span v-if="!isEidet">
                {{labelData.trip_id}}
              </span>
              <el-input-number v-model.trim="ruleForm.trip_id" :min="0" :step="1" size="mini" v-else></el-input-number>
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 时长 -->
              {{$t('aware.duration')}}
            </template>
            <span v-if="!isEidet">
              {{ getSFM(labelData.duration_s,'H:i:s') }}
            </span>
            <el-input v-model.trim="ruleForm.duration_s" size="mini" v-else></el-input>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 源场景 ID -->
              {{$t('aware.Sourc_scenario_ID')}}
            </template>
            <span>
              <span>
                <span v-if="!isEidet">
                  {{labelData.scene_id}}
                </span>
                <el-input-number v-model.trim="ruleForm.scene_id" :step="1" :min="0" size="mini" v-else></el-input-number>
              </span>
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 帧数 -->
              {{$t('aware.frames')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.frames}}
            </span>
            <el-input-number v-model.number="ruleForm.frames" size="mini" :min="0" :step="1" step-strictly :label="$t('aware. frames')" v-else></el-input-number>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 感知集合目录 -->
              {{$t('aware.CatalogOfPerceptualCollections')}}
            </template>
            <span>
              {{labelData.path_perception_set}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.Scenario_type')}}
            </template>
            <span v-if="!isEidet">
              <span v-for="(item,index) in labelData.names" :key="index">
                {{item}} <span v-if="index < labelData.names.length-1">,</span>
              </span>
            </span>
            <span style="display:flex" v-else>
              <b style="color:red;margin-right:5px">
                *
              </b>
              <el-input size="mini" v-model.trim="ruleForm.names" disabled :placeholder="$t('aware.Please_select_scenario')" style="width:420px">
                <el-button slot="append" icon="el-icon-search" @click="selectScene()"></el-button>
              </el-input>
            </span>

          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 场景导出目录 -->
              {{$t('aware.ScenarioExportDirectory')}}
            </template>
            <span>
              {{labelData.path_scene_export}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 最后更新日期 -->
              {{$t('aware.LastUpdatedDate')}}
            </template>
            <span>
              {{labelData.update_time}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 描述 -->
              {{$t('aware.describe')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.desc_str}}
            </span>
            <el-input v-model.trim="ruleForm.desc_str" size="mini" v-else></el-input>
          </el-descriptions-item>

        </el-descriptions>
        <span style="font-size:10px;color:red">
          <!-- <b>* 时长输入格式：(1) 00:00:00 (时:分:秒)  (2) 1000 (直接输入秒数)</b> -->
          <b> {{$t('aware.tips')}}</b>
        </span>
        <div style="margin-top:10px">
          <el-button type="warning" icon="el-icon-refresh" size="mini" @click="reduction" v-if="isEidet"> {{$t('aware.reduction')}}</el-button>
          <el-button type="primary" size="mini" @click.native="editPsInfo" v-if="!isEidet"> {{$t('aware.edit')}}</el-button>
          <el-button type="success" size="mini" @click.native="editPsInfoOk" v-if="isEidet"> {{$t('aware.SaveTheEditor')}}</el-button>
          <el-button type="danger" size="mini" @click="PsDelete"> {{$t('aware.delete')}}</el-button>
        </div>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <!-- <span>文件列表</span> -->
        <span> {{$t('aware.Filelist')}}</span>
      </div>
      <div class="pathSelect">
        <!-- 源系统: -->
        {{$t('aware.Subsystem')}}
        <el-radio-group v-model="tabPosition">
          <span v-for="(val, key, index) in source_system_annotate" :key="index">
            <el-radio-button :label="key" v-if="val !== 0" @click="cutsource(key)">
              {{key == 'RECORDER'?$t('aware.RECORDER'):
                key == 'PRE_PROCESS'?$t('aware.PRE_PROCESS'):
                key == 'EDITER'?$t('aware.EDITER'):
                key == 'SCENARIO'?$t('aware.SCENARIO'):
                key == 'SCENARIO_EXPORT'?$t('aware.SCENARIO_EXPORT'):
                key == 'PERCEPTION_SET'?$t('aware.PERCEPTION_SET'):'未知'}}:{{val}}
            </el-radio-button>
          </span>
        </el-radio-group>
      </div>
      <div>
        <div style="margin-bottom:10px">
          <el-button type="success" @click="openRegistration" size="mini">
            <!-- 重新注册文件列表 -->
            {{$t('aware.RegisterTheFileListAgain')}}
          </el-button>
          <el-button type="primary" size="mini" @click="scan_check_file_list" plain>
            <!-- 扫描服务器上的文件列表 -->
            {{$t('aware.ScanTheFileListOnTheServer')}}
          </el-button>
          <el-button type="danger" size="mini" @click="deleteFileList" plain>
            <!-- 删除文件 -->
            {{$t('aware.uDeleteTheFilese')}}
          </el-button>
        </div>
        <el-table
          ref="multipleTable"
          :data="fileList"
          tooltip-effect="dark"
          style="width: 100%"
          :row-class-name="tableRowClassName"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column
            prop="data_id"
            :label="$t('aware.fileID')"
            width="100">
          </el-table-column>
          <el-table-column
            :label="$t('aware.filePath')">
            <template slot-scope="scope">
              {{scope.row.datauri}} <br>
              <b style="color:#ffeb00;font-size:14px" v-if="scope.row.is_exists == 0">{{$t('aware.file_missing')}}</b>
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('aware.size')"
            width="120">
            <template slot-scope="scope">
              {{byteToTB(scope.row.filesize)}}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('aware.content')"
            width="100">
            <template slot-scope="scope">
              <el-button type="text" @click="gettopicInfo(scope.row)" size="mini">{{scope.row.topic_count}}</el-button>
            </template>
          </el-table-column>
          <el-table-column
            prop="sensor_type"
            :label="$t('aware.sensor')"
            width="120">
          </el-table-column>
          <el-table-column
            :label="$t('aware.Subsystem')"
            width="150">
            <template slot-scope="scope">
              {{getName(scope.row.data_source_system)}}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('aware.timeanduser')"
            width="200">
            <template slot-scope="scope">
              {{scope.row.upload_time}}
              <br/>
              {{scope.row.creator}}
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[50]"
          :page-size="formInline.limit"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <Registration @register_file="register_file" :RegistrationProps="RegistrationProps" v-if="RegistrationProps.dialogVisible"/>

    <el-dialog
      :title="$t('aware.Tips')"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <div>
        <el-radio v-model="radio" :label="1">
          <!-- 仅删除文件注册信息 -->
          {{$t('aware.Only_file_registration_information_is_deleted')}}
        </el-radio> <br>
        <el-radio v-model="radio" :label="2">
          <!-- 永久物理删除磁盘上的文件 -->
          {{$t('aware.Permanently_physically_deletes')}}
        </el-radio>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">{{$t('table.cancel')}}</el-button>
        <el-button type="primary" @click="deleteconfirm">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
    <topicInfo :topicInfoProps="topicInfoProps" v-if="topicInfoProps.dialogVisible"/>
    <importLogsVue :importLogsProps="importLogsProps" v-if="importLogsProps.dialogVisible"/>
    <dataQualit :dataQualityProps="dataQualityProps" v-if="dataQualityProps.dialogVisible"/>
    <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"></sceneTree>
    <labelContentVue :labelContentProps="labelContentProps" @setlabel="setlabel" v-if="labelContentProps.dialogVisible" />
  </div>
</template>

<script>
import sceneTree from './senceTree.vue'

import { perception_data , get_perception_scene_info , set_purpose , set_algorithm , ps_scene_put , databatch_scene , databatch ,get_label_content} from '@/api/PerceptionSet'

import Registration from './Registration.vue'
import topicInfo from './topicInfo.vue'
import importLogsVue from './importLogs.vue'
import dataQualit from './dataQuality.vue'
import labelContentVue from './labelContent.vue';


import actions from '@/actions/actions'
export default {
  components:{ Registration , topicInfo , importLogsVue , dataQualit , sceneTree , labelContentVue},
  data(){
    return{
      dataQualityProps:{
        dialogVisible:false,
        data_id:null
      },
      importLogsProps:{
        dialogVisible:false,
        row:null
      },
      topicInfoProps:{
        dialogVisible:false,
        row:null
      },
      sceneTreeProps:{
        dialogVisible:false,
        ids:[]
      },
      labelContentProps:{
        dialogVisible:false
      },
      label_content_list:[],
      label_content_listAll:[],
      set_purposeList:[],
      set_algorithmList:[],
      isShow:true,
      tabPosition: null,
      tabPosition2:'all',
      editName:'编辑 Trip',
      editType:'primary',
      ruleForm:{

      },
      currentPage:1,
      labelData:{},
      isEidet:false,
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      total:0,
      fileList:[],
      multipleSelection:[],
      formInline:{
        limit:50,
        offset:0
      },
      RegistrationProps:{
        dialogVisible:false,
        perception_scene_id:this.$route.params.id
      },
      radio:1,
      dialogVisible:false,
      source_system_annotate:{}
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    webConfigure() {
      return this.$store.getters.webConfigure
    },
    lang() {
      return this.$store.getters.language
    }
  },
  watch:{
    tabPosition(newVal,oldVal){
      this.formInline.offset = 0
      this.cutsource(newVal)
    },
    lang(newVal,oldVal){
      this.getSceneInfo()
    }
  },
  created(){
    this.getSceneInfo()
    this.$nextTick(()=>{
      get_label_content().then(res=>{
        this.label_content_listAll = res.results
        this.labelContentProps.label_content_list = res.results
      })
      set_algorithm().then(res=>{
        this.set_algorithmList = res.results
        console.log(this.set_algorithmList,'set_algorithmList')
      })
      this.getFIleList()
      set_purpose().then(res=>{
        res.results.forEach((item,index)=>{
          if(item.name == 'train'){
            item.cn_name = '训练'
          }else if(item.name == 'test'){
            item.cn_name = '测试'
          }
        })
        this.set_purposeList = res.results
      })
    })
  },
  methods:{
    getSceneInfo(){
      console.log(parseInt(this.$route.params.id))
      get_perception_scene_info(parseInt(this.$route.params.id)).then(res=>{
        this.labelData = res
        let names = [],tags=[]
        if(this.labelData.scene_tree_ids.length !==0){
          this.labelData.scene_tree_ids.forEach((item,index)=>{
            names.push(this.lang == 'zh'?item.name:item.code_name)
            tags.push(item.id)
          })
        }
        this.label_content_list = res.label_content_ids
        let label_content_ids = []
        let label_content_names = []
        if(this.label_content_list.length !==0){
          this.label_content_list.forEach((item,index)=>{
            label_content_ids.push(item.id)
            label_content_names.push(this.lang == 'zh'?item.name:item.code_name)
          })
        }
        this.labelContentProps.label_content_ids = label_content_ids
        this.labelData.names = names
        this.labelData.tags = tags
        this.labelData.label_content_ids = label_content_ids
        this.labelData.label_content_names = label_content_names.toString()
        this.ruleForm = {
          algorithm:this.labelData.algorithm,
          desc_str: this.labelData.desc_str,
          duration_s: this.labelData.duration_s==null?'00:00:00':this.getSFM(this.labelData.duration_s,'H:i:s'),
          frames: this.labelData.frames == null?'':parseInt(this.labelData.frames),
          path_perception_set: this.labelData.path_perception_set,
          path_scene_export: this.labelData.path_scene_export,
          purpose: this.labelData.purpose,
          register_info: this.labelData.register_info,
          scene_tree_ids: this.labelData.scene_tree_ids,
          set_name: this.labelData.set_name,
          trip_id: this.labelData.trip_id,
          scene_id:this.labelData.scene_id == ''?null:this.labelData.scene_id,
          names:names.toString(),
          tags:tags,
          label_content_ids:label_content_ids,
          label_content_names:label_content_names.toString()
        }
        if(this.labelData.trip_id == null){
          delete this.ruleForm.trip_id
        }
        if(this.ruleForm.scene_id == null){
          delete this.ruleForm.scene_id
        }
      })
    },
    selectLabel(){
      this.labelContentProps.dialogVisible = true
    },
    setlabel(arg){
      let names = []
      this.ruleForm.label_content_ids = arg
      for(let i=0;i<this.label_content_listAll.length;i++){
        for(let j=0;j<arg.length;j++){
          if(this.label_content_listAll[i].id == arg[j]){
            names.push(this.label_content_listAll[i].name)
          }
        }
      }
      this.labelContentProps.label_content_ids = arg
      this.ruleForm.label_content_names = names.toString()
    },
    getalgorithm(){
    },
    selectScene(){

      this.sceneTreeProps.ids = this.labelData.tags
      this.sceneTreeProps.dialogVisible = true
    },
    setSceneIds(ids,names){
      this.labelData.tags = ids
      this.ruleForm.tags = ids
      this.ruleForm.names = names.toString()
    },
    getSFM(seconds, dateFormat = 'H:i:s') {
      var obj = {};
      obj.H = Number.parseInt(seconds / 3600);
      obj.i = Number.parseInt((seconds - obj.H * 3600) / 60);
      obj.s = Number.parseInt(seconds - obj.H * 3600 - obj.i * 60);
      if (obj.H < 10) {
        obj.H = '0' + obj.H;
      }
      if (obj.i < 10) {
        obj.i = '0' + obj.i;
      }
      if (obj.s < 10) {
        obj.s = '0' + obj.s;
      }
      var rs = dateFormat.replace('H', obj.H).replace('i', obj.i).replace('s', obj.s);
      return rs;
    },
    getName(n){
      if(this.lang == 'zh'){
        let name = n == 'RECORDER'?'记录仪源系统':
          n == 'EDITER'?'标注源系统':
          n == 'PERCEPTION_SET'?'记录仪':
          n == 'SCENARIO_EXPORT'?'已标注数据':'未知'
        return name
      }else{
        let name = n == 'RECORDER'?'recorder':
          n == 'EDITER'?'editer':
          n == 'PERCEPTION_SET'?'perception':
          n == 'SCENARIO_EXPORT'?'scenario export':''
        return name
      }

    },
    tableRowClassName({row, rowIndex}) {
      if(row.is_exists == 0){
        return 'warning-row';
      }
      return '';
    },
    cutsource(key){
      this.tabPosition = key
      this.formInline.data_source_system = key
      this.currentPage = 1
      this.formInline.offset = 0
      this.getFIleList()
    },
    openQuality(data_quality,data_id){
      if(data_quality == 'invalid'){
        this.$confirm('当前列数质量不可用', '提示', {
          confirmButtonText: '确定',
          showCancelButton: true,
          type: 'warning'
        })
      }else{
        this.dataQualityProps.dialogVisible = true
        this.dataQualityProps.data_id = data_id
      }
    },
    register_file(v){
      if(!v){
        this.getFIleList()
        get_perception_scene_info(parseInt(this.$route.params.id)).then(res=>{
          this.labelData = res
          let names = [],tags=[]
          if(this.labelDatidsa.scene_tree_ids.length !==0){
            this.labelData.scene_tree_ids.forEach((item,index)=>{
              names.push(item.name)
              tags.push(item.id)
            })
          }
          this.labelData.names = names
          this.labelData.tags = tags
          console.log(this.labelData.purpose,'this.labelData.purpose')
          this.ruleForm = {
            algorithm:this.labelData.algorithm,
            desc_str: this.labelData.desc_str,
            duration_s: this.labelData.duration_s,
            frames: parseInt(this.labelData.frames),
            path_perception_set: this.labelData.path_perception_set,
            path_scene_export: this.labelData.path_scene_export,
            purpose: this.labelData.purpose,
            register_info: this.labelData.register_info,
            scene_tree_ids: this.labelData.scene_tree_ids,
            set_name: this.labelData.set_name,
            trip_id: this.labelData.trip_id,
            scene_id:this.labelData.scene_id == ''?null:this.labelData.scene_id,
            names:names,
            tags:tags
          }
          if(this.labelData.trip_id == null){
            delete this.ruleForm.trip_id
          }
          if(this.ruleForm.scene_id == null){
            delete this.ruleForm.scene_id
          }
        })
      }
      this.importLogsProps.dialogVisible = true
      this.importLogsProps.row = v
      this.getFIleList()
      get_perception_scene_info(parseInt(this.$route.params.id)).then(res=>{
        this.labelData = res
        let names = [],tags=[]
        if(this.labelData.scene_tree_ids.length !==0){
          this.labelData.scene_tree_ids.forEach((item,index)=>{
            names.push(item.name)
            tags.push(item.id)
          })
        }
        this.labelData.names = names
        this.labelData.tags = tags
        this.ruleForm = {
          algorithm:this.labelData.algorithm,
          desc_str: this.labelData.desc_str,
          duration_s: this.labelData.duration_s,
          frames: parseInt(this.labelData.frames),
          path_perception_set: this.labelData.path_perception_set,
          path_scene_export: this.labelData.path_scene_export,
          purpose: this.labelData.purpose,
          register_info: this.labelData.register_info,
          scene_tree_ids: this.labelData.scene_tree_ids,
          set_name: this.labelData.set_name,
          trip_id: this.labelData.trip_id,
          scene_id:this.labelData.scene_id == ''?null:this.labelData.scene_id,
          names:names,
          tags:tags
        }
        if(this.labelData.trip_id == null){
          delete this.ruleForm.trip_id
        }
        if(this.ruleForm.scene_id == null){
          delete this.ruleForm.scene_id
        }
      })
    },
    byteToTB(e){
        let byte = e
        if(byte > 0){
            let kb = byte / 1024
            if(kb >= 1024){
                let mb = kb / 1024
                if(mb >= 1024){
                    let gb = mb / 1024
                    if(gb >= 1024){
                        let tb = gb / 1024
                        return tb.toFixed(1) + 'TB'
                    }else{
                        return gb = gb.toFixed(1)+'GB'
                    }
                }else{
                    return mb = mb.toFixed(1)+'MB'
                }
            }else{
                return kb = kb.toFixed(1)+'KB'
            }
        }else{
            return '0KB'
        }
    },
    handleClose(){
      this.dialogVisible = false
    },
    getFIleList(arg){
      this.formInline.perception_scene_id = this.$route.params.id
      perception_data(this.formInline).then(res=>{
        this.source_system_annotate = []
        this.total = res.total
        this.fileList = res.results
        this.source_system_annotate = res.source_system_annotate[0]
        for (const [key, value] of Object.entries(this.source_system_annotate)) {
          if(value == 0){
            delete this.source_system_annotate[key]
          }
        }
        if(this.tabPosition == null || arg && res.total==0){
          this.tabPosition=Object.keys(this.source_system_annotate)[0]
        }
      }).catch(err=>{
        console.log(err)
      })
    },
    getStartandEndTime(date){
      if(date == null){
        this.ruleForm.starttime = null
        this.ruleForm.endtime = null
      }else{
        this.ruleForm.starttime = date[0]
        this.ruleForm.endtime = date[1]
      }
    },
    openRegistration(){
      this.RegistrationProps.dialogVisible = true
    },
    handleSelectionChange(val) {
      let trip_id = []
      val.forEach(item => {
        trip_id.push(item.data_id)
      });
      this.multipleSelection = trip_id;
    },
    scan_check_file_list(){
      this.formInline.scan = 1
      perception_data(this.formInline).then(res=>{
        this.$notify({
        title: this.$t('sceanrioBank.success'),
        message: this.$t('sceanrioBank.success'),
        type: 'success'
        });
        delete this.formInline.scan;
        for (const [key, value] of Object.entries(this.source_system_annotate)) {
          if(value == 0){
            delete this.source_system_annotate[key]
          }
        }
        this.fileList = res.results
        this.total = res.total
      })
    },
    deleteconfirm(){
      if(this.radio == 2){
        this.$confirm(this.$t('aware.deleteFiles'), this.$t('aware.Tips'), {
        confirmButtonText: this.$t('table.confirm'),
        cancelButtonText: this.$t('table.cancel'),
        type: 'warning'
        }).then(() => {
          databatch({data_ids:this.multipleSelection,delete_way:this.radio}).then(res=>{
            this.$notify({
            title: this.$t('sceanrioBank.success'),
            message: this.$t('aware.Deletion_succeeded'),
            type: 'success'
            });
            this.getFIleList('delete')
            this.dialogVisible = false
          })
        }).catch(() => {
        this.$message({
            type: 'info',
            message: this.$t('aware.Cancel_deletion')
        });
        this.dialogVisible = false
        });
      }else{
        databatch({data_ids:this.multipleSelection,delete_way:this.radio}).then(res=>{
          this.$notify({
          title: this.$t('sceanrioBank.success'),
          message: this.$t('aware.Deletion_succeeded'),
          type: 'success'
          });
          this.getFIleList('delete')
          this.dialogVisible = false
        })
      }
    },
    deleteFileList(){
      if(this.multipleSelection.length > 0){
        this.dialogVisible = true
      }else{
        this.$notify({
        title: this.$t('cutIn.warning'),
        message: this.$t('aware.No_files_selected_for_deletion'),
        type: 'warning'
        });
      }
    },
    reduction(){
      let names = [],tags=[]
      if(this.labelData.scene_tree_ids.length !==0){
        this.labelData.scene_tree_ids.forEach((item,index)=>{
          names.push(item.name)
          tags.push(item.id)
        })
      }
      console.log(this.labelData,'this.labelData')
      this.ruleForm = {
        algorithm:this.labelData.algorithm,
        desc_str: this.labelData.desc_str,
        duration_s:this.getSFM(this.labelData.duration_s,'H:i:s'),
        frames: parseInt(this.labelData.frames),
        path_perception_set: this.labelData.path_perception_set,
        path_scene_export: this.labelData.path_scene_export,
        purpose: this.labelData.purpose,
        register_info: this.labelData.register_info,
        scene_tree_ids: this.labelData.scene_tree_ids,
        set_name: this.labelData.set_name,
        trip_id: this.labelData.trip_id,
        scene_id:this.labelData.scene_id == ''?null:this.labelData.scene_id,
        names:names.length!==0?names.toString():[],
        tags:tags,
        label_content_ids:this.labelData.label_content_ids,
        label_content_names:this.labelData.label_content_names
      }
      if(this.labelData.trip_id == null){
        delete this.ruleForm.trip_id
      }
      if(this.ruleForm.scene_id == null){
        delete this.ruleForm.scene_id
      }
      this.$forceUpdate()
    },
    selectChanged(){
      this.$forceUpdate()
    },
    editPsInfo(){
      this.editName=this.$t('aware.SaveTheEditor')
      this.editType='success'
      this.isEidet = true
    },
    editPsInfoOk(){
      if(this.ruleForm.tags.length == 0){
        this.$confirm(this.$t('aware.Please_select_scenario'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton:true,
          type: 'warning'
        })
        return;
      }
      this.editName=this.$t('aware.edit')+' Trip'
      this.editType='primary'
      let options = JSON.parse(JSON.stringify(this.ruleForm))
      options.frames = parseInt(options.frames)
      options.scene_tree_ids = this.ruleForm.tags
      if(options.duration_s == '' || options.duration_s==null){
        options.duration_s = '00:00:00'
      }
      if(options.duration_s.indexOf(':')!==-1 || Number(options.duration_s) !== NaN){
        options.duration_s = this.time_to_sec(options.duration_s)
      }
      options.trip_id = parseInt(options.trip_id)
      options.purpose = this.labelData.purpose
      // time_to_sec
      ps_scene_put(options,parseInt(this.$route.params.id)).then(res=>{
        this.$notify({
          title: this.$t('sceanrioBank.success'),
          message:this.$t('aware.editSuccess'),
          type: 'success'
        });
        this.isEidet = false
        get_perception_scene_info(parseInt(this.$route.params.id)).then(res=>{
          this.labelData = res
          let names = [],tags=[]
          if(this.labelData.scene_tree_ids.length !==0){
            this.labelData.scene_tree_ids.forEach((item,index)=>{
              names.push(item.name)
              tags.push(item.id)
            })
          }
          this.label_content_list = res.label_content_ids
          let label_content_ids = []
          let label_content_names = []
          if(this.label_content_list.length !==0){
            this.label_content_list.forEach((item,index)=>{
              label_content_ids.push(item.id)
              label_content_names.push(item.name)
            })
          }
          this.labelContentProps.label_content_ids = label_content_ids
          this.labelData.names = names
          this.labelData.tags = tags
          this.labelData.label_content_ids = label_content_ids
          this.labelData.label_content_names = label_content_names.toString()
          this.ruleForm = {
            algorithm:this.labelData.algorithm,
            desc_str: this.labelData.desc_str,
            duration_s:this.getSFM(this.labelData.duration_s,'H:i:s'),
            frames: parseInt(this.labelData.frames),
            path_perception_set: this.labelData.path_perception_set,
            path_scene_export: this.labelData.path_scene_export,
            purpose: this.labelData.purpose,
            register_info: this.labelData.register_info,
            scene_tree_ids: this.labelData.scene_tree_ids,
            set_name: this.labelData.set_name,
            trip_id: this.labelData.trip_id,
            scene_id:this.labelData.scene_id == ''?null:this.labelData.scene_id,
            names:this.labelData.names.toString(),
            tags:this.labelData.tags,
            names:names.toString(),
            tags:tags,
            label_content_ids:label_content_ids,
            label_content_names:label_content_names.toString()
          }
          if(this.labelData.trip_id == null){
            delete this.ruleForm.trip_id
          }
          if(this.ruleForm.scene_id == null){
            delete this.ruleForm.scene_id
          }
        })
      }).catch((err)=>{
        this.$notify({
          title: this.$t('cutIn.warning'),
          // message: err.error_message == 'duration_s A valid integer is required.'?
          //   '时长格式输入错误,例：两小时三十分五十秒 = 2:30:50':err.error_message=='set_name This field may not be blank.'?
          //   '名称不能为空':err.error_message == 'non_field_errors The fields set_name must make a unique set.'?
          //   '名称重复':err.error_message,
          // message: err.error_message
          message:this.$store.getters.language === 'zh'?(err.error_message_cn||err.error_message):err.error_message,
          type: 'warning'
        });
      })
    },
    closeSelectedTag(view) {
      actions.actions.setGlobalState({ msg: 'closeSelectedTag'})
      this.$store.dispatch('tagsView/delView', this.$route).then(({ visitedViews }) => {})
    },
    onCopy: function (e) {
      console.log(e)
      this.$notify({
        title: this.$t('sceanrioBank.success'),
        message: this.$t('aware.Path_copied_successfully')+'：'+e.text,
        type: 'success'
      });
    },
    onError: function (e) {
      this.$notify.error({
        title: this.$t('aware.error'),
        message: this.$t('aware.Path_copy_failed')
      });
    },
    PsDelete(){
      this.$confirm(`${this.$t('aware.deleteSetInfo')} ${ this.$route.params.id }${this.$t('aware.Do_you_want_to_continue')}`, this.$t('aware.Tips'), {
        confirmButtonText: this.$t('aware.confirm'),
        cancelButtonText: this.$t('aware.Cancel'),
        type: 'warning'
      }).then(() => {
        let params={
          ids:[this.$route.params.id]
        }
        databatch_scene(params).then(res=>{
          this.$message({
            type: 'success',
            message: this.$t('aware.Deletion_succeeded')+'!'
          });
          // this.getTripList()
          this.closeSelectedTag()
          this.$router.push({name:'perceptionList'})
          // location.reload()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: this.$t('aware.Cancel_deletion')
        });
      });
    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.getFIleList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.formInline.offset = (val-1)*this.formInline.limit
      this.getFIleList()
    },
    gettopicInfo(row){
      if(row.topic_count == 0){
        this.$message({
          message: this.$t('aware.topic_count'),
          type: 'warning'
        });
      }else if(row.topic_count>0){
        this.topicInfoProps.dialogVisible = true
        this.topicInfoProps.row = row
        this.topicInfoProps.datauri = row.datauri
      }
    },
    formatSeconds(value) {
      var theTime = parseInt(value);// 需要转换的时间 秒
      var theTime1 = 0;// 分
      var theTime2 = 0;// 小时
      var theTime3 = 0;// 天
      if(theTime > 60) {
        theTime1 = parseInt(theTime/60);
        theTime = parseInt(theTime%60);
        if(theTime1 > 60) {
        theTime2 = parseInt(theTime1/60);
        theTime1 = parseInt(theTime1%60);
        if(theTime2 > 24){
          //大于24小时
          theTime3 = parseInt(theTime2/24);
          theTime2 = parseInt(theTime2%24);
        }
        }
      }
      var result = '';
      if(theTime > 0){
        result = ""+parseInt(theTime)+"";
      }
      if(theTime1 > 0) {
        result = ""+parseInt(theTime1)+":"+result;
      }
      if(theTime2 > 0) {
        result = ""+parseInt(theTime2)+":"+result;
      }
      if(theTime3 > 0) {
        result = ""+parseInt(theTime3)+":"+result;
      }
      return result;
    },
    time_to_sec(time) {
      if(time.match(':') < 2 || time.match(':') > 2){
        return time
      }else{
        var s = '';
        var hour = time.split(':')[0];
        var min = time.split(':')[1];
        var sec = time.split(':')[2];

        s = Number(hour*3600) + Number(min*60) + Number(sec);

        return s;
      }
    }
  }
}
</script>

<style lang="scss">
#tripInfo{
  padding: 10px;
  .el-table .warning-row {
    background: #F56C6C;
    .cell{
      color:#ffffff!important
    }
  }
  .el-table tbody tr:hover > td {
      background-color: transparent;
 }
  // .el-table:hover{
  //   background: #F56C6C!important;
  // }
  // .warning-row:hover{
  //   background: #F56C6C!important;
  //   .cell{
  //     color:#000000!important
  //   }
  // }
  // .hover-row{
  //   background:#F56C6C!important;
  //   color:#000000!important;
  // }
  .el-descriptions__table{
    width: 80%!important;
  }
  .el-descriptions-item__cell{
    width: 150px!important;
  }
  .pathSelect{
    width: 100%;
    padding: 10px 0;
    margin: 5px 0;
    // border-bottom: 1px solid #e6ebf5;
  }
}
</style>
