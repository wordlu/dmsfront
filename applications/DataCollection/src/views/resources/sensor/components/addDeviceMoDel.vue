<template>
  <!-- add vehicle model -->
  <div id="addVehicleModel">
    <el-dialog
      :title="$t('Resourcemanagement.Add_device')"
      :visible.sync="transmit.dialogVisible"
      width="50%"
      :before-close="handleClose">
      <div>
        <el-form size="mini" :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <!-- Device name -->
          <el-form-item :label="$t('Resourcemanagement.Device_name')" prop="device_type">
            <el-input v-model.trim="ruleForm.device_type"></el-input>
          </el-form-item>
          <!-- Device model -->
          <el-form-item :label="$t('Resourcemanagement.Device_model')" prop="device_model">
            <el-input v-model.trim="ruleForm.device_model"></el-input>
          </el-form-item>
          <!-- Device sn -->
          <el-form-item :label="$t('Resourcemanagement.Device_sn')" prop="device_sn">
            <el-input v-model.trim="ruleForm.device_sn"></el-input>
          </el-form-item>
          <!-- Device provider -->
          <el-form-item :label="$t('Resourcemanagement.Device_provider')" prop="device_provider">
            <el-input type="textarea" v-model.trim="ruleForm.device_provider"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="establish('ruleForm',transmit)">{{$t('KPI_management.Created')}}</el-button>
            <!-- <el-button @click="resetForm('ruleForm')">{{$t('Resourcemanagement.Reset')}}</el-button> -->
            <el-button @click="offEstablish(transmit)">{{$t('KPI_management.Cancel')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
// import bus from './bus'
import { createDevice } from '@/api/resources'
export default {
  props:{
    transmit:{
      type:Object
    }
  },
  data(){
    return{
      ruleForm: {
        device_type: '',
        Brand: '',
        deviceInfo: '',
        sn:''
      },
      rules: {
        device_type: [
          { required: true, trigger: 'blur',message: this.$store.getters.language === 'zh'?'请输入设备名称':'Please enter the device name' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        device_model: [
          { required: true, trigger: 'blur',message: this.$store.getters.language === 'zh'?'请输入设备型号':'Please enter the device model' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        device_sn:[
          { min: 0, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        device_provider: [
          { min: 0, max: 250, message: '长度在 1 到 250 个字符', trigger: 'blur' }
        ]
      },
      date:new Date()
    }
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
          let params = {
            device_type:self.ruleForm.device_type,
            device_model:self.ruleForm.device_model,
            device_provider:self.ruleForm.device_provider,
            device_sn:self.ruleForm.device_sn,
            register_time:this.dateFormat(this.date)
          }

          this.$api['addItem']('device',params).then(res=>{
            this.$refs[formName].resetFields();
            v = false
            self.$emit('getDialogVisible', v);
          })

        } else {
          self.$notify({
            title: this.$store.getters.language === 'zh'?'警告':'Warning',
             message: this.$store.getters.language === 'zh'?'请填完所有信息!':'Please fill in all the information' ,
            type: 'warning'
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
    },
    dateFormat(time) {
      var date=new Date(time);
      var year=date.getFullYear();
      var month= date.getMonth()+1<10 ? "0"+(date.getMonth()+1) : date.getMonth()+1;
      var day=date.getDate()<10 ? "0"+date.getDate() : date.getDate();
      var hours=date.getHours()<10 ? "0"+date.getHours() : date.getHours();
      var minutes=date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
      var seconds=date.getSeconds()<10 ? "0"+date.getSeconds() : date.getSeconds();
      return year+"-"+month+"-"+day+" "+hours+":"+minutes+":"+seconds;
    }
  }
}
</script>

<style lang="stylus">
#addVehicleModel{
  .el-form-item__label{
    width 200px!important
  }
  .el-form-item__content{
    margin-left 200px!important
  }
}
</style>
