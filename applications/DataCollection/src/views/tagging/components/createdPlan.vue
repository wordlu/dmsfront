<template>
  <div id="createdPlan">
    <el-dialog
      title="Created Plan"
      :visible.sync="porpsCreated_plan.dialogVisible"
      width="60%"
      top="30px"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
          <el-form-item :label="$t('TableListName.Plan_desc')"  prop="plan_desc">
            <el-input size="mini" style="width:200px" v-model.trim="ruleForm.plan_desc" :placeholder="$t('TableListName.Plan_desc')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('route.area')">
            <el-select size="mini" v-model="ruleForm.area" :placeholder="$t('taskmanagementList.Pleaseselectarea')">
              <el-option v-for="(item,index) in areaData" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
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
          <el-form-item :label="$t('TableListName.Distance_km')">
            <el-input-number size="mini" v-model="ruleForm.distance_km" :min="0"></el-input-number> km
          </el-form-item>
          <el-form-item :label="$t('TableListName.Duration_h')">
            <el-input-number size="mini" v-model="ruleForm.duration_h" :min="0"></el-input-number> h
          </el-form-item>
          <el-form-item>
            <el-button size="small" type="primary" @click="submitForm('ruleForm')">{{$t('KPI_management.Created')}}</el-button>
            <!-- <el-button size="small" @click="resetForm('ruleForm')">{{$t('KPI_management.Reset')}}</el-button> -->
            <el-button size="small" @click="createdCancel(porpsCreated_plan)">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { createdCollection_plan , getArea } from '@/api/tagging'
import { partial_update } from '@/api/kpi'
export default {
  props:{
    porpsCreated_plan:{
      type:Object
    }
  },
  data(){
    return{
      areaData:[],
      ruleForm: {
        area: null,
        date: [],
        distance_km:'',
        duration_h: '',
        plan_desc: ''
      },
      rules: {
        area: [
          { required: true,message:'', trigger: 'change' }
        ],
        date: [
          {type: 'array', required: true, trigger: 'change' }
        ],
        distance_km: [
          { required: true, trigger: 'change' }
        ],
        duration_h: [
          { required: true, trigger: 'change' }
        ],
        plan_desc: [
          { required: true, trigger: 'blur' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ]
      },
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
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    getArea().then(res=>{
      this.areaData = res.message
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          let self = this
          self.porpsCreated_plan.dialogVisible = false
        })
        .catch(_ => {});
    },
    createdCancel(v){
      let self = this
      self.porpsCreated_plan.dialogVisible = false
    },
    submitForm(formName) {
      let self = this
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if(this.ruleForm.plan_desc.trim().length !== 0){
            let params = {
              area:this.ruleForm.area,
              distance_km:this.ruleForm.distance_km,
              duration_h:this.ruleForm.duration_h,
              distance_km:this.ruleForm.distance_km,
              plan_desc:this.ruleForm.plan_desc,
              start_date:this.ruleForm.date[0],
              end_date:this.ruleForm.date[1],
              plan_status:0
            }
            createdCollection_plan(params).then(res=>{
              if(res.status_code == 200){
                self.porpsCreated_plan.dialogVisible = false
                self.$notify({
                  title: this.$t('sceanrioBank.success'),
                  message: this.$t('sceanrioBank.addSuccess'),
                  type: 'success'
                });
                self.$emit('getCreated_planData',1)
              }
            }).catch(err=>{
              this.$notify.error({
                title: this.$t('sceanrioBank.fail'),
                message: this.$t('sceanrioBank.addFailed')
              });
            })
            if(self.porpsCreated_plan.id != ''){
              partial_update(self.porpsCreated_plan.id).then(res=>{
                console.log(res)
              }).catch(err=>{
                console.log(err)
              })
              self.$router.push({path:'/dataManagement/KPI/tasklist'})
            }
          }else{
            this.$notify.info({
              title: '提示',
              message: '请填写计划名称'
            });
          }
        } else {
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

<style lang="scss">

</style>
