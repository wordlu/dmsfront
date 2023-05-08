<template>
  <div id="addTrip">
    <!--  :before-close="handleClose" -->
      <el-dialog
        :title="$t('new.add')"
        :visible.sync="addTripProp.dialogVisible"
        width="45%">
        <div>
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
            <el-form-item :label="$t('new.tripname')" prop="trip_name">
              <el-input v-model.trim="ruleForm.trip_name"></el-input>
            </el-form-item>
            <el-form-item  :label="$t('new.area')">
              <el-select v-model="ruleForm.area" @change="getAreaList(ruleForm.area)" :clearable="true" @clear="delete ruleForm.area;routes=[];delete ruleForm.route;">
                <el-option v-for="(item,index) in Area" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('new.route')" v-if="isShow">
              <el-select v-model="ruleForm.route"  :clearable="true" @clear="delete ruleForm.route" @change="selectChanged">
                <el-option v-for="(item,index) in routes" :key="index" :label="item.route_name" :value="item.route_id"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('new.timeRange')">
              <el-date-picker
                v-model="ruleForm.date"
                type="datetimerange"
                align="right"
                size="mini"
                unlink-panels
                range-separator="-"
                :start-placeholder="$t('taskmanagementList.StartDate')"
                :end-placeholder="$t('taskmanagementList.EndDate')"
                value-format="yyyy-MM-dd HH:mm:ss"
                @change="getStartandEndTime(ruleForm.date)"
                :picker-options="$store.getters.language === 'zh'?pickerOptions:pickerOptions_en"
                :default-time="['12:00:00', '08:00:00']">
              </el-date-picker>
            </el-form-item>
            <!-- 场景类型新增 -->
            <el-form-item  :label="$t('new.Scenario_type')">
              <el-input v-model="ruleForm.names" disabled  style="width:420px" :clearable="true" @clear="delete ruleForm.environment_scene_tree_ids;delete ruleForm.names">
                <el-button slot="append" @click.native="selectScene()" icon="el-icon-search">{{$t('new.choose')}}</el-button>
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('new.Data_source_type')">
              <el-select v-model="ruleForm.data_source_type"  :clearable="true" @clear="delete ruleForm.data_source_type">
                <el-option
                  v-for="(item,index) in data_source_type_list"
                  :key="index"
                  :label="lang == 'zh'?item.label:item.name"
                  :value="item.name">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item  :label="$t('new.vehicle_id')" v-if="isShow">
              <el-select v-model="ruleForm.vehicle_id"  :clearable="true" @clear="delete ruleForm.vehicle_id">
                <el-option
                  v-for="item in Vehicle"
                  :key="item.vehicle_id"
                  :label="item.vehicle_model+' - '+item.vehicle_identity"
                  :value="item.vehicle_id">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item  :label="$t('new.device_combination_id')" v-if="isShow">
              <el-select v-model="ruleForm.device_combination_id"  :clearable="true" @clear="delete ruleForm.device_combination_id">
                <el-option
                  v-for="item in DeviceCombinationList"
                  :key="item.device_combination_id"
                  :label="item.name_user_def"
                  :value="item.device_combination_id">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item  :label="$t('new.driver_id')" v-if="isShow">
              <el-select v-model="ruleForm.driver"  :clearable="true" @clear="delete ruleForm.driver">
                <el-option
                  v-for="item in Participant"
                  :key="item.participant_id"
                  :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                  :value="item.participant_id">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item  :label="$t('new.TaggingUser')" v-if="isShow">
              <el-select v-model="ruleForm.recorder"  :clearable="true" @clear="delete ruleForm.recorder">
                <el-option
                  v-for="item in Participant"
                  :key="item.participant_id"
                  :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                  :value="item.participant_id">
                </el-option>
              </el-select>
            </el-form-item>

            <!-- <el-form-item label="根目录">
              <el-input v-model.trim="ruleForm.file_root_directory"></el-input>
            </el-form-item> -->
            <el-form-item>
              <el-button type="primary" @click="submitForm('ruleForm')">
                <!-- 创建 -->
                {{$t('new.create')}}
              </el-button>
              <el-button @click="resetForm('ruleForm')">{{$t('new.Cancel')}}</el-button>
            </el-form-item>
          </el-form>
        </div>

      </el-dialog>
      <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"/>
  </div>
</template>

<script>
import { getParticipant , getVehicle , getArea , inPlanSelectRoute } from '@/api/tagging'
import { getDeviceCombinationList } from '@/api/resources'
import { data_source_type , trip_add } from '@/api/trip'
import sceneTree from './senceTree.vue'
import Cookies from 'js-cookie'
export default {
  components:{ sceneTree },
  props:{
    addTripProp:{
      type:Object
    }
  },
  data() {
    return {
      sceneTreeProps:{
        dialogVisible:false,
        names:[],
        ids:[]
      },
      ruleForm: {
        data_source_type:'VEHICLE'
      },
      rules: {
        isShow:false,
        trip_name:[
          { required: true, message: this.$t('new.Please_enter_the_trip_name'), trigger: 'blur' },
          { min: 1, max: 64, message: this.$t('new.charactersLength'), trigger: 'blur' }
        ]
        // name: [
        //   { required: true, message: '请输入活动名称', trigger: 'blur' },
        //   { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        // ],
        // region: [
        //   { required: true, message: '请选择活动区域', trigger: 'change' }
        // ],
        // date1: [
        //   { type: 'date', required: true, message: '请选择日期', trigger: 'change' }
        // ],
        // date2: [
        //   { type: 'date', required: true, message: '请选择时间', trigger: 'change' }
        // ],
        // type: [
        //   { type: 'array', required: true, message: '请至少选择一个活动性质', trigger: 'change' }
        // ],
        // resource: [
        //   { required: true, message: '请选择活动资源', trigger: 'change' }
        // ],
        // desc: [
        //   { required: true, message: '请填写活动形式', trigger: 'blur' }
        // ]
      },
      Participant:[],
      Vehicle:[],
      Area:[],
      DeviceCombinationList:[],
      routes:[],
      data_source_type_list:[{id: 1,label: "车端",name: "VEHICLE"}],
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
      pickerOptions_en: {
        shortcuts: [{
          text: 'Nearly a week',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: 'Nearly a month',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: 'Nearly three month',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
    };
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  created(){
    // let WEB_CONFIGURE = JSON.parse(Cookies.get('WEB_CONFIGURE'))
    // this.isShow = WEB_CONFIGURE.configurePermissions.functions[0].visible?WEB_CONFIGURE.configurePermissions.functions[0].visible:false
    let WEB_CONFIGURE = this.$CommandInfoIsVisible
    WEB_CONFIGURE.forEach(item=>{
        if(item.component==='dataCollection'&& item.visible == 1){
          this.isShow = true
        }
    })
    // this.isShow = WEB_CONFIGURE.configurePermissions.functions[0].visible?WEB_CONFIGURE.configurePermissions.functions[0].visible:false
  },
  mounted(){
    this.$nextTick(()=>{
      getParticipant().then(res=>{
        this.Participant = res.message
        // alert(1)
        // console.log(res);
        // console.log(this.Participant[0].participant_name_cn);
      })
      getVehicle().then(res=>{
        this.Vehicle = res.message
      })
      getArea().then(res=>{
        this.Area = res.message
        this.getAreaList(null)
      })
      getDeviceCombinationList().then(res=>{
        this.DeviceCombinationList = res.message
      })

      data_source_type().then(res=>{
        res.forEach((item,index)=>{
          if(item.name == 'VEHICLE'){
            item.label = '车端'
          }else if(item.name == 'ROAD'){
            item.label = '路端'
          }
        })
        return
        // 隐藏路端 直接对data_source_type_list进行赋值
        this.data_source_type_list = res
      })
    })

  },
  methods: {
    selectScene(){
      this.sceneTreeProps.ids = this.ruleForm.environment_scene_tree_ids
      this.sceneTreeProps.dialogVisible = true
    },
    setSceneIds(ids,names){
      this.ruleForm.environment_scene_tree_ids = ids
      this.ruleForm.names = names
    },
    selectChanged(){
      this.$forceUpdate()
    },
    getStartandEndTime(date){
      console.log(date)
      this.ruleForm.starttime = date[0]
      this.ruleForm.endtime = date[1]
    },
    getAreaList(area){
      let self = this
      this.Area.forEach(item=>{
        if(item.area_id == area){
          inPlanSelectRoute(item.area_name).then(res=>{
            self.routes = res.message
            self.ruleForm.route = null
          }).catch(err=>{
            console.log(err)
          })
        }
      })
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if(this.addTripProp.web_task_id){
            this.ruleForm.web_task_id = this.addTripProp.web_task_id
          }
          trip_add(this.ruleForm).then(res=>{
            this.$message({
              message: this.$t('new.Createdsuccessfully'),
              type: 'success'
            });
            this.$emit('Destroyframe',true)
            this.$emit('addsuccessed',true)
            this.addTripProp.dialogVisible = false
          }).catch(err=>{
            this.$notify({
              title: this.$t('cutIn.warning'),
              message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
              type: 'warning'
            });
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.addTripProp.dialogVisible = false
      this.$emit('Destroyframe')
    }
  }
}
</script>

<style>

</style>
