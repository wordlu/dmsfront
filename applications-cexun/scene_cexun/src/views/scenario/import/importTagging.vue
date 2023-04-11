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

    <selectTagsVue @setTags="getTags" :selectTagsVueProps="selectTagsVueProps" v-if="selectTagsVueProps.dialogVisible" />
  </div>
</template>

<script>
import { importTaggingDataFile , tagging_check_scene_tree } from '@/api/scenario'
import { unwatchFile } from 'fs';
import selectTagsVue from './selectTags.vue';
export default {
  components:{
    selectTagsVue
  },
  props:{
    importTaggingProps:{
      type:Object
    }
  },
  data() {
    return {
      selectTagsVueProps:{
        dialogVisible: false,
        tags:[]
      },
      ruleForm: {
      },
      rules: {
        file_path: [
          { required: true, message: '请输入源文件地址', trigger: 'blur' },
          { min: 1, max: 255, message: '长度在 1 到 255 个字符', trigger: 'blur' }
        ],
        trip_id: [
          { required: true, message: '请输入tripId', trigger: 'blur' }
        ],
        group_name: [
          { required: true, message: '请输入场景组名称', trigger: 'blur' },
          { min: 1, max: 255, message: '长度在 1 到 255 个字符', trigger: 'blur' }
        ],
      }
    };
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          tagging_check_scene_tree(this.ruleForm.file_path).then(res=>{
            if(res.results.non_existent_scene_tree.length > 0){
              this.selectTagsVueProps.dialogVisible = true 
              this.selectTagsVueProps.tags = res.results.non_existent_scene_tree
              // this.ruleForm.create_custom_tags = res.results.non_existent_scene_tree
              // this.importTaggingFileParams(this.ruleForm)
            }else{
              this.importTaggingFileParams(this.ruleForm)
            }
          })
        } else {
          return false;
        }
      });
    },
    importTaggingFileParams(ruleForm){
      importTaggingDataFile(ruleForm).then(res=>{
        if (!(res&&res.results&&res.results.scene_obj_nums)) {
          res.scene_obj_nums = 0
        }
        this.$message({
          message: 'Tagging Tool 文件成功导入'+res.results.scene_obj_nums+'条',
          type: 'success'
        });
        this.importTaggingProps.dialogVisible = false
        this.$emit('refresh');
      }).catch(err=>{
        this.$message({
          message:err.error_message,
          type: 'error'
        });
      })
    },
    getTags(tags){
      if(!tags){
        this.importTaggingFileParams(this.ruleForm)
      }else{
        this.ruleForm.create_custom_tags = tags
        this.importTaggingFileParams(this.ruleForm)
      }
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
