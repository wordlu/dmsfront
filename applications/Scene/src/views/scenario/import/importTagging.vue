<template>
  <div id="importTagging">
    <!-- 导入人工标签 -->
    <el-dialog
      :title="$t('sceanrioBank.ImportingHumanLabels')"
      :visible.sync="importTaggingProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('sceanrioBank.Sourcefileaddress')"  prop="file_path">
            <el-input  v-model.trim="ruleForm.file_path" @change="setGroupname" :clearable="true"></el-input>
          </el-form-item>
          <el-form-item label="Trip ID" prop="trip_id">
            <el-input-number v-model="ruleForm.trip_id" @change="setGroupname" :min="1"></el-input-number>
          </el-form-item>
          <el-form-item :label="$t('sceanrioBank.ScenarioGroupName')" prop="group_name">
            <el-input  v-model.trim="ruleForm.group_name"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">{{$t('sceanrioBank.create')}}</el-button>
            <el-button @click="resetForm('ruleForm')">{{$t('sceanrioBank.reset')}}</el-button>
          </el-form-item>
        </el-form>
      </span>
      <!-- <span slot="footer" class="dialog-footer">
        <el-button @click="importTaggingProps.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button type="primary" @click="importTaggingProps.dialogVisible = false">{{$t('sceanrioBank.confirm')}}</el-button>
      </span> -->
    </el-dialog>
  </div>
</template>

<script>
import { importTaggingDataFile } from '@/api/scenario'

export default {
  props:{
    importTaggingProps:{
      type:Object
    }
  },
  data() {
    return {
      ruleForm: {
      },
      rules: {
        file_path: [
          { required: true, message: this.$t('sceanrioBank.Sourcefileaddress'), trigger: 'blur' },
          { min: 1, max: 255, message: this.$t('sceanrioBank.The_value_contains_1_to_255_characters'), trigger: 'blur' }
        ],
        trip_id: [
          { required: true, message:this.$t('Labelling.Tripid'), trigger: 'blur' }
        ],
        group_name: [
          { required: true, message:this.$t('sceanrioBank.Please_enter_a_scenario_group_name'), trigger: 'blur' },
          { min: 1, max: 255, message: this.$t('sceanrioBank.The_value_contains_1_to_255_characters'), trigger: 'blur' }
        ],
      }
    };
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          importTaggingDataFile(this.ruleForm).then(res=>{
            console.log(res,'res')
            if (!(res&&res.results&&res.results.scene_obj_nums)) {
              res.scene_obj_nums = 0
            }
            if (this.$store.getters.language === 'zh') {
              this.$message({
                message: 'Tagging Tool 文件成功导入'+res.results.scene_obj_nums+'条',
                type: 'success'
              });
            }else{
              this.$message({
                message: 'Tagging ToolThe file is successfully imported'+res.results.scene_obj_nums+'article',
                type: 'success'
              });
            }

            this.importTaggingProps.dialogVisible = false
            this.$emit('refresh');
          }).catch(err=>{
            // let msg ='err:'
            // if (err&&err.trip_id&&err.trip_id.length) {
            //   msg =msg+ err.trip_id[0];
            // }
            // if (err&&err.file_path&&err.file_path.length) {
            //   msg =msg+ err.file_path[0];
            // }
            this.$message({
              message:this.$store.getters.language == 'zh' ?err.error_message_cn||err.error_message:err.error_message,
              type: 'error'
            });
            console.log(err)
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    setGroupname(){
      console.log(this.ruleForm,'this.ruleForm')
      if(this.ruleForm.file_path && this.ruleForm.file_path!=='' && this.ruleForm.trip_id && this.ruleForm.trip_id!==''){
        let date = new Date();
        let y = date .getFullYear();
        let m = date .getMonth();
        let d = date .getDate();
        let h = date .getHours();
        let mm = date .getMinutes();
        let ss = date .getSeconds();
        this.$set(this.ruleForm,'group_name',`TaggingTool_Trip${this.ruleForm.trip_id}_${y}${m}${d}_${h}${mm}${ss}`)
      }
    },
    handleClose(done) {
      done();
      return
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style>

</style>
