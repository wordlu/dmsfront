<template>
  <div id="createdTask">
    <el-dialog
      :title="$t('TableListName.AddTask')"
      :visible.sync="addTaskProps.dialogVisible"
      width="60%"
      top="20px"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('taskmanagementList.TaskName')" prop="task_desc">
            <el-input size="mini" style="width:200px" v-model.trim="ruleForm.task_desc" :placeholder="$t('taskmanagementList.TaskName')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('route.area')" prop="area">
            <el-select size="mini" v-model="ruleForm.area" @change="getAreaRoutes(ruleForm.area)" :placeholder="$t('taskmanagementList.Pleaseselectarea')">
              <el-option v-for="(item,index) in areaData" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('KPI_management.Route')">
            <el-select style="width:200px" size="mini" v-model="ruleForm.route_id" :placeholder="$t('taskmanagementList.Please_select_route')" :clearable="true" @clear="delete ruleForm.route_id">
              <el-option
                v-for="(item,index) in routes"
                :key="index"
                :label="item.route_name"
                :value="item.route_id">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('taskmanagementList.period')">
            <el-form-item>
              <el-date-picker
                v-model="ruleForm.date"
                type="daterange"
                align="right"
                size="mini"
                unlink-panels
                range-separator="-"
                :start-placeholder="$t('taskmanagementList.StartDate')"
                :end-placeholder="$t('taskmanagementList.EndDate')"
                value-format="yyyy-MM-dd"
                @change="getStartandEndTime(ruleForm.date)"
                :picker-options="pickerOptions">
              </el-date-picker>
            </el-form-item>
          </el-form-item>

          <el-form-item :label="$t('taskmanagementList.vehicle')">
            <el-select v-model="ruleForm.vehicle_id" size="mini" :clearable="true" @clear="delete ruleForm.vehicle_id">
              <el-option
                v-for="item in vehicleList"
                :key="item.value"
                :label="item.vehicle_model+' - '+item.vehicle_identity"
                :value="item.vehicle_id">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item  :label="$t('new.device_combination_id')">
            <el-select v-model="ruleForm.device_combination_id"  :clearable="true" @clear="delete ruleForm.device_combination_id">
              <el-option v-for="(item,index) in DeviceCombinationList" :key="index" :label="item.name_user_def" :value="item.device_combination_id"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('TableListName.driver_name_cn')">
            <el-select style="width:200px" size="mini" v-model="ruleForm.driver_id" :clearable="true" @clear="delete ruleForm.driver_id">
              <el-option
                v-for="(item,index) in participants"
                :key="index"
                :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                :value="item.participant_id">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('TableListName.recorder_name_cn')">
            <el-select style="width:200px" size="mini" v-model="ruleForm.recorder_id" :clearable="true" @clear="delete ruleForm.recorder_id">
              <el-option
                v-for="(item,index) in participants"
                :key="index"
                :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                :value="item.participant_id">
              </el-option>
            </el-select>
          </el-form-item>

          <!-- <el-form-item :label="$t('taskmanagementList.AcquisitionDataProcessingMode')" prop="task_type">
            <el-radio v-model="ruleForm.task_type" :label="task_type[0].key">{{$t('taskmanagementList.automatic')}}</el-radio>
            <el-radio v-model="ruleForm.task_type" :label="task_type[1].key">{{$t('taskmanagementList.Manual')}}</el-radio>
            <span v-if="ruleForm.task_type == 'Auto'" style="color:red;font-size:12px">{{$t('taskmanagementList.automaticInfo')}}</span>
            <span v-else style="color:red;font-size:12px">{{$t('taskmanagementList.ManualInfo')}}</span>
          </el-form-item> -->

          <el-form-item :label="$t('taskmanagementList.note')" prop="task_comment">
            <el-input type="textarea" v-model="ruleForm.task_comment"></el-input>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">{{$t('KPI_management.Created')}}</el-button>
            <!-- <el-button @click="resetForm('ruleForm')">{{$t('KPI_management.Reset')}}</el-button> -->
            <el-button @click="addTaskProps.dialogVisible = false">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { inPlanSelectRoute , getParticipant , addTask , getVehicle , scen_detect_conf , get_Dut_device , getArea } from '@/api/tagging'
import { collection_task_create } from '@/api/collection'
import { getDeviceCombinationList } from '@/api/resources'
export default {
  props:{
    addTaskProps:{
      type:Object
    }
  },
  data(){
    return{
      routes:[],
      participants:[],
      vehicleList:[],
      areaData:[],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        },
        shortcuts: [{
          text: this.$t('Resourcemanagement.lastWeek'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastThreeMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      DeviceCombinationList:[],
      scen_detect_conf:[],
      device:[],
      task_type:[
        {
          label:'自动',
          message:'(对原始文件自动进行算法处理)',
          key:'Auto'
        },{
          label:'手动',
          message:'(数据已经过融合算法处理)',
          key:'Manual'
        }
      ],
      ruleForm: {},
      rules: {
        area: [
          { required: true,message:this.$t('new.Please_enter_the_area_name'), trigger: 'change' }
        ],
        task_desc: [
          { required: true, trigger: 'blur',message:this.$t('new.Please_enter_the_task_name') },
          { min: 1, max: 1024, message: this.$t('new.characters_in_length'), trigger: 'blur' }
        ],
        task_comment: [
          { min: 1, max: 1024, message: this.$t('new.characters_in_length'), trigger: 'blur' }
        ]
      }
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    let self = this
    getArea().then(res=>{
      this.areaData = res.message
      self.getAreaRoutes(this.ruleForm.area)
    }).catch(err=>{
      console.log(err)
    })
    getParticipant().then(res=>{
      self.participants = res.message
    }).catch(err=>{
      console.log(err)
    })
    getVehicle().then(res=>{
      // this.ruleForm.vehicle = res.message[0].vehicle_id
      self.vehicleList = this.deWeightFour(res.message)
    }).catch(err=>{
      console.log(err)
    })
    scen_detect_conf().then(res=>{
      self.scen_detect_conf = res.message
    }).catch(err=>{
      console.log(err)
    })
    get_Dut_device().then(res=>{
      self.device = res.message
    }).catch(err=>{
      console.log(err)
    })
    getDeviceCombinationList().then(res=>{
      this.DeviceCombinationList = res.message
    })

  },
  methods:{
    getAreaRoutes(area){
      let self = this
      delete this.ruleForm.route_id
      this.areaData.forEach(item=>{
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
    deWeightFour(arr4) {
      let obj = {};
      let NewArr4 = arr4.reduce(function(a, b) {
          obj[b.vehicle_identity] ? '' : obj[b.vehicle_identity] = true && a.push(b);
          return a;
      }, [])
      return NewArr4;
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if(this.addTaskProps.plan_id){
            this.ruleForm.plan = this.addTaskProps.plan_id
          }
          collection_task_create(this.removeProperty(this.ruleForm)).then(res=>{
            this.$notify({
              title: this.$t('sceanrioBank.success'),
              message: this.$t('new.Createdsuccessfully'),
              type: 'success'
            });
            this.addTaskProps.dialogVisible = false
            this.$emit('addsuccessed',true)
          }).catch((err)=>{
             this.$notify({
                title: this.$t('cutIn.warning'),
                message: this.$t('new.Please_check_whether_the_task_name_is_duplicate'),
                type: 'warning'
              });
          })
          return false;
        }
      });
    },
    getStartandEndTime(date){
      if(date == null){
        this.ruleForm.start_datetime = null
        this.ruleForm.end_datetime = null
      }else{
        this.ruleForm.start_datetime = date[0]
        this.ruleForm.end_datetime = date[1]
      }
    },
    removeProperty(obj) {
      Object.keys(obj).forEach(item => {
        if (obj[item] === '' || obj[item] === undefined || obj[item] === null || obj[item] === 'null'|| obj[item].length === 0) delete obj[item]
      })
      return obj
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style lang="stylus">
#createdTask{
  .el-dialog__body{
    padding 15px 20px
  }
  .el-form-item{
    margin-bottom 15px
  }
}
</style>
