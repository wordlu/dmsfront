<template>
  <div class="addUser">
    <el-dialog
      title="新增用户"
      :visible.sync="addUserProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="small" label-width="100px" class="demo-ruleForm">
          <el-form-item label="账户名称" prop="account">
            <el-input v-model="ruleForm.account"></el-input>
          </el-form-item>
          <el-form-item label="姓名" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item label="所属公司" prop="tenant">
            <el-input v-model="ruleForm.tenant"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')" :loading="loading">立即创建</el-button>
            <el-button @click="addUserProps.dialogVisible=false">取 消</el-button>
          </el-form-item>
        </el-form>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { addUser } from '@/api/label_dms'
export default {
  props:{
    addUserProps:Object
  },
  data() {
    return {
      ruleForm: {
        account: '',
        name: '',
        email: '',
        check_mail_valid:false,
        role_id: 3,
        password: '123456',
        tenant:''
      },
      loading:false,
      rules: {
        account: [
          { required: true, message: '请输入账户名称', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        tenant: [
          { required: true, message: '请输入公司名称', trigger: 'blur' }
        ],
      }
    };
  },
  methods: {
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`)+'？',i18n.global.t(`common['系统提示']`), {
          confirmButtonText: i18n.global.t(`common['确定']`),
          cancelButtonText: i18n.global.t(`common['取消']`),
        })
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          const params = {
            account: this.ruleForm.account,
            name: this.ruleForm.name,
            email: `${this.ruleForm.account}@liangdao.ai`,
            check_mail_valid:false,
            role_id: 3,
            password: '123456'
          }
          addUser(params).then(res=>{
            const params = {
              name:res.name,
              tenant:this.ruleForm.tenant,
              userid:res.id,
              account: res.account
            }
            this.$labelApi['addItem']('users',params).then(res=>{
              this.$emit('setList')
              this.addUserProps.dialogVisible = false
              this.loading = false
              this.$message({
                message: '新增用户成功',
                type: 'success'
              });
            }).catch(err=>{
              this.loading = false
            })
          }).catch(()=>{
            this.loading = false
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style>

</style>