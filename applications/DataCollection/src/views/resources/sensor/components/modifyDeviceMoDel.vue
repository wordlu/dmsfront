<template>
  <div id="modifyDeviceMoDel">
    <el-dialog
      title="设备修改"
      :visible.sync="modifyTransmit.dialogVisible"
      width="50%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="设备类型" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item label="设备型号" prop="Brand">
            <el-input v-model="ruleForm.Brand"></el-input>
          </el-form-item>
          <el-form-item label="设备提供商" prop="deviceInfo">
            <el-input type="textarea" v-model="ruleForm.deviceInfo"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="establish('ruleForm',modifyTransmit)">修改</el-button>
            <el-button @click="resetForm('ruleForm')">还原</el-button>
            <el-button @click="offEstablish(modifyTransmit)"> <!-- 取 消 -->
          {{$t("table.cancel")}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { modifyDeviceList } from '@/api/resources'
export default {
  props:{
    modifyTransmit:{
      type:Object
    }
  },
  data(){
    return{
      ruleForm: {
        name: '',
        Brand: '',
        deviceInfo: ''
      },
      rules: {
        name: [
          { required: true, message: this.$store.getters.language === 'zh'?'请输入车辆名称':'Please enter vehicle name', trigger: 'blur' }
        ],
        Brand: [
          { required: true, message:this.$store.getters.language === 'zh'?'请输入车牌号':'Please enter the license plate number' , trigger: 'blur' }
        ],
        deviceInfo: [
          { required: true, message: this.$store.getters.language === 'zh'?'请填写设备信息':'Please fill in the device information', trigger: 'blur' }
        ]
      }
    }
  },
  created(){
      let self = this
      self.ruleForm.name = self.modifyTransmit.data.device_type
      self.ruleForm.Brand = self.modifyTransmit.data.device_model
      self.ruleForm.deviceInfo = self.modifyTransmit.data.device_provider
  },
  mounted(){

  },
  methods:{
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
          this.$emit('getmodifyDialogVisible', false);
        })
        .catch(_ => {});
    },
    establish(formName,v) {
      let self = this
      self.$refs[formName].validate((valid) => {
        if (valid) {
          let params = {
            device_type:self.ruleForm.name,
            device_model :self.ruleForm.Brand,
            device_provider :self.ruleForm.deviceInfom,
            device_id :self.modifyTransmit.data.device_id
          }
          modifyDeviceList(params).then(res=>{
            v = false
            self.$emit('getmodifyDialogVisible', v);
            self.$notify({
              title:  this.$store.getters.language === 'zh'?'成功':'successfully',
              message: '设备修改成功',
              type: 'success'
            });
          }).catch(err=>{
            this.$notify.error({
              title: '错误',
              message: '设备修改失败'
            });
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
      let self = this
      self.ruleForm.name = self.modifyTransmit.data.device_type
      self.ruleForm.Brand = self.modifyTransmit.data.device_model
      self.ruleForm.deviceInfo = self.modifyTransmit.data.device_provider
    },
    offEstablish(v){
      v = false;
      this.$emit('getmodifyDialogVisible', v);
    }
  }
}
</script>

<style>

</style>
