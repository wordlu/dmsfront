<template>
  <div id="updatePassWord">
    <el-dialog
      title="修改密码"
      :visible.sync="updatePassWordProps.dialogVisible"
      width="30%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form size="mini" :model="ruleForm" status-icon :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="密码" prop="pass">
            <el-input type="password" v-model="ruleForm.pass" autocomplete="off"></el-input>
          </el-form-item>
          <el-form-item label="确认密码" prop="checkPass">
            <el-input type="password" v-model="ruleForm.checkPass" autocomplete="off"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button :loading="loading" type="primary" @click="submitForm('ruleForm')">提交</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
            <el-button size="mini" @click="updatePassWordProps.dialogVisible = false">取 消</el-button>
          </el-form-item>
        </el-form>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { func_report_user } from '@/api/dailyReport'
export default {
  props:{
    updatePassWordProps:{
      type:Object
    }
  },
  data() {
    var validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入密码'));
      } else {
        if (this.ruleForm.checkPass !== '') {
          this.$refs.ruleForm.validateField('checkPass');
        }
        callback();
      }
    };
    var validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'));
      } else if (value !== this.ruleForm.pass) {
        callback(new Error('两次输入密码不一致!'));
      } else {
        callback();
      }
    };
    return {
      ruleForm: {
        pass: '',
        checkPass: '',
      },
      rules: {
        pass: [
          { validator: validatePass, trigger: 'blur' }
        ],
        checkPass: [
          { validator: validatePass2, trigger: 'blur' }
        ]
      },
      loading:false
    };
  },
  methods: {
    submitForm(formName) {

      console.log(this.updatePassWordProps,'updatePassWordProps');
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          let options = {
            // account:this.updatePassWordProps.account,
            password:this.ruleForm.pass
          }

          func_report_user(options).then(res=>{
            this.updatePassWordProps.dialogVisible = false
            this.$message({
              message: '修改成功,请重新登录',
              type: 'success'
            });
            this.loading = false
            this.$emit("logoutSubmit")
          }).catch((err)=>{
            this.$message.error('修改失败，请联系相关工作人员');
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
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
  }
}
</script>

<style>

</style>
