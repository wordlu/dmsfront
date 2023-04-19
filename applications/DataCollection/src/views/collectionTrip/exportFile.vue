<template>
  <div id="exportFile">
    <el-dialog
      :title="$t('new.exportFiles')"
      :visible.sync="exportFileProps.dialogVisible"
      width="40%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <div class="radio_item">
          <el-radio v-model="radio" label="1">{{$t('new.Default_address')}}:</el-radio>
          <b>{{target_path}}</b>
        </div>
        <div class="radio_item">
          <el-radio v-model="radio" label="2">{{$t('new.User_specified_address')}}:</el-radio> <el-input size="mini" :disabled="isDefault" v-model="input"></el-input>
        </div>
        <div class="radio_item">
          <el-checkbox v-model="checked">{{$t('new.Export_all_files_of_the_current_trip')}}</el-checkbox>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button type="danger" style="margin-right:40px" @click="exportFileProps.dialogVisible = false" size="mini" plain>{{$t('new.Cancel')}}</el-button>
        <el-button type="success" @click="submitfilePath" size="mini">{{$t('new.create')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { get_trip_target_path , trip_file_copy } from '@/api/trip'
export default {
  props:{
    exportFileProps:Object,
  },
  data(){
    return{
      radio:'1',
      input:'',
      isDefault:true,
      checked:false,
      target_path:''
    }
  },
  watch:{
    radio(newVal){
      if(newVal == '1'){
        this.isDefault=true
      }else{
        this.isDefault=false
      }
    }
  },
  created(){
    get_trip_target_path(this.exportFileProps.trip_id).then(res=>{
      this.target_path = res.target_path
    })
  },
  methods:{
    handleClose(){
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          this.exportFileProps.dialogVisible = false
        })
        .catch(_ => {});
    },
    submitfilePath(){
      if(this.checked){
        this.submit([])
      }else{
        if(this.exportFileProps.data_ids.length>0){
          this.submit(this.exportFileProps.data_ids)
        }else{
          this.$message({
            message: this.$t('new.Files_to_be_exported_or_all_are_not_checked'),
            type: 'warning'
          });
        }
      }
    },
    submit(file_ids){
      trip_file_copy({
          target_path:this.radio == '1'?this.target_path:this.input,
          file_ids:file_ids
        },
        this.exportFileProps.trip_id
      ).then(res=>{
        this.exportFileProps.dialogVisible = false
        this.$message({
          message: this.$t('new.Export_succeeded'),
          type: 'success'
        });
      }).catch(err=>{
        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'warning'
        });
      })
    }
  }
}
</script>

<style lang="scss">
#exportFile{
  .radio_item{
    padding: 10px 0;
    display: flex;
    align-items: center;
  }
  .el-radio{
    width: 150px;
  }
  .dialog-footer{
    display: flex;
    justify-content: center;
  }
}
</style>
