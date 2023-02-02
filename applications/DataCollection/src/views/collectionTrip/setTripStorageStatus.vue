<template>
  <div id="setTripStorageStatus">
    <el-dialog
      :title="$t('new.Edit_trip_storage_status')"
      :visible.sync="setTripStorageStatusProps.dialogVisible"
      width="45%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-checkbox-group v-model="checkList" @change="getCheckList">
            <div class="form-item">
              <el-checkbox label="storage_status_online" @change="isIndeterminate('storage_status_online')" :indeterminate="setTripStorageStatusProps.online_Indeterminate"></el-checkbox>
              <el-form-item :label="$t('new.Online_storage_address_prefix')" prop="path_prefix_online">
                <el-input v-model.trim="ruleForm.path_prefix_online" style="width:300px" :disabled="ruleForm.storage_status_online == copyRuleForm.storage_status_online && ruleForm.path_prefix_online == copyRuleForm.path_prefix_online"></el-input>
              </el-form-item>
            </div>
            <div class="form-item">
              <el-checkbox label="storage_status_half_online" @change="isIndeterminate('storage_status_half_online')" :indeterminate="setTripStorageStatusProps.half_online_Indeterminate"></el-checkbox>
              <el-form-item :label="$t('new.Semi_online_storage_address_prefix')" prop="path_prefix_half_online">
                <el-input v-model.trim="ruleForm.path_prefix_half_online" style="width:300px" :disabled="ruleForm.storage_status_half_online == copyRuleForm.storage_status_half_online && ruleForm.path_prefix_half_online == copyRuleForm.path_prefix_half_online"></el-input>
              </el-form-item>
            </div>
            <div class="form-item">
              <el-checkbox label="storage_status_offline" @change="isIndeterminate('storage_status_offline')" :indeterminate="setTripStorageStatusProps.offline_Indeterminate"></el-checkbox>
              <el-form-item :label="$t('new.Offline_storage_address_prefix')" prop="path_prefix_offline">
                <el-input v-model.trim="ruleForm.path_prefix_offline" style="width:300px" :disabled="ruleForm.storage_status_offline == copyRuleForm.storage_status_offline && ruleForm.path_prefix_offline == copyRuleForm.path_prefix_offline"></el-input>
              </el-form-item>
            </div>
          </el-checkbox-group>
          <el-form-item>
            <el-button type="danger" @click="close()" plain>{{$t('KPI_management.Cancel')}}</el-button>
            <el-button type="success" @click="submitForm('ruleForm')">{{$t('trip.Submit')}}</el-button>
          </el-form-item>
          <b v-if="indeterminate" style="font-size:12px;color:red">*所有选项内容不一致</b>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { edit_trip_storage_status } from '@/api/trip'
export default {
  props:{
    setTripStorageStatusProps:Object
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  data(){
    return{
      indeterminate:false,
      checkList: [],
      online_Indeterminate:false,
      half_online_Indeterminate:false,
      offline_Indeterminate:false,
      ruleForm: {
        path_prefix_online:this.setTripStorageStatusProps.storage_path.path_prefix_online !== null?this.setTripStorageStatusProps.storage_path.path_prefix_online:null,
        path_prefix_half_online:this.setTripStorageStatusProps.storage_path.path_prefix_half_online !== null?this.setTripStorageStatusProps.storage_path.path_prefix_half_online:null,
        path_prefix_offline:this.setTripStorageStatusProps.storage_path.path_prefix_offline !== null?this.setTripStorageStatusProps.storage_path.path_prefix_offline:null,
        storage_status_online:this.setTripStorageStatusProps.storage_status.storage_status_online,
        storage_status_half_online:this.setTripStorageStatusProps.storage_status.storage_status_half_online,
        storage_status_offline:this.setTripStorageStatusProps.storage_status.storage_status_offline
      },
      copyRuleForm:{},
      rules: {
        path_prefix_online: [
          { min: 4, max: 128, message: this.$t('new.charactersLength2'), trigger: 'blur' }
        ],
        path_prefix_half_online: [
          { min: 4, max: 128, message: this.$t('new.charactersLength2'), trigger: 'blur' }
        ],
        path_prefix_offline: [
          { min: 4, max: 128, message: this.$t('new.charactersLength2'), trigger: 'blur' }
        ]
      }
    }
  },
  watch:{
    checkList:{
      handler:function(newVal,oldVal){
        if(oldVal.includes('storage_status_online') && !newVal.includes('storage_status_online')){
          this.$confirm(this.$t('new.canceled_online_storage'), this.$t('new.Tips'), {
            confirmButtonText: this.$t('new.confirm'),
            cancelButtonText: this.$t('new.Cancel'),
            type: 'warning'
          }).then(() => {
            this.ruleForm.storage_status_online = false
          }).catch(() => {
            this.checkList.push('storage_status_online')
          });
        }
      },
      deep:true
    }
  },
  created(){
    if(this.setTripStorageStatusProps.storage_status.storage_status_online){
      this.checkList.push('storage_status_online')
    }
    if(this.setTripStorageStatusProps.storage_status.storage_status_half_online){
      this.checkList.push('storage_status_half_online')
    }
    if(this.setTripStorageStatusProps.storage_status.storage_status_offline){
      this.checkList.push('storage_status_offline')
    }

    if(this.setTripStorageStatusProps.online_Indeterminate == true || 
    this.setTripStorageStatusProps.half_online_Indeterminate == true ||
    this.setTripStorageStatusProps.offline_Indeterminate == true){
      this.indeterminate = true
    }
    this.copyRuleForm = JSON.parse(JSON.stringify(this.ruleForm))
  },
  methods: {
    close(){
      this.setTripStorageStatusProps.dialogVisible = false
      this.setTripStorageStatusProps.online_Indeterminate = false;
      this.setTripStorageStatusProps.half_online_Indeterminate = false;
      this.setTripStorageStatusProps.offline_Indeterminate = false;
    },
    isIndeterminate(e){
      console.log(this.setTripStorageStatusProps.online_Indeterminate,'this.setTripStorageStatusProps.online_Indeterminate')
      if(e == 'storage_status_online'){
        this.setTripStorageStatusProps.online_Indeterminate = false
      }else if(e == 'storage_status_half_online'){
        this.setTripStorageStatusProps.half_online_Indeterminate = false
      }else if(e == 'storage_status_offline'){
        this.setTripStorageStatusProps.offline_Indeterminate = false
      }
    },
    getCheckList(e){
      console.log('getCheckList')
      if(this.checkList.includes('storage_status_online')){
        this.ruleForm.storage_status_online = true
      }
      if(this.checkList.includes('storage_status_half_online')){
        this.ruleForm.storage_status_half_online = true
      }else if(!this.checkList.includes('storage_status_half_online') && !this.setTripStorageStatusProps.half_online_Indeterminate){
        this.ruleForm.storage_status_half_online = false
      }
      if(this.checkList.includes('storage_status_offline')){
        this.ruleForm.storage_status_offline = true
      }else if(!this.checkList.includes('storage_status_offline') && !this.setTripStorageStatusProps.offline_Indeterminate){
        this.ruleForm.storage_status_offline = false
      }
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          this.setTripStorageStatusProps.online_Indeterminate = false;
          this.setTripStorageStatusProps.half_online_Indeterminate = false;
          this.setTripStorageStatusProps.offline_Indeterminate = false;
          done();
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let params = {}
          //在线
          if(this.ruleForm.storage_status_online !== this.copyRuleForm.storage_status_online){
            params.storage_status_online = this.ruleForm.storage_status_online
            if(this.ruleForm.path_prefix_online !== this.copyRuleForm.path_prefix_online){
              if(this.ruleForm.path_prefix_online == ''){
                params.path_prefix_online = null
              }else{
                params.path_prefix_online = this.ruleForm.path_prefix_online
              }
            }

            if(this.ruleForm.storage_status_online){
              if(this.ruleForm.path_prefix_online == null || this.ruleForm.path_prefix_online == ''){
                this.$message({
                  message: this.$t('new.path_cannot_be_empty'),
                  type: 'warning'
                });
                return;
              }
            }
          }
          
          //半在线
          if(this.ruleForm.storage_status_half_online !== this.copyRuleForm.storage_status_half_online){
            params.storage_status_half_online = this.ruleForm.storage_status_half_online
            if(this.ruleForm.path_prefix_half_online !== this.copyRuleForm.path_prefix_half_online){
              if(this.ruleForm.path_prefix_half_online =='' || this.ruleForm.path_prefix_half_online == null){
                params.path_prefix_half_online = null
              }else{
                params.path_prefix_half_online = this.ruleForm.path_prefix_half_online
              }
            }
            
            if(this.ruleForm.storage_status_half_online){
              if(this.ruleForm.path_prefix_half_online == null || this.ruleForm.path_prefix_half_online == ''){
                console.log(this.ruleForm.storage_status_half_online,'this.ruleForm.storage_status_half_online')
                this.$message({
                  message: this.$t('new.path_cannot_be_empty'),
                  type: 'warning'
                });
                return;
              }
            }
          }
          
          //离线
          if(this.ruleForm.storage_status_offline !== this.copyRuleForm.storage_status_offline){
            params.storage_status_offline = this.ruleForm.storage_status_offline
            if(this.ruleForm.path_prefix_offline !== this.copyRuleForm.path_prefix_offline){
              if(this.ruleForm.path_prefix_offline == '' || this.ruleForm.path_prefix_offline == null){
                params.path_prefix_offline = null
              }else{
                params.path_prefix_offline = this.ruleForm.path_prefix_offline
              }
            }
            if(this.ruleForm.storage_status_offline){
              if(this.ruleForm.path_prefix_offline== null || this.ruleForm.path_prefix_offline== ''){
                this.$message({
                  message: this.$t('new.path_cannot_be_empty'),
                  type: 'warning'
                });
                return;
              }
            }
          }
          if(this.ruleForm.storage_status_online == false 
          && this.ruleForm.storage_status_half_online == false 
          && this.ruleForm.storage_status_offline == false){
            this.$message({
              message: this.$t('new.One_storage_state_must_be_checked'),
              type: 'warning'
            });
            return;
          }


          if(this.ruleForm.path_prefix_online !== '' || this.ruleForm.path_prefix_online !== null){
            if(this.ruleForm.path_prefix_online !== this.copyRuleForm.path_prefix_online){
              params.path_prefix_online = this.ruleForm.path_prefix_online
            }
          }

          if(this.ruleForm.path_prefix_half_online !== '' || this.ruleForm.path_prefix_half_online !== null){
            if(this.ruleForm.path_prefix_half_online !== this.copyRuleForm.path_prefix_half_online){
              params.path_prefix_half_online = this.ruleForm.path_prefix_half_online
            }
          }

          if(this.ruleForm.path_prefix_offline !== '' || this.ruleForm.path_prefix_offline !== null){
            if(this.ruleForm.path_prefix_offline !== this.copyRuleForm.path_prefix_offline){
              params.path_prefix_offline = this.ruleForm.path_prefix_offline
            }
          }

          params.trip_ids = this.setTripStorageStatusProps.trip_ids
          edit_trip_storage_status(params).then(res=>{
            this.$message({
              message: this.$t('new.Status_updated_successfully'),
              type: 'success'
            });
            this.$emit('editTripStorageStatus')
            this.setTripStorageStatusProps.dialogVisible = false
          }).catch(err=>{
            this.$message({
              message: err.error_message == 'no delete permission'?this.$t('new.no_delete_permission'):err.error_message.indexOf('non_field_errors please input') !== -1?this.$t('new.non_field_errors_please_input'):this.$t('sceanrioBank.fail'),
              type: 'warning'
            });
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    FormatCheck(item){
      if(this.ruleForm[item] !== null){
        if(this.ruleForm[item].replace(/\s+/g,"").length==0){
          this.ruleForm[item] = null
        }
      }
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style lang="scss">
#setTripStorageStatus{
  .form-item{
    display: flex;
    align-items: center;
    margin-bottom: 22px;
    .el-form-item{
      margin-bottom: 0px;
      .el-form-item__label{
        width: 200px!important;
      }
      .el-form-item__content{
        margin-left: 200px!important;
      }
    }
    .el-checkbox__label{
      display: none;
    }
  }
}
</style>