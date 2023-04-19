<template>
  <div id="exportPerceptionSet">
    <!-- 导出感知集合 or 感知场景模块 -->
    <el-dialog
      :title="exportPerceptionSetProps.type=='set'?$t('aware.Export_perception_set'):$t('aware.Export_perception_scenario')"
      :visible.sync="exportPerceptionSetProps.dialogVisible"
      width="40%"
      :before-close="handleClose">
      <span>
        <div class="radio_item">
          <!-- 默认地址 -->
          <el-radio v-model="radio" label="1">{{$t('aware.Default_address')}}:</el-radio>
          <b>{{target_path}}</b>
        </div>
        <div class="radio_item">
          <!-- 自定义地址 -->
          <el-radio v-model.trim="radio" label="2">{{$t('aware.User_specified_address')}}:</el-radio>
          <el-input size="mini" :disabled="isDefault" v-model="custom_target_path"></el-input>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="exportPerceptionSetProps.dialogVisible = false" size="mini">{{$t('aware.cancel')}}</el-button>
        <el-button type="primary" @click="subFilePath" size="mini">{{$t('aware.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { get_perception_targget_path , perception_set_file_copy , get_scene_targget_path , perception_scene_file_copy } from '@/api/PerceptionSet'
export default {
  props:{
    exportPerceptionSetProps:Object
  },
  data(){
    return{
      radio:'1', // 1 默认地址 2 自定义地址
      isDefault:true,
      custom_target_path:'',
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
    // 区分导出场景集合 or 导出感知场景
    if(this.exportPerceptionSetProps.type == 'set'){
      get_perception_targget_path().then(res=>{
        this.target_path = res.target_path
      }).catch(err=>{
        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'error'
        });
      })
    }else{
      get_scene_targget_path(this.exportPerceptionSetProps.setId).then(res=>{
        this.target_path = res.target_path
      }).catch(err=>{
        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'error'
        });
      })
    }
  },
  methods:{
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    subFilePath(){
      //提交判断默认地址 or 自定义地址
      let options = new Object()
      options.ids = this.exportPerceptionSetProps.ids
      if(this.radio == '1'){
        options.target_path = this.target_path
      }else{
        if(this.custom_target_path == '' || this.custom_target_path == null){
          this.$confirm('未输入导出地址', '提示', {
            confirmButtonText: '确定',
            showCancelButton:false,
            type: 'warning'
          })
          return;
        }
        options.target_path = this.custom_target_path
      }
      //感知集合
      if(this.exportPerceptionSetProps.type == 'set'){
        perception_set_file_copy(options).then(res=>{
          this.exportPerceptionSetProps.dialogVisible = false
          this.$message({
            message:this.$store.getters.language === 'zh'?'导出成功。':'Export successfully.' ,
            type: 'success'
          });
        }).catch(err=>{
          this.$message({
            message: err.error_message == 'target_path please enter an absolute path'?this.$t('aware.target_path_please_enter_an_absolute_path'):'导出失败',
            type: 'warning'
          });
        })
      }else{//感知场景
        perception_scene_file_copy(options).then(res=>{
          this.exportPerceptionSetProps.dialogVisible = false
          this.$message({
            message:this.$store.getters.language === 'zh'?'导出成功。':'Export successfully.' ,
            type: 'success'
          });
        }).catch(err=>{
          this.$message({
            message: err.error_message == 'target_path please enter an absolute path'?this.$t('aware.target_path_please_enter_an_absolute_path'):'导出失败',
            type: 'warning'
          });
        })
      }
    }
  }
}
</script>

<style lang="scss">
#exportPerceptionSet{
  .radio_item{
    padding: 10px 0;
    display: flex;
    align-items: center;
  }
  .el-radio{
    width: 150px;
  }
}
</style>
