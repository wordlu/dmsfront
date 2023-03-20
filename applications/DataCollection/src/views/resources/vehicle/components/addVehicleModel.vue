<template>
  <div id="addVehicleModel">
    <el-dialog
      :title="$t('Resourcemanagement.Add_vehicle')"
      :visible.sync="transmitDialogVisible"
      width="50%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('Resourcemanagement.vehicle_model')" prop="vehicle_model">
            <el-input v-model.trim="ruleForm.vehicle_model"></el-input>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.vehicle_identity')" prop="vehicle_identity">
            <el-input v-model.trim="ruleForm.vehicle_identity"></el-input>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.Device_list')">
            <el-select
              v-model="ruleForm.device_combination_id"
              style="width:100%"
               :clearable="true" @clear="delete ruleForm.device_combination_id">
              <el-option
                v-for="item in options"
                :key="item.device_combination_id"
                :label="item.name_user_def"
                :value="item.device_combination_id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.vehicle_desc')" prop="vehicle_desc_cn">
            <el-input type="textarea" v-model="ruleForm.vehicle_desc_cn"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="establish('ruleForm',transmitDialogVisible)">{{$t('KPI_management.Created')}}</el-button>
            <!-- <el-button @click="resetForm('ruleForm')">{{$t('KPI_management.Reset')}}</el-button> -->
            <el-button @click="offEstablish(transmitDialogVisible)">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { createVehicle , device_model } from '@/api/resources'
export default {
  props:{
    transmitDialogVisible:{
      type:Boolean
    }
  },
  data(){
    return{
      ruleForm: {
        vehicle_model: '',
        vehicle_identity: '',
        device_combination_id: '',
        vehicle_desc_cn:''
      },
      options: [],
      rules: {
        vehicle_model: [
          { required: true, trigger: 'blur', message: this.$store.getters.language === 'zh'?'请输入车辆型号':'Please enter vehicle model number' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        vehicle_identity: [
          { required: true, trigger: 'blur', message: this.$store.getters.language === 'zh'?'请输入车牌号':'Please enter the license plate number' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        device_combination_id:[
          { required: true, trigger: 'blur' }
        ],
        vehicle_desc_cn:[
          { min: 0, max: 250, message: this.$store.getters.language === 'zh'?'长度在 0 到 250 个字符':'The value contains 0 to 250 characters', trigger: 'blur' }
        ]
      }
    }
  },
  created(){
    this.$api['findAll']('device_combination',{
      'page[limit]':0
    }).then(res=>{
      res.data.forEach(item => {
        if(item.categories == "Ref"){
          this.options.push(item)
        }
      });
    })
  },
  mounted(){

  },
  methods:{
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
          this.$emit('getDialogVisible', false);
        })
        .catch(_ => {});
    },
    establish(formName,v) {
      let self = this
      self.$refs[formName].validate((valid) => {
        if (valid) {
          if(self.ruleForm.vehicle_model.trim().length !== 0 || self.ruleForm.vehicle_identity.trim().length !== 0){
            let params = {
              vehicle_model:self.ruleForm.vehicle_model,
              vehicle_identity:self.ruleForm.vehicle_identity,
              vehicle_desc_cn:self.ruleForm.vehicle_desc_cn,
              device_combination_id:self.ruleForm.device_combination_id
            }
            this.$api['addItem']('vehicle',params).then(res=>{
              this.$refs[formName].resetFields();
              v = false
              self.$emit('getDialogVisible', v);
            })
          }else{
            this.$notify.error({
              title: this.$t('sceanrioBank.fail'),
              message: this.$t('sceanrioBank.addFailed')
            });
            return false;
          }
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
    },
    offEstablish(v){
      v = false;
      this.$emit('getDialogVisible', v);
    }
  }
}
</script>

<style >
#addVehicleModel .el-form-item__label{
  width: 150px!important;
}
#addVehicleModel .el-form-item__content{
  margin-left: 150px!important;
}
</style>
