<template>
  <div id="setFileStorageStatus">
    <el-dialog
      :title="$t('new.Edit_file_storage_status')"
      :visible.sync="setFileStorageStatusProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-checkbox-group v-model="checkList">
          <div class="storage_item">
            <el-checkbox label="storage_status_online">{{$t('new.Online_storage_status')}}</el-checkbox>
          </div>
          <div class="storage_item">
            <el-checkbox label="storage_status_half_online">{{$t('new.Semi_online_storage_status')}}</el-checkbox>
          </div>
          <div class="storage_item">
            <el-checkbox label="storage_status_offline">{{$t('new.Offline_storage_status')}}</el-checkbox>
          </div>
        </el-checkbox-group>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="setFileStorageStatusProps.dialogVisible = false">{{$t('KPI_management.Cancel')}}</el-button>
        <el-button type="primary" @click="submit">{{$t('Labelling.Submit')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { edit_file_storage_status } from '@/api/trip'
export default {
  props:{
    setFileStorageStatusProps:Object
  },
  data() {
    return {
      checkList:this.setFileStorageStatusProps.checkList,
      options:{
        storage_status_online:false,
        storage_status_half_online:false,
        storage_status_offline:false
      }
    };
  },
  methods: {
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          this.setFileStorageStatusProps.dialogVisible = false
        })
        .catch(_ => {});
    },
    submit(){
      if(this.checkList.length == 0){
        this.$confirm(this.$t('new.No_status_selected'), this.$t('new.Tips'), {
          confirmButtonText: this.$t('new.confirm'),
          cancelButtonText: this.$t('new.Cancel'),
          type: 'warning'
        }).then(() => {
          this.eidtFileStorageStatus()
        })
      }else{
        this.eidtFileStorageStatus()
      }
    },
    eidtFileStorageStatus(){
      for(var i in this.options) {
        this.options[i] = this.matchingRules(i)
      }
      this.options.file_ids = this.setFileStorageStatusProps.file_ids
      edit_file_storage_status(this.options).then(res=>{
        this.$emit('getFIleList')
        this.setFileStorageStatusProps.dialogVisible = false
        this.$message({
          message: this.$t('sceanrioBank.success'),
          type: 'success'
        });
      }).catch(err=>{
        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'warning'
        });
      })
    },
    matchingRules(i){
      return this.checkList.includes(i)
    }
  }
}
</script>

<style lang="scss">
#setFileStorageStatus{
  .storage_item{
    padding: 10px 0;
  }
}
</style>
