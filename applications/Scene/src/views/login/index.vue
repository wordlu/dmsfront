<template>
  <div id="Login" :loading="loading">
    <div class="login-container">
      <div class="logo-title-container">
        <div class="grid-content bg-purple logo-title-rows">
          <img class="logo-image" :src="logoImge" alt="" draggable="false">
          <span class="logo-title-rows-span">
            <b>{{$t('login.title')}}</b>
          </span>
          <lang-select class="set-language language-box" />
        </div>
      </div>
      <div class="login-from-container">
        <el-form :model="ruleForm" status-icon :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="User" prop="account">
            <el-input type="text" v-model="ruleForm.account" tabindex="1" autocomplete="on" size="small"></el-input>
          </el-form-item>
          <el-form-item label="password" prop="password">
            <el-input type="password" v-model="ruleForm.password" autocomplete="off" show-password size="small"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button size="small" type="" @click="submitForm('ruleForm')" >{{ $t('login.logIn') }}</el-button>
            <el-button type="text" style="font-size:12px;float:right">忘记密码</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import { Loading } from 'element-ui'
import LangSelect from '@/components/LangSelect'
import SocialSign from './components/SocialSignin'
import md5 from 'js-md5';

export default {
  name: 'Login',
  components: { LangSelect, SocialSign },
  data() {
    var validateUser = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入用户名'));
      } else {
        if (this.ruleForm.password !== '') {
          this.$refs.ruleForm.validateField('ruleForm');
        }
        callback();
      }
    };
    var validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入密码'));
      }  else {
        callback();
      }
    };
    return {
      ruleForm: {
        account: '',
        password: '',
      },
      rules: {
        account: [
          { validator: validateUser, trigger: 'blur' }
        ],
        password: [
          { validator: validatePass, trigger: 'blur' }
        ]
      },
      logoImge:require('../../assets/images/logo.png'),
      loading: false,
    }
  },
  methods: {
      submitForm(formName) {
      let ruleForm = {
        account:this.ruleForm.account,
        password:md5(this.ruleForm.password)
      }
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          this.$store.dispatch('user/login', ruleForm)
            .then(() => {

              this.$router.push({ path: '/' })
              this.loading = false
              if (this.$store.getters.language === 'zh') {
                this.$notify({
                title:  this.$store.getters.language === 'zh'?'成功':'successfully',
                message: '登录成功',
                type: 'success'
              });
              }else{
                this.$notify({
                title: 'success',
                message: 'Login successfully',
                type: 'success'
              });
              }

            })
            .catch((err) => {
              this.loading = false
              this.$message({
                message:err,
                type: 'warning'
              });
            })
        } else {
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

<style lang="scss">
#Login{
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  background: rgba($color: rgb(2, 0, 15), $alpha: .8);
  .login-container{
    width: 440px;
    height: 300px;
    box-shadow: 0 2px 12px 0 rgba(0,0,0,.3);
    position: absolute;
    left: 50%;
    top: 45%;
    margin-left: -220px;
    margin-top: -200px;
    .logo-title-container{
      padding: 10px;
      border-bottom: 1px solid rgba(0,0,0,.4);
      position: relative;
      .logo-title-rows{
        padding-left: 15px;
        display: flex;
        align-items: center;
        .logo-title-rows-span{
          flex: 1;
          margin-left: 15px;
          color: rgb(235, 94, 36);
        }
      }
      .logo-image{
        width: 115px;
      }
      .language-box{
        position: absolute;
        right: 10px;
        top: 20px;
      }
    }
    .login-from-container{
      padding: 10px 20px;
    }
  }
}

</style>
