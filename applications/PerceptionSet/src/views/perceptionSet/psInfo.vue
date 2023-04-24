<template>
  <div id="tripInfo">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>感知集合详情</span> -->
        <span>{{$t('aware.PerceptualSetDetail')}}</span>
      </div>
      <div>
        <el-descriptions class="margin-top" :column="2" size="mini" border>
          <!-- 集合 ID -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              {{$t('aware.groupID')}}
            </template>
            {{$route.params.id}}
          </el-descriptions-item>
          <!-- 场景类型 -->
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
            <el-input size="mini" v-model.trim="ruleForm.names" disabled :placeholder="$t('aware.Please_select_scenario')" style="width:420px" v-else>
              <el-button slot="append" icon="el-icon-search" @click="selectScene('scenario')"></el-button>
            </el-input>
          </el-descriptions-item>
          <!-- 集合名称 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.groupName')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.set_name}}
            </span>
            <el-input v-model.trim="ruleForm.set_name" size="mini" v-else></el-input>
          </el-descriptions-item>
          <!-- 标注内容 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.label_content')}}
              <!-- 标注内容 -->
            </template>
            <span v-if="!isEidet">
              <span v-for="(item,index) in label_content_list" :key="index">
                {{$store.getters.language === 'zh'?item.name:item.code_name}} <span v-if="index < label_content_list.length-1">,</span>
              </span>
            </span>

            <el-input size="mini" v-model.trim="ruleForm.label_content_names" disabled :placeholder="$t('aware.Please_select_label_content')" style="width:420px" v-else>
              <el-button slot="append" icon="el-icon-search" @click="selectLabel()"></el-button>
            </el-input>
          </el-descriptions-item>
          <!-- 用途 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.use')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{labelData.purpose == 'test'?'测试':'训练'}} -->
              {{labelData.purpose == 'test'? $t('aware.test') : $t('aware.train') }}
            </span>
            <el-select v-model="ruleForm.purpose" size="mini" :clearable="true" @clear="ruleForm.purpose = null"  v-else>
              <el-option
                v-for="(item,index) in set_purposeList"
                :key="index"
                :label="lang== 'zh'?item.cn_name:item.name"
                :value="item.name">
              </el-option>
            </el-select>
          </el-descriptions-item>
          <!-- 源Trip ID -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.SourceTripID')}}
            </template>
            <span>
              <span v-if="!isEidet">
                {{labelData.trip_ids}}
              </span>
              <el-input v-model="ruleForm.trip_ids" size="mini" :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'" v-else></el-input>
            </span>
          </el-descriptions-item>
          <!-- 算法类型 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.AlgorithmType')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.algorithm}}
            </span>

            <el-select v-model="ruleForm.algorithm" @change="getalgorithm" size="mini" :clearable="true" @clear="ruleForm.algorithm = null" :placeholder="$store.getters.language === 'zh'?'请选择':'Please select'" v-else>
              <el-option
                v-for="(item,index) in set_algorithmList"
                :key="index"
                :label="item.name"
                :value="item.name">
              </el-option>
            </el-select>
          </el-descriptions-item>
          <!-- 描述 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.describe')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.desc_str}}
            </span>
            <el-input v-model.trim="ruleForm.desc_str" size="mini" v-else></el-input>
          </el-descriptions-item>
          <!-- 帧数 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.frames')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.frames}}
            </span>
            <el-input-number v-model.number="ruleForm.frames" size="mini" :min="0" :step="1" step-strictly :label="$t('aware. frames')" v-else></el-input-number>
          </el-descriptions-item>
            <!-- 最后更新日期 -->
            <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.LastUpdatedDate')}}
            </template>
            <span>
              {{labelData.update_time}}
            </span>
          </el-descriptions-item>
          <!-- 时长 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('aware.duration')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{ labelData.duration_s?formatDuration(labelData.duration_s,'H:i:s'):""}} -->
              {{(labelData.duration_s||labelData.duration_s==0)?(getSFM(labelData.duration_s,'H:i:s')):''}}
            </span>
            <el-input v-model.trim="ruleForm.duration_s" size="mini" v-else></el-input>
          </el-descriptions-item>
          <!-- 物体类型 -->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('sceanrioBank.ObjectType')}}
            </template>
            <span v-if="!isEidet">
              <span v-for="(item,index) in labelData.objectNames" :key="index">
                {{item}} <span v-if="index < labelData.objectNames.length-1">,</span>
              </span>
            </span>
            <el-input size="mini" v-model.trim="ruleForm.objectNames" disabled :placeholder="$t('aware.Please_select_object')" style="width:420px" v-else>
              <el-button slot="append" icon="el-icon-search" @click="selectScene('object')"></el-button>
            </el-input>
          </el-descriptions-item>

        </el-descriptions>
        <span style="font-size:10px;color:red">
          <!-- <b>* 时长输入格式：(1) 00:00:00 (时:分:秒)  (2) 1000 (直接输入秒数)</b> -->
          <b> {{$t('aware.tips')}}</b>
        </span>
        <div style="margin-top:10px">
          <el-button type="warning" icon="el-icon-refresh" size="mini" @click="reduction" v-if="isEidet"> {{$t('aware.reduction')}} </el-button>
          <el-button type="primary" size="mini" @click.native="editPsInfo" v-if="!isEidet"> {{$t('aware.edit')}} </el-button>
          <el-button type="success" size="mini" @click.native="editPsInfoOk" v-if="isEidet"> {{$t('aware.SaveTheEditor')}} </el-button>
          <el-button type="danger" size="mini" @click="PsDelete"> {{$t('aware.delete')}} </el-button>
        </div>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px" ref="print">
      <div slot="header" class="clearfix">
        <span> {{$t('aware.Perception_scenario_list')}} </span>
      </div>
      <div>
        <div style="margin-bottom:10px">
          <el-button @click="openAddScene" size="mini" type="primary">{{$t('aware.add')}}</el-button>
          <el-button @click="importScenes" size="mini" type="primary" plain>{{$t('aware.Batch_import_labeled_files')}}</el-button>
          <el-button @click="deleteFileList" size="mini" type="danger" plain>{{$t('aware.delete')}}</el-button>
          <el-button size="mini" @click="openPerceptionScens" type="success">{{$t('aware.Export_perception_scenario')}}</el-button>
          <!-- 位置对比-九宫格 -->
          <el-button size="mini" @click="openDetail()" type="primary">{{$store.getters.language === 'zh'?'查看物体分布位置':'View object distribution'}}</el-button>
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
            :label="$t('aware.Perception_scenario_ID')"
            width="100">
            <template slot-scope="scope">
              <el-button type="text" @click="topath(scope.row)" size="mini">{{scope.row.id}}</el-button>
            </template>
          </el-table-column>
          <el-table-column
            prop="frames"
            :label="$t('aware.frames')"
            width="100">
          </el-table-column>
          <el-table-column
            prop="duration_s"
            :label="$t('aware.Duration')"
            width="120">
            <template slot-scope="scope">
              {{(scope.row.duration_s||scope.row.duration_s==0)?(getSFM(scope.row.duration_s,'H:i:s')):''}}
            </template>
          </el-table-column>
          <el-table-column
            prop="scene_id"
            :label="$t('aware.Sourc_scenario_ID')"
            width="125">
          </el-table-column>
          <el-table-column
            :label="$t('aware.Scenario_type')">
            <template slot-scope="scope">
              <span v-for="(item,index) in scope.row.scene_tree_ids" :key="index">{{lang == 'zh'?item.name:item.code_name}} <span v-if="index < scope.row.scene_tree_ids.length - 1">,</span></span>
            </template>
          </el-table-column>
          <el-table-column
            prop="label_content_ids"
            :label="$t('aware.label_content')">
            <template slot-scope="scope">
              <span v-for="(item,index) in scope.row.label_content_ids" :key="index">{{lang == 'zh'?item.name:item.code_name}} <span v-if="index < scope.row.label_content_ids.length - 1">,</span></span>
            </template>
          </el-table-column>
          <el-table-column
            prop="not_marked_file_count"
            :label="$t('aware.not_marked_file_count')"
            width="145">
          </el-table-column>
          <el-table-column
            prop="had_marked_file_count"
            :label="$t('aware.had_marked_file_count')"
            width="145">
          </el-table-column>
          <el-table-column
            prop="update_time"
            :label="$t('aware.update_time')"
            width="120">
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
    <topicInfo :topicInfoProps="topicInfoProps" v-if="topicInfoProps.dialogVisible"/>
    <importLogsVue :importLogsProps="importLogsProps" v-if="importLogsProps.dialogVisible"/>
    <dataQualit :dataQualityProps="dataQualityProps" v-if="dataQualityProps.dialogVisible"/>
    <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"></sceneTree>
    <labelContentVue :labelContentProps="labelContentProps" @setlabel="setlabel" v-if="labelContentProps.dialogVisible" />
    <addNewSceneVue :addNewSceneProps="addNewSceneProps" @reInitList="reInitList" v-if="addNewSceneProps.dialogVisible"/>
    <printVue :printProps="printProps" v-if="printProps.dialogVisible" />
    <exportPerceptionSet :exportPerceptionSetProps="exportPerceptionSetProps" v-if="exportPerceptionSetProps.dialogVisible"></exportPerceptionSet>
  </div>
</template>

<script>
import sceneTree from './senceTree.vue'
import { perception_info , set_purpose , set_algorithm , ps_put , batch_ps , databatch_scene , get_label_content , get_perception_scene_list , batch_import_marked } from '@/api/PerceptionSet'
import Registration from './Registration.vue'
import topicInfo from './topicInfo.vue'
import importLogsVue from './importLogs.vue'
import dataQualit from './dataQuality.vue'
import labelContentVue from './labelContent.vue';
import addNewSceneVue from './addNewScene.vue'
import printVue from './print.vue'
import exportPerceptionSet from './exportPerceptionSet.vue'


import actions from '@/actions/actions'
export default {
  components:{ Registration , topicInfo , importLogsVue , dataQualit , sceneTree , labelContentVue , addNewSceneVue ,printVue , exportPerceptionSet },
  data(){
    return{
      exportPerceptionSetProps:{
        dialogVisible:false,
        type:'scene',
        ids:[]
      },
      printProps:{
        dialogVisible:false
      },
      addNewSceneProps:{
        dialogVisible:false
      },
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
      editName:'编辑 Trip',
      editType:'primary',
      ruleForm:{},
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
        perception_set_id:this.$route.params.id
      },
      radio:1,
      dialogVisible:false,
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
    lang(newVal,oldVal){
      this.getPsInfo()
    }
  },
  created(){
    let self = this
    this.getPsInfo()
    this.$nextTick(()=>{
      this.getfileList()
      get_label_content().then(res=>{
        this.label_content_listAll = res.results
        this.labelContentProps.label_content_list = res.results
      })
      set_algorithm().then(res=>{
        this.set_algorithmList = res.results
      })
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
    // 九宫格
    openDetail() {
      let row = this.$route.params.id
      // console.log(row);
      let self = this
      let routeUrl = self.$router.resolve({
        name: 'perceptionRelativePosition',//修改场景搜索结果详情页路由地址
        params: {
          // id: self.$Base64.encode(JSON.stringify(params))
          id: self.$Base64.encode(JSON.stringify(row))
        }
      })
      window.open(routeUrl.href, '_blank');

    },
    openPerceptionScens(){
      if(this.exportPerceptionSetProps.ids.length > 0){
        this.exportPerceptionSetProps.dialogVisible = true
        this.exportPerceptionSetProps.ids = this.exportPerceptionSetProps.ids
        this.exportPerceptionSetProps.type = 'scene'
        this.exportPerceptionSetProps.setId = this.$route.params.id
      }else{
        this.$confirm(this.$t('aware.Export_perception_set_tips'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    getPsInfo(){
      perception_info(parseInt(this.$route.params.id)).then(res=>{
        this.labelData = res
        let names = [],tags=[]
        if(this.labelData.scene_tree_ids.length !==0){
          this.labelData.scene_tree_ids.forEach((item,index)=>{
            names.push(this.lang == 'zh'?item.name:item.code_name)
            tags.push(item.id)
          })
        }
        let objectNames=[],objTags=[]
        if(this.labelData.object_scene_tree_ids.length !==0){
          this.labelData.object_scene_tree_ids.forEach((item,index)=>{
            objectNames.push(this.lang == 'zh'?item.name:item.code_name)
            objTags.push(item.id)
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
        this.labelData.objectNames = objectNames
        this.labelData.objTags = objTags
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
          trip_ids: this.labelData.trip_ids,
          names:names.toString(),
          tags:tags,
          object_scene_tree_ids:objTags,
          objectNames:objectNames,
          label_content_ids:label_content_ids,
          label_content_names:label_content_names.toString()
        }
      }).catch(err=>{
        this.$notify({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'warning'
        });
      })
    },
    importScenes(){
      let self = this
      this.$prompt(this.$t('aware.Please_enter_the_root_directory_of_the_file'), this.$t('aware.Batch_import_labeled_files'), {
        confirmButtonText: this.$t('aware.confirm'),
        cancelButtonText: this.$t('aware.Cancel'),
        inputValidator: value => {
          if (value === "" || value === null || value.match(/^\s+$/)) {
            return false;
          }else return true
        },
        inputErrorMessage: this.$t('aware.Directory_name_cannot_be_empty')
      }).then(({ value }) => {
        batch_import_marked(parseInt(this.$route.params.id),{
          file_path:value
        }).then(res=>{
          this.printProps.data = res
          this.getfileList()
          this.$message({
            type: 'success',
            message: this.$t('aware.Import_succeeded')
          });
          let error_dom = '';
          if(res.messages.length > 0){
            res.messages.forEach((item,index)=>{
              error_dom += `
                <div style="word-wrap: break-word;width:250px;padding:7px;background:${item.type == 'warning'?'#e6a23c':'#f56c6c'};color:#fff;border-radius: 7px;font-size:14px;margin-bottom:5px">
                  <div style="color:#7211ee"><b>${this.$t('aware.Error_file')}：</b></div>
                  ${item.item}
                  <div style="color:#7211ee"><b>${this.$t('aware.Error_message')}：</b></div>
                  ${item.message}
                </div>
              `
            })
          }
          this.$notify({
            type: 'success',
            title: this.$t('aware.Registration_Information'),
            duration:0,
            dangerouslyUseHTMLString: true,
            message: `
              <div> <strong>${this.$t('aware.Set_ID')}：</strong> <b>${res.perception_set_id}</b> </div>
              <div> <strong>${this.$t('aware.Number_of_registration_files')}：</strong> <b style="color:#67c23a"> ${res.scan_count}</b> </div>
              <div> <strong>${this.$t('aware.Number_of_registration_files')}：</strong> <b style="color:#67c23a"> ${res.add_count}</b> </div>
              <div> <strong>${this.$t('aware.Number_of_scenario_recognition')}：</strong> <b style="color:#67c23a"> ${res.scene_count}</b> </div>
              <div> <strong>${this.$t('aware.Number_of_updated_files')}：</strong> <b style="color:#67c23a"> ${res.update_count}</b> </div>
              <div> <strong>${this.$t('aware.Number_of_deleted_files')}：</strong> <b style="color:#f56c6c"> ${res.delete_count}</b> </div>
              <div> <strong>${this.$t('aware.Error_number')}：</strong> <b style="color:#f56c6c"> ${res.messages.length}</b> </div>
              <div> <strong>${this.$t('aware.Registration_path')}：</strong>
                <div style="word-wrap: break-word;width:250px;padding:7px;background:#bdbfc2;color:#fff;border-radius: 7px;font-size:14px;margin-bottom:5px">${res.file_path}</div>
              </div>
              ${
                res.messages.length !==0?`
                  <div class="logDom"> <strong>${this.$t('aware.Log_details')}：</strong>
                    <div style="max-height: 500px;overflow: auto;">
                      ${error_dom}
                    </div>
                  </div>
                `:''
              }
              <button class="logBtn_pdf" style="padding:5px 10px;margin-top:10px;display: inline-block;background:#409eff;border-radius: 5px;color:#fff">${this.$t('aware.Print_log')}</button>
            `
          });
          $('.logBtn_pdf').on('click',function(){
            self.printProps.dialogVisible = true
          })
        }).catch(err=>{
          this.$message({
            type: 'error',
            // message: err.error_message.indexOf('does not exist') != -1?'文件路径不存在':err.error_message
            message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          });
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: this.$t('aware.Cancel_input')
        });
      });
    },
    topath(row){
      this.$router.push({name:'perceptionSceneDetail',params:{id:row.id}})
    },
    openAddScene(){
      this.addNewSceneProps.dialogVisible = true
      this.addNewSceneProps.perception_set_id = this.$route.params.id
    },
    reInitList(){
      this.getfileList()
    },
    getfileList(){
      this.formInline.perception_set_id = parseInt(this.$route.params.id)
      get_perception_scene_list(this.formInline).then(res=>{
        this.fileList = res.results
        this.total = res.total
      }).catch(err=>{
        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'warning'
        });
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
            names.push(this.$store.getters.language === 'zh'?this.label_content_listAll[i].name:this.label_content_listAll[i].code_name)
          }
        }
      }
      this.labelContentProps.label_content_ids = arg
      this.ruleForm.label_content_names = names.toString()
    },
    getalgorithm(){
      console.log(this.ruleForm,this.ruleForm.algorithm,'ruleForm')
    },
    selectScene(type){
      this.sceneTreeProps.type = type
      if(type == 'scenario'){
        this.sceneTreeProps.ids = this.labelData.tags
      }else{
        this.sceneTreeProps.ids = this.labelData.objTags
      }
      this.sceneTreeProps.dialogVisible = true
    },
    setSceneIds(ids,names,type,code_name){
      if(type == 'scenario'){
        this.labelData.tags = ids
        this.ruleForm.tags = ids
        this.ruleForm.names = names.toString()
        this.ruleForm.code_name = code_name.toString()


      }else{
        this.labelData.objTags = ids
        this.ruleForm.object_scene_tree_ids = ids
        this.ruleForm.objectNames = names.toString()
        this.ruleForm.object_code_name = code_name.toString()
      }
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

      // 3.解析
      var rs = dateFormat.replace('H', obj.H).replace('i', obj.i).replace('s', obj.s);
      return rs;
    },
    getName(n){
      let name = n == 'RECORDER'?'记录仪源系统':
          n == 'PRE_PROCESS'?'前处理源系统':
          n == 'EDITER'?'标注源系统':
          n == 'SCENARIO'?'场景挖掘源系统':
          n == 'PERCEPTION_SET'?'感知集合源系统':
          n == 'SCENARIO_EXPORT'?'场景导出源系统':'未知'
      return name
    },
    tableRowClassName({row, rowIndex}) {
      if(row.is_exists == 0){
        return 'warning-row';
      }
      return '';
    },
    openQuality(data_quality,data_id){
      if(data_quality == 'invalid'){
        this.$confirm(this.$t('aware.qualityIsNotuse'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton: true,
          type: 'warning'
        })
      }else{
        this.dataQualityProps.dialogVisible = true
        this.dataQualityProps.data_id = data_id
      }
    },
    handleClose(){
      this.dialogVisible = false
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
      let scene_ids = []
      val.forEach(item => {
        scene_ids.push(parseInt(item.id))
      });
      this.multipleSelection = scene_ids;
      this.exportPerceptionSetProps.ids = scene_ids
    },
    deleteFileList(){
      if(this.multipleSelection.length > 0){
        this.$confirm(this.$t('aware.deleteSceneMessage'), this.$t('aware.Tips'), {
          confirmButtonText:  this.$t('table.confirm'),
          showCancelButton:false,
          type: 'warning'
        }).then(() => {
          databatch_scene({ids:this.multipleSelection}).then(res=>{
            this.$message({
              type: 'success',
              message: this.$t('aware.Deletion_succeeded')
            });
            this.reInitList()
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: this.$t('aware.Cancel_deletion')
          });
        });
      }else{
        this.$notify({
          title: this.$t('cutIn.warning'),
          message: this.$t('aware.No_scenes_selected_for_deletion'),
          type: 'warning'
        });
      }
    },
    formatSeconds(value) {
      if(value !== 0 && value !== null){
        let result = parseInt(value)
        let h = Math.floor(result / 3600) < 10 ? '0' + Math.floor(result / 3600) : Math.floor(result / 3600);
        let m = Math.floor((result / 60 % 60)) < 10 ? '0' + Math.floor((result / 60 % 60)) : Math.floor((result / 60 % 60));
        let s = Math.floor((result % 60)) < 10 ? '0' + Math.floor((result % 60)) : Math.floor((result % 60));
        let res = '';
        if(h !== '00') res += `${h}h`;
        if(m !== '00') res += `${m}min`;
        res += `${s}s`;
        return res;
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
        trip_ids: this.labelData.trip_ids,
        names:names.length!==0?names.toString():[],
        tags:tags,
        label_content_ids:this.labelData.label_content_ids,
        label_content_names:this.labelData.label_content_names
      }
      this.$forceUpdate()
    },
    selectChanged(){
      this.$forceUpdate()
    },
    editPsInfo(){
      this.editName='保存编辑'
      this.editType='success'
      this.isEidet = true
    },
    editPsInfoOk(){
      this.editName='编辑 Trip'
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
      // time_to_sec
      ps_put(options,parseInt(this.$route.params.id)).then(res=>{
        this.$notify({
          title: this.$t('sceanrioBank.success'),
          message: this.$t('aware.editSuccess'),
          type: 'success'
        });
        this.isEidet = false
        // perception_info(parseInt(this.$route.params.id)).then(res=>{
        //   this.labelData = res
        //   let names = [],tags=[]
        //   if(this.labelData.scene_tree_ids.length !== 0){
        //     this.labelData.scene_tree_ids.forEach((item,index)=>{
        //       names.push(item.name)
        //       tags.push(item.id)
        //     })
        //   }

        //   let objectNames=[],objTags=[]
        //   if(this.labelData.object_scene_tree_ids.length !==0){
        //     this.labelData.object_scene_tree_ids.forEach((item,index)=>{
        //       objectNames.push(this.lang == 'zh'?item.name:item.code_name)
        //       objTags.push(item.id)
        //     })
        //   }
        //   this.label_content_list = res.label_content_ids
        //   let label_content_ids = []
        //   let label_content_names = []
        //   if(this.label_content_list.length !== 0){
        //     this.label_content_list.forEach((item,index)=>{
        //       label_content_ids.push(item.id)
        //       label_content_names.push(item.name)
        //     })
        //   }
        //   this.labelContentProps.label_content_ids = label_content_ids
        //   this.labelData.names = names
        //   this.labelData.tags = tags
        //   this.labelData.label_content_ids = label_content_ids
        //   this.labelData.label_content_names = label_content_names.toString()
        //   this.labelData.objectNames = objectNames
        //   this.labelData.objTags = objTags
        //   this.ruleForm = {
        //     algorithm:this.labelData.algorithm,
        //     desc_str: this.labelData.desc_str,
        //     duration_s:this.getSFM(this.labelData.duration_s,'H:i:s'),
        //     frames: parseInt(this.labelData.frames),
        //     path_perception_set: this.labelData.path_perception_set,
        //     path_scene_export: this.labelData.path_scene_export,
        //     purpose: this.labelData.purpose,
        //     register_info: this.labelData.register_info,
        //     scene_tree_ids: this.labelData.scene_tree_ids,
        //     set_name: this.labelData.set_name,
        //     trip_ids: this.labelData.trip_ids,
        //     names:this.labelData.names.toString(),
        //     tags:this.labelData.tags,
        //     names:names.toString(),
        //     tags:tags,
        //     object_scene_tree_ids:objTags,
        //     objectNames:objectNames,
        //     label_content_ids:label_content_ids,
        //     label_content_names:label_content_names.toString()
        //   }
        // })
        this.getPsInfo()
      }).catch((err)=>{
        this.$notify({
          title: this.$store.getters.language === 'zh'?'警告':'Warning',
          message: err.error_message == 'duration_s A valid integer is required.'?
            '时长格式输入错误,例：两小时三十分五十秒 = 2:30:50':err.error_message=='set_name This field may not be blank.'?
            '名称不能为空':err.error_message == 'non_field_errors The fields set_name must make a unique set.'?
            '名称重复':err.error_message,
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
      this.$confirm(this.$t('aware.deleteSetInfo'), this.$t('aware.Tips'), {
        confirmButtonText: this.$t('aware.confirm'),
        cancelButtonText: this.$t('aware.Cancel'),
        type: 'warning'
      }).then(() => {
        let params={
          ids:[parseInt(this.$route.params.id)]
        }
        batch_ps(params).then(res=>{
          this.$message({
            type: 'success',
            message: this.$t('aware.Deletion_succeeded')
          });
          this.closeSelectedTag()
          this.$router.push({name:'perceptionList'})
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
      this.getfileList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.formInline.offset = (val-1)*this.formInline.limit
      this.getfileList()
    },
    gettopicInfo(row){
      if(row.topic_count == 0){
        this.$message({
          message: this.$t('aware.Content_information_is0'),
          type: 'warning'
        });
      }else if(row.topic_count>0){
        this.topicInfoProps.dialogVisible = true
        this.topicInfoProps.row = row
      }
    },
    // formatSeconds(value) {
    //   var theTime = parseInt(value);// 需要转换的时间 秒
    //   var theTime1 = 0;// 分
    //   var theTime2 = 0;// 小时
    //   var theTime3 = 0;// 天
    //   if(theTime > 60) {
    //     theTime1 = parseInt(theTime/60);
    //     theTime = parseInt(theTime%60);
    //     if(theTime1 > 60) {
    //     theTime2 = parseInt(theTime1/60);
    //     theTime1 = parseInt(theTime1%60);
    //     if(theTime2 > 24){
    //       //大于24小时
    //       theTime3 = parseInt(theTime2/24);
    //       theTime2 = parseInt(theTime2%24);
    //     }
    //     }
    //   }
    //   var result = '';
    //   if(theTime > 0){
    //     result = ""+parseInt(theTime)+"";
    //   }
    //   if(theTime1 > 0) {
    //     result = ""+parseInt(theTime1)+":"+result;
    //   }
    //   if(theTime2 > 0) {
    //     result = ""+parseInt(theTime2)+":"+result;
    //   }
    //   if(theTime3 > 0) {
    //     result = ""+parseInt(theTime3)+":"+result;
    //   }
    //   return result;
    // },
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
  .logBtn_pdf{
    display: inline-block;
    padding: 5px 10px;
    margin-top:5px;
    border-radius: 5px;
  }
}
</style>
