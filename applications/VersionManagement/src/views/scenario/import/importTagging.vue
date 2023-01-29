<template>
  <div id="importTagging">
    <el-dialog
      title="导入人工标签"
      :visible.sync="importTaggingProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item label="源文件地址"  prop="file_path">
            <el-input  v-model.trim="ruleForm.file_path" @change="setGroupname" :clearable="true"></el-input>
          </el-form-item>
          <el-form-item label="Trip ID" prop="trip_id">
            <el-input-number v-model="ruleForm.trip_id" @change="setGroupname" :min="1"></el-input-number>
          </el-form-item>
          <el-form-item label="场景组名称" prop="group_name">
            <el-input  v-model.trim="ruleForm.group_name"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
      </span>
      <!-- <span slot="footer" class="dialog-footer">
        <el-button @click="importTaggingProps.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="importTaggingProps.dialogVisible = false">确 定</el-button>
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
          importTaggingDataFile(this.ruleForm).then(res=>{
            console.log(res,'res')
            this.$message({
              message: 'Tagging Tool 文件导入成功',
              type: 'success'
            });
            this.importTaggingProps.dialogVisible = false
          }).catch(err=>{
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