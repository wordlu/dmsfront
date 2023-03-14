<template>
  <div id="addVehicleModel">
    <el-dialog
      :title="$t('Resourcemanagement.Add_vehicle')"
      :visible.sync="transmitDialogVisible"
      width="50%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('Resourcemanagement.vehicle_model')" prop="name">
            <el-input v-model.trim="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.vehicle_identity')" prop="Brand">
            <el-input v-model.trim="ruleForm.Brand"></el-input>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.Device_list')">
            <el-select
              v-model="ruleForm.selectSensor"
              style="width:100%"
               :clearable="true" @clear="delete ruleForm.selectSensor">
              <el-option
                v-for="item in options"
                :key="item.device_combination_id"
                :label="item.name_user_def"
                :value="item.device_combination_id">
              </el-option>
            </el-select>
          </el-form-item> 
          <el-form-item :label="$t('Resourcemanagement.vehicle_desc')" prop="deviceInfo">
            <el-input type="textarea" v-model="ruleForm.deviceInfo"></el-input>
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
        name: '',
        Brand: '',
        deviceInfo: '',
        selectSensor:[]
      },
      options: [],
      rules: {
        name: [
          { required: true, trigger: 'blur', message: '请输入车辆型号' },
          { min: 1, max: 50, message: '长度在 1 到 50 个字符', trigger: 'blur' }
        ],
        Brand: [
          { required: true, trigger: 'blur', message: '请输入车牌号' },
          { min: 1, max: 50, message: '长度在 1 到 50 个字符', trigger: 'blur' }
        ],
        selectSensor:[
          { required: true, trigger: 'blur' }
        ],
        deviceInfo:[
          { min: 0, max: 250, message: '长度在 0 到 250 个字符', trigger: 'blur' }
        ]
      }
    }
  },
  created(){
    device_model().then(res=>{
      console.log(res,'resresres')
      res.message.forEach(item => {
        if(item.type == "Ref"){
          this.options.push(item)
        }
      });
    }).catch(err=>{
      console.log(err)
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
          console.log(self.ruleForm.name.trim(),self.ruleForm.Brand.trim())
          if(self.ruleForm.name.trim().length !== 0 || self.ruleForm.Brand.trim().length !== 0){
            let params = {
              vehicle_model:self.ruleForm.name,
              vehicle_identity:self.ruleForm.Brand,
              vehicle_desc_cn:self.ruleForm.deviceInfo,
              device_combination_id:self.ruleForm.selectSensor
            }
            createVehicle(params).then(res=>{
              this.$notify({
                title: this.$t('sceanrioBank.success'),
                message: this.$t('sceanrioBank.addSuccess'),
                type: 'success'
              });
              this.$refs[formName].resetFields();
              v = false
              self.$emit('getDialogVisible', v);
            }).catch(err=>{
              this.$notify.error({
                title: this.$t('sceanrioBank.fail'),
                message: this.$t('sceanrioBank.addFailed')
              });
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
