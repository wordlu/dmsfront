<template>
  <div id="Registration">
    <el-dialog
      v-loading="loading"
      :element-loading-text="$t('aware.RegisterTheFileListAgain')"
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :title="$t('aware.RegisterTheFileListAgain')"
      :visible.sync="RegistrationProps.dialogVisible"
      width="40%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <!-- 服务器地址 -->
          <el-form-item :label="$t('aware.ServerAddress')" prop="file_path">
            <el-input v-model.trim="ruleForm.file_path" :clearable="true" @clear="delete ruleForm.file_path"></el-input>
          </el-form-item>
          <el-form-item :label="$t('aware.Subsystem')" prop="data_source_system">
            <el-select v-model="ruleForm.data_source_system"  :clearable="true" @clear="delete ruleForm.data_source_system">
              <el-option :label="getName(item.name)" :value="item.name" v-for="(item,index) in data_source_system_list" :key="index"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="RegistrationProps.dialogVisible = false">{{$t('aware.cancel')}}</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">{{$t('aware.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { data_source_system , re_register_file } from '@/api/PerceptionSet'
export default {
  props:{
    RegistrationProps:{
      type:Object
    }
  },
  data(){
    return{
      loading:false,
      ruleForm: {
        perception_scene_id:this.RegistrationProps.perception_scene_id
      },
      rules: {
        file_path: [
          { required: true, message: this.$t('aware.target_path_please_enter_an_absolute_path'), trigger: 'blur' }
        ],
        data_source_system: [
          { required: true, message: this.$t('aware.PleaseInputSubsystem'), trigger: 'change' }
        ],
      },
      data_source_system_list:[]
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    let self = this;
    this.$nextTick(function() {
      document.addEventListener('keydown', function(e) {
        //此处填写你的业务逻辑即可
        if (e.keyCode == 27) {
        e.stopPropagation();
          if(self.loading){
            self.loading = false
            self.RegistrationProps.dialogVisible = false
            self.$notify.info({
              title: this.$t('cutIn.news'),
              message: this.$t('cutIn.Exited_waiting')
            });
          }
        }
      });
    });
    data_source_system().then(res=>{
      this.data_source_system_list = res.results
    })
  },
  methods:{
    getName(n){
      if(this.lang == 'zh'){
        let name = n == 'RECORDER'?'记录仪源系统':
          n == 'EDITER'?'标注源系统':
          n == 'PERCEPTION_SET'?'记录仪':
          n == 'SCENARIO_EXPORT'?'已标注数据':'未知'
        return name
      }else{
        let name = n == 'RECORDER'?'recorder':
          n == 'EDITER'?'editer':
          n == 'PERCEPTION_SET'?'perception':
          n == 'SCENARIO_EXPORT'?'scenario export':''
        return name
      }
    },
    handleClose(done) {
      this.RegistrationProps.dialogVisible = false
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm(this.$t('aware.swatheFile'), this.$t('aware.Tips'), {
            confirmButtonText: this.$t('aware.confirm'),
            cancelButtonText: this.$t('aware.Cancel'),
            type: 'warning'
          }).then(() => {
            this.loading = true
            re_register_file(this.ruleForm).then(res=>{
              this.loading = false
              if(res.messages.length !== 0){
                this.$emit('register_file',{message:res.messages})
              }else{
                this.$emit('register_file',false)
              }

              // 移除 message: `<strong>${this.$t('aware.Registration_Information')} <br> ${this.$t('aware.Number_of_updated_files')}： ${res.add_count} <br> ${this.$t('aware.Number_of_deleted_files')}：${res.delete_count} </strong>`,
              this.$notify({
              title: this.$t('sceanrioBank.success'),
              dangerouslyUseHTMLString:true,
              message: `<strong>${this.$t('aware.Registration_Information')} <br>  </strong>`,
              type: 'success'
              });
              this.RegistrationProps.dialogVisible = false
            }).catch(err=>{
              if(this.loading){
                this.loading = false
                let error;
                if(err.error_message){
                  error=err.error_message
                }else{
                  error = err
                }
                this.$notify.error({
                  title: this.$t('aware.error'),
                  message: error.indexOf('file_path file path with value') !== -1?
                  `文件路径 ${this.ruleForm.file_path} 不存在,请重新确认文件地址`:error.indexOf('timeout') !==-1?
                  '处理时间过长，自动转换为后台处理':error
                });

                if(err.indexOf('timeout') !==-1){
                  this.RegistrationProps.dialogVisible = false
                }
              }
            })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: this.$t('aware.Cancel_registration')
            });
          });
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    }
  }
}
</script>

<style>

</style>
