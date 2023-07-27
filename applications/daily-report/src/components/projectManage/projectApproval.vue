<template>
  <div id="projectApproval">
    <el-dialog
      :title="projectApprovalProps.name+' 立项'"
      :visible.sync="projectApprovalProps.dialogVisible"
      width="500px"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="项目名称" prop="pre_sale_names">
            <el-input v-model="ruleForm.pre_sale_names"></el-input>
          </el-form-item>
          <el-form-item label="项目编号" prop="project_number">
            <el-input v-model="ruleForm.project_number"></el-input>
          </el-form-item>
          <el-form-item label="项目经理" prop="project_number">
            <el-select v-model="ruleForm.manager" placeholder="请选择项目经理">
              <el-option v-for="(item,index) in managers" :key="index" :label="item.account" :value="item.account"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <div style="font-size: 12px;margin-left: 25px;color: red;line-height: 18px;">
          * 确认立项后暂不支持重新立项，请谨慎填写.</div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="projectApprovalProps.dialogVisible = false">取 消</el-button>
        <el-button :loading="loading" size="mini" type="primary" @click="submitForm('ruleForm')">确 认 立 项</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { func_project_approval } from '@/api/dailyReport'
export default {
  props:{
    projectApprovalProps:{
      type:Object
    }
  },
  data() {
    return {
      loading:false,
      ruleForm: {
        pre_sale_names: '',
        project_number: '',
        manager:''
      },
      rules: {
        pre_sale_names: [
          { required: true, message: '请输入项目名称', trigger: 'blur' }
        ],
        project_number: [
          { required: true, message: '请输入项目编号', trigger: 'blur' }
        ],
        manager: [
          { required: true, message: '请选择项目经理', trigger: 'change' }
        ],
      },
      managers:[]
    };
  },
  created(){
    this.getAllManager()
  },
  methods: {
    getAllManager(){
      this.$api['findAll']('users',{
        role:'项目经理'
      }).then(res=>{
        this.managers = res.data
      })
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          this.ruleForm.project_id = this.projectApprovalProps.id;
          func_project_approval(this.ruleForm).then(res=>{
            this.$message({
              message: `${this.projectApprovalProps.name} 立项成功`,
              type: 'success'
            });
            this.projectApprovalProps.dialogVisible = false;
            this.$emit('reList')
            this.loading = false;
          }).catch(err=>{
            this.$message({
              message: '立项失败请联系管理员',
              type: 'warning'
            });
            this.loading = false
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          this.projectApprovalProps.dialogVisible = false
        })
        .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
#projectApproval{
  .el-form-item__label{
    width: 130px!important;
  }
  .el-form-item__content{
    margin-left: 130px!important;
  }
}

</style>