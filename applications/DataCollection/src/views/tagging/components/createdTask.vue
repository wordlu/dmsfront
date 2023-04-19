<template>
  <div id="createdTask">
    <el-dialog
      :title="$t('TableListName.AddTask')"
      :visible.sync="porpsCreated_task.dialogVisible"
      width="60%"
      top="20px"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('taskmanagementList.TaskName')">
            <el-input size="mini" style="width:200px" v-model.trim="ruleForm.task_desc" :placeholder="$t('taskmanagementList.TaskName')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('route.area')">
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
            <el-button @click="porpsCreated_task.dialogVisible = false">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { inPlanSelectRoute , getParticipant , addTask , getVehicle , scen_detect_conf , get_Dut_device , getArea } from '@/api/tagging'
export default {
  props:{
    porpsCreated_task:{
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
    let self = this
    this.ruleForm.area = this.porpsCreated_task.data.area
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

  },
  methods:{
    getAreaRoutes(area){
      let self = this
      console.log(area,this.areaData,'area')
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
          let params = {
            area:this.ruleForm.area,
            plan:this.porpsCreated_task.data.plan_id == ''?null:this.porpsCreated_task.data.plan_id,
            route_id:this.ruleForm.route == ''?null:this.ruleForm.route,
            recorder_id:this.ruleForm.recorder == ''?null:this.ruleForm.recorder,
            driver_id:this.ruleForm.driver == ''?null:this.ruleForm.driver,
            start_datetime:this.ruleForm.date[0],
            end_datetime:this.ruleForm.date[1],
            task_desc:this.ruleForm.task_desc,
            task_comment:this.ruleForm.task_comment,
            is_finished:0,
            vehicle_id:this.ruleForm.vehicle == ''?null:this.ruleForm.vehicle,
            duts:this.ruleForm.device.join(','),
            task_type:this.ruleForm.task_type
            // config_id:this.ruleForm.sdc
          }
          console.log(params,'params')
          this.vehicleList.forEach((item,index)=>{
            if(item.vehicle_identity == this.ruleForm.vehicle){
              params.vehicle_id = item.vehicle_id
            }
          })
          addTask(params).then(res=>{
            if(res.status_code == 200){
              this.porpsCreated_task.dialogVisible = false
              this.$emit('getCreated_TaskData','ok')
              this.$notify({
                title: this.$t('sceanrioBank.success'),
                message: this.$t('sceanrioBank.addSuccess'),
                type: 'success'
              });
            }
          }).catch(err=>{
            console.log(err)
          })
        } else {
          this.$notify.error({
            title: this.$t('sceanrioBank.fail'),
            message: this.$t('sceanrioBank.addFailed')
          });
          return false;
        }
      });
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
