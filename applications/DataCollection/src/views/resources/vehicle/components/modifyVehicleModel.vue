<template>
  <div id="addVehicleModel">
    <el-dialog
      title="车辆信息修改"
      :visible.sync="modifytransmitDialogVisible.dialogVisible"
      width="50%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('Resourcemanagement.vehicle_model')" prop="name">
            <el-input v-model="ruleForm.name" disabled></el-input>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.vehicle_identity')" prop="Brand">
            <el-input v-model="ruleForm.Brand" disabled></el-input>
          </el-form-item>
          <el-form-item :label="$t('Resourcemanagement.device')" prop="selectSensor">
            <el-select
              v-model="ruleForm.selectSensor"
              style="width:100%">
              <el-option
                v-for="item in options"
                :key="item.device_combination_id"
                :label="item.device_combination_desc"
                :value="item.device_combination_id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="车辆描述">
            <el-input type="textarea" v-model="ruleForm.deviceInfo" disabled></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="establish('ruleForm',modifytransmitDialogVisible)">立即修改</el-button>
            <!-- <el-button @click="resetForm('ruleForm',modifytransmitDialogVisible)">重置</el-button> -->
            <el-button @click="offEstablish(modifytransmitDialogVisible)"> <!-- 取 消 -->
          {{$t("table.cancel")}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { device_model , modifyVehicle } from '@/api/resources'
export default {
  props:{
    modifytransmitDialogVisible:{
      type:Object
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
          { required: true, message: this.$store.getters.language === 'zh'?'请输入车辆型号':'Please enter vehicle model number', trigger: 'blur' }
        ],
        Brand: [
          { required: true, message: this.$store.getters.language === 'zh'?'请输入车牌号':'Please enter the license plate number', trigger: 'blur' }
        ],
        deviceInfo: [
          { required: true, message: this.$store.getters.language === 'zh'?'请填写车辆描述':'Please fill in the vehicle description', trigger: 'blur' }
        ],
        selectSensor:[
          { required: true, message: this.$store.getters.language === 'zh'?'请填写设备信息':'Please fill in the device information', trigger: 'blur' }
        ]
      }
    }
  },
  created(){
    this.ruleForm.name = this.modifytransmitDialogVisible.data.vehicle_model
    this.ruleForm.Brand = this.modifytransmitDialogVisible.data.vehicle_identity
    this.ruleForm.deviceInfo = this.modifytransmitDialogVisible.data.vehicle_desc_cn
    // this.ruleForm.selectSensor = this.modifytransmitDialogVisible.data.device_combination_desc
    // console.log(this.modifytransmitDialogVisible.data)
    device_model().then(res=>{
      this.options = res.message
      // console.log(this.options)
      this.options.forEach((item=>{
        if(item.device_combination_desc == this.modifytransmitDialogVisible.data.device_combination_desc){
          this.ruleForm.selectSensor = item.device_combination_id
        }
      }))
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    handleClose(done){
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
          this.$emit('modifygetDialogVisible', false);
        })
        .catch(_ => {});
    },
    establish(formName,v){
      let self = this
      self.$refs[formName].validate((valid) => {
        if (valid) {
          let params = {
            device_combination_id:self.ruleForm.selectSensor,
            vehicle_id:self.modifytransmitDialogVisible.data.vehicle_id
          }
          modifyVehicle(params).then(res=>{
            this.$notify({
              title:  this.$store.getters.language === 'zh'?'成功':'successfully',
              message: '修改成功',
              type: 'success'
            });
            this.$refs[formName].resetFields();
            v = false
            self.$emit('modifygetDialogVisible', v);
          }).catch(err=>{
            this.$notify.error({
              title: '错误',
              message: '修改失败'
            });
          })
        } else {
          this.$notify.error({
            title: '错误',
            message: '修改失败'
          });
          return false;
        }
      });
    },
    resetForm(formName){
      let self = this
      self.ruleForm.name = self.modifytransmitDialogVisible.data.vehicle_model
      self.ruleForm.Brand = self.modifytransmitDialogVisible.data.vehicle_identity
      self.ruleForm.deviceInfo = self.modifytransmitDialogVisible.data.vehicle_desc_cn
    },
    offEstablish(v){
      v = false;
      this.$emit('modifygetDialogVisible', v);
    }
  }
}
</script>

<style>

</style>
