<template>
  <div id="updatePlan">
    <el-dialog
      :title="$t('taskmanagementList.updatePlan')"
      :visible.sync="porpsUpdate_plan.dialogVisible"
      top="30px"
      width="60%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
          <el-form-item :label="$t('TableListName.Plan_desc')" prop="plan_desc">
            <el-input size="mini" style="width:200px" v-model.trim="ruleForm.plan_desc"></el-input>
          </el-form-item>
          <el-form-item :label="$t('route.area')">
            <el-select size="mini" v-model="ruleForm.area">
              <el-option v-for="(item,index) in areaData" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="采集车辆" prop="vehicle">
            <el-select size="mini" v-model="ruleForm.vehicle" disabled>
              <el-option :label="porpsUpdate_plan.data.vehicle_model+' - '+porpsUpdate_plan.data.vehicle_identity" :value="porpsUpdate_plan.data.vehicle_id"></el-option>
            </el-select>
          </el-form-item> -->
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
                :picker-options="$store.getters.language === 'zh'?pickerOptions:pickerOptions_en">
              </el-date-picker>
            </el-form-item>
          </el-form-item>
          <el-form-item :label="$t('TableListName.Distance_km')">
            <el-input-number size="mini" v-model="ruleForm.distance_km" :min="0"></el-input-number> km
          </el-form-item>
          <el-form-item :label="$t('TableListName.Duration_h')">
            <el-input-number size="mini" v-model="ruleForm.duration_h" :min="0"></el-input-number> h
          </el-form-item>
          <el-form-item>
            <el-button size="small" type="primary" @click="submitForm('ruleForm')">{{$t('TableListName.Revise')}}</el-button>
            <!-- <el-button size="small" @click="resetForm('ruleForm')">{{$t('KPI_management.Reset')}}</el-button> -->
            <el-button size="small" @click="updateCancel()">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { createdCollection_plan , getArea , getVehicle , updateCollection_plan } from '@/api/tagging'
import { ERROR } from 'dropzone';

export default {
  props:{
    porpsUpdate_plan:{
      type:Object
    }
  },
  data(){
    return{
      areaData:[],
      vehicleData:[],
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
      ruleForm: {
        area: this.porpsUpdate_plan.data.area,
        // vehicle:[],
        vehicle:this.porpsUpdate_plan.data.vehicle_id,
        date: [this.porpsUpdate_plan.data.start_date,this.porpsUpdate_plan.data.end_date],
        distance_km:this.porpsUpdate_plan.data.distance_km,
        duration_h:this.porpsUpdate_plan.data.duration_h,
        plan_desc:this.porpsUpdate_plan.data.plan_desc
      },
      rules: {
        area: [
          { required: true, message: '请选择活动区域', trigger: 'change' }
        ],
        // vehicle: [
        //   { type: 'array',required: true, message: '请选择采集车辆', trigger: 'change' }
        // ],
        vehicle: [
          { required: true, message: '请选择采集车辆', trigger: 'change' }
        ],
        date: [
          {type: 'array', required: true, message: '请选择日期', trigger: 'change' }
        ],
        distance_km: [
          { required: true, message: '请填写里程', trigger: 'change' }
        ],
        duration_h: [
          { required: true, message: '请填写估计用时', trigger: 'change' }
        ],
        plan_desc: [
          { required: true, message: '请填写计划说明', trigger: 'blur' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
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
    console.log(this.porpsUpdate_plan,'this.porpsUpdate_plan')
    getArea().then(res=>{
      this.areaData = res.message
    }).catch(err=>{
      console.log(err)
    })
    getVehicle().then(res=>{
      this.vehicleData = res.message
      this.vehicleData.forEach(item=>{
        if(item.vehicle_identity == this.porpsUpdate_plan.data.vehicle_identity){
          this.$set(this.porpsUpdate_plan.data,'vehicle_id',item.vehicle_id)
        }
      })
    }).catch(err=>{
      console.log(err)
    })
    this.ruleForm.area = this.porpsUpdate_plan.data.area
  },
  mounted(){

  },
  methods:{
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          this.porpsUpdate_plan.dialogVisible = false
          done();
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$set(this.ruleForm,'plan_id',this.porpsUpdate_plan.data.plan_id)
          this.$set(this.resetForm,'plan_status',0)
          this.ruleForm.start_date = this.ruleForm.date[0]
          this.ruleForm.end_date = this.ruleForm.date[1]
          updateCollection_plan(this.ruleForm).then(res=>{
            this.$notify({
              title:  this.$store.getters.language === 'zh'?'成功':'successfully',
              message: '计划修改成功',
              type: 'success'
            });
            this.$emit('getUpdate_planData','ok')
            this.porpsUpdate_plan.dialogVisible = false
          }).catch(err=>{
            this.$notify.error({
              title: '错误',
              message: `计划添加失败 err:${err}`
            });
          })
        } else {
          this.$notify.error({
            title: '错误',
            message: `提交失败!!`
          });
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    updateCancel(){
      this.porpsUpdate_plan.dialogVisible = false
    }
  }
}
</script>
