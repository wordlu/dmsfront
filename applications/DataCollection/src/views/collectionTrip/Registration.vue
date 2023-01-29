<template>
  <div id="Registration"
   >
    <el-dialog
      v-loading="loading"
      :element-loading-text="$t('new.wait')"
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :title="$t('new.refile')"
      :visible.sync="RegistrationProps.dialogVisible"
      width="40%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('new.serverDir')" prop="file_path">
            <el-input v-model.trim="ruleForm.file_path" :clearable="true" @clear="delete ruleForm.file_path"></el-input>
          </el-form-item>
          <el-form-item :label="$t('new.Subsystem')" prop="data_source_system">
            <el-select v-model="ruleForm.data_source_system" :placeholder="$t('new.PleaseSelectSubSystem')" :clearable="true" @clear="delete ruleForm.data_source_system">
              <el-option :label="getName(item.name)" :value="item.name" v-for="(item,index) in data_source_system_list" :key="index"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="this.$t('new.Project_rule')" prop="policy_id">
            <el-select v-model="ruleForm.policy_id" :placeholder="$t('new.PleaseSelectProjectRule')">
              <el-option :label="lang == 'zh'?item.name:item.code_name" :value="item.policy_id" v-for="(item,index) in file_policy_list" :key="index"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="RegistrationProps.dialogVisible = false">
          <!-- 取 消 -->
          {{$t("table.cancel")}}
        </el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">{{$t("Labelling.Submit")}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { data_source_system , re_register_file , get_file_policy } from '@/api/trip'
export default {
  props:{
    RegistrationProps:{
      type:Object
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  data(){
    return{
      loading:false,
      ruleForm: {
        trip_id:this.RegistrationProps.trip_id,
        policy_id:null
      },
      rules: {
        file_path: [
          { required: true, message: this.$t('new.Please_enter_the_file_path_address_on_the_server'), trigger: 'blur' }
        ],
        data_source_system: [
          { required: true, message: this.$t('new.PleaseSelectSubSystem'), trigger: 'change' }
        ],
        policy_id: [
          { required: true, message: this.$t('new.PleaseSelectSubSystem'), trigger: 'change' }
        ],
      },
      data_source_system_list:[],
      file_policy_list:[]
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
                  // self.$notify.info({
                  //   title: '消息',
                  //   message: '已退出等待'
                  // });
                  self.RegistrationProps.dialogVisible = false
                }
            }
        });
    });
    data_source_system().then(res=>{
      this.data_source_system_list = res.results
    })
    get_file_policy().then(res=>{
      console.log(res,'文件规则')
      this.ruleForm.policy_id = res.results[0].policy_id
      this.file_policy_list  = res.results
    })
  },
  methods:{
    getName(n){
      if(this.lang == 'zh'){
        let name = n == 'RECORDER'?'原始记录数据':
                  n == 'PRE_PROCESS'?'前处理':
                  n == 'EDITER'?'标注':
                  n == 'SCENARIO'?'场景挖掘':
                  n == 'SCENARIO_EXPORT'?'场景导出':'未知'
        return name
      }else{
        let name = n == 'RECORDER'?'RECORDER':
                  n == 'PRE_PROCESS'?'PRE_PROCESS':
                  n == 'EDITER'?'EDITER':
                  n == 'SCENARIO'?'SCENARIO':
                  n == 'SCENARIO_EXPORT'?'SCENARIO_EXPORT':'not'
        return name
      }
      
    },
    handleClose(done) {
      this.RegistrationProps.dialogVisible = false
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm(this.$t('new.Sign_up_reminder'), this.$t('new.Tips'), {
            confirmButtonText: this.$t('new.confirm'),
            cancelButtonText: this.$t('new.Cancel'),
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
              this.$notify({
                title: this.$t('sceanrioBank.success'),
                dangerouslyUseHTMLString:true,
                // message: `<strong>注册成功 <br> 新增文件： ${res.add_count} 个 <br> 删除文件：${res.delete_count} 个 </strong>`,
                message:this.$t('new.The_source_directory_has_been_submitted_successfully_and_is_being_registered_one_by_one_in_the_background'),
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
                  title: this.$t('new.error'),
                  message: error.indexOf('file_path file path with value') !== -1?
                  `${this.$t('new.The_file_path')} ${this.ruleForm.file_path} ${this.$t('new.does_not_exist_please_confirm_the_file')}`:error.indexOf('timeout') !==-1?
                  this.$t('new.The_processing_time_is_too_long_and_it_is_automatically_converted_to_background_processing'):error
                });

                if(err.indexOf('timeout') !==-1){
                  this.RegistrationProps.dialogVisible = false
                }
              }
            })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: this.$t('new.Deregistration')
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
