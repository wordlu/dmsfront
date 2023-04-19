<template>
  <div id="updateTask">
    <el-dialog
      title="更新任务"
      :visible.sync="transmitUpdate.dialogVisible"
      top="20px"
      width="70%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('taskmanagementList.TaskName')"  prop="task_desc">
            <el-input size="mini" style="width:200px" v-model.trim="ruleForm.task_desc" :placeholder="$t('taskmanagementList.TaskName')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('route.area')" prop="area">
            <el-select size="mini" v-model="ruleForm.area" @change="getAreaRoutes(ruleForm.area)" :placeholder="$t('taskmanagementList.Pleaseselectarea')">
              <el-option v-for="(item,index) in areaData" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('KPI_management.Route')">
            <el-select style="width:200px" size="mini" v-model="ruleForm.route" :placeholder="$t('taskmanagementList.Please_select_route')">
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
                :picker-options="pickerOptions">
              </el-date-picker>
            </el-form-item>
          </el-form-item>

          <el-form-item :label="$t('taskmanagementList.vehicle')">
            <el-select v-model="ruleForm.vehicle" size="mini">
              <el-option
                v-for="item in vehicleList"
                :key="item.value"
                :label="item.vehicle_model+' - '+item.vehicle_identity"
                :value="item.vehicle_id">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('taskmanagementList.DUT')">
            <el-select style="width:200px" multiple size="mini" v-model="ruleForm.device">
              <el-option
                v-for="(item,index) in device"
                :key="index"
                :label="item.device_provider"
                :value="item.device_id">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('TableListName.driver_name_cn')">
            <el-select style="width:200px" size="mini" v-model="ruleForm.driver">
              <el-option
                v-for="(item,index) in participants"
                :key="index"
                :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                :value="item.participant_id">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('TableListName.recorder_name_cn')">
            <el-select style="width:200px" size="mini" v-model="ruleForm.recorder">
              <el-option
                v-for="(item,index) in participants"
                :key="item.participant_id"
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
            <el-button type="primary" @click="submitForm('ruleForm')">{{$t('TableListName.Revise')}}</el-button>
            <!-- <el-button @click="resetForm('ruleForm')">{{$t('KPI_management.Reset')}}</el-button> -->
            <el-button @click="transmitUpdate.dialogVisible = false">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { inPlanSelectRoute , getParticipant , getVehicle , scen_detect_conf , get_Dut_device , getArea , get_Task_info ,partial_update } from '@/api/tagging'
export default {
  props:{
    transmitUpdate:{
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
      ruleForm: {
        area: null,
        route: '',
        date: [],
        vehicle:'',
        driver: '',
        recorder: '',
        task_desc: '',
        task_comment:'',
        sdc:1,
        device:[],
        task_type:'Auto'
      },
      rules: {
        area: [
          { required: true,message:'', trigger: 'change' }
        ],
        region: [
          { required: true,  trigger: 'change' }
        ],
        date: [
          { type: 'array', required: true, trigger: 'change' }
        ],
        sdc:[
          { required: true, trigger: 'change' }
        ],
        route: [
          { required: true, trigger: 'change' }
        ],
        driver: [
          { required: true, trigger: 'change' }
        ],
        recorder: [
          { required: true, trigger: 'change' }
        ],
        task_desc: [
          { required: true, trigger: 'blur' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        task_comment: [
          { min: 0, max: 250, message: this.$store.getters.language === 'zh'?'长度在 0 到 250 个字符':'The value contains 0 to 250 characters', trigger: 'blur' }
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
    console.log(this.transmitUpdate,'transmitUpdate')
    let self = this
    get_Task_info(this.transmitUpdate.data).then(res=>{
      let duts = []
      res.data.duts.forEach(item=>{
        duts.push(item.device_id)
      })
      this.ruleForm = {
        area: res.data.area,
        route: res.data.route_id,
        date: [res.data.start_datetime,res.data.end_datetime],
        vehicle:res.data.vehicle_id,
        driver: res.data.driver_id,
        recorder: res.data.recorder_id,
        task_desc: res.data.task_desc,
        task_comment:res.data.task_comment,
        device:duts,
        task_type:'Auto'
      }
      self.getAreaRoutes(res.data.area,true)
    })
    getArea().then(res=>{
      this.areaData = res.message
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

  },
  mounted(){

  },
  methods:{
    getAreaRoutes(area,first){
      let self = this
      this.areaData.forEach(item=>{
        if(item.area_id == area){
          inPlanSelectRoute(item.area_name).then(res=>{
            if(!first){
              self.ruleForm.route = null
            }
            self.routes = res.message
          }).catch(err=>{
            console.log(err)
          })
        }
      })
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log(this.ruleForm.device,'this.ruleForm.device')
          this.transmitUpdate.dialogVisible = false
          let params = {
            task_id:this.transmitUpdate.data.task_id,
            area:this.ruleForm.area,
            plan:this.transmitUpdate.data.plan_id,
            route_id:this.ruleForm.route == ''?null:this.ruleForm.route,
            recorder_id:this.ruleForm.recorder == ''?null:this.ruleForm.recorder,
            driver_id:this.ruleForm.driver == ''?null:this.ruleForm.driver,
            start_datetime:this.ruleForm.date[0],
            end_datetime:this.ruleForm.date[1],
            task_desc:this.ruleForm.task_desc,
            task_comment:this.ruleForm.task_comment,
            is_finished:0,
            vehicle_id:this.ruleForm.vehicle == ''?null:this.ruleForm.vehicle,
            duts:this.ruleForm.device.length == 0?null:this.ruleForm.device.join(','),
            task_type:this.ruleForm.task_type
          }
          partial_update(params).then(res=>{
            if(res.message == 'Update succeeded'){
              this.$notify({
                title:  this.$store.getters.language === 'zh'?'成功':'successfully',
                message: '修改成功',
                type: 'success'
              });
            }
          })
        } else {
          console.log('error submit!!');
          this.$notify({
            title: this.$store.getters.language === 'zh'?'警告':'Warning',
            message: '请填写必填项',
            type: 'warning'
          });
          return false;
        }
      });
    },
    resetForm(formName) {
      // this.$refs[formName].resetFields();
      this.transmitUpdate.dialogVisible = false
    },
    deWeightFour(arr4) {
      let obj = {};
      let NewArr4 = arr4.reduce(function(a, b) {
          obj[b.vehicle_identity] ? '' : obj[b.vehicle_identity] = true && a.push(b);
          return a;
      }, [])
      return NewArr4;
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style>

</style>
