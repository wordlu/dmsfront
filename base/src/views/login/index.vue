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
          <!-- 账户 -->
          <el-form-item :label="$t('login.username')" prop="account">
            <el-input type="text" v-model.trim="ruleForm.account" tabindex="1" autocomplete="on" size="small"></el-input>
          </el-form-item>
          <!-- 密码 -->
          <el-form-item  :label="$t('login.password')" prop="password">
            <el-input type="password" v-model.trim="ruleForm.password" autocomplete="off" show-password size="small"></el-input>
          </el-form-item>
          <!-- 系统 -->
          <el-form-item :label="$t('login.system')" prop="system">
            <el-select v-model="ruleForm.system" aria-setsize="mini">
              <el-option
                v-for="item in options"
                :key="item.DeptName"
                :label="lang == 'zh'?item.DeptNameCh:item.DeptName"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <div style="margin-left:60px;margin-bottom:15px">
            <el-checkbox v-model="savePassWord"> {{$store.getters.language === 'zh'?'记住密码':'Remember the password'}}</el-checkbox>
          </div>
          <el-form-item>
            <!-- 登录 -->
            <el-button size="small" type="" @click="submitForm('ruleForm')" >{{ $t('login.logIn') }}</el-button>
            <!-- 忘记密码 -->
            <el-button type="text" @click="openChangePasswordPage" style="font-size:12px;float:right">{{ $t('login.forgot') }}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import LangSelect from '@/components/LangSelect'
import SocialSign from './components/SocialSignin'
import md5 from 'js-md5';
import store from '@/store'


export default {
  name: 'Login',
  components: { LangSelect, SocialSign },
  data() {
    var validateUser = (rule, value, callback) => {
      if (value === '') {
        callback(new Error(this.$t('home.Please_enter_your_name')));
      } else {
        if (this.ruleForm.password !== '') {
          this.$refs.ruleForm.validateField('ruleForm');
        }
        callback();
      }
    };
    var validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error(this.$t('home.Please_enter_password')));
      }  else {
        callback();
      }
    };
    return {
      loading:false,
      savePassWord:false,
      ruleForm: {
        account: '',
        password: '',
        system:1
      },
      options:[],
      rules: {
        account: [
          { validator: validateUser, trigger: 'blur' }
        ],
        password: [
          { validator: validatePass, trigger: 'blur' }
        ]
      },
      logoImge:require('../../assets/images/logo.png'),
    }
  },
  created(){
    if(Cookies.get('spw')){
      let spw = JSON.parse(Cookies.get('spw'))
      this.ruleForm.account = spw.account
      this.ruleForm.password = spw.password
      this.ruleForm.system = spw.system
      this.savePassWord = true
    }
    store.dispatch('operation/getConfigure').then(res=>{
      if(!Cookies.get('spw')){
        this.ruleForm.system = res.system.department[0].id?parseInt(res.system.department[0].id):null
      }
      this.options = res.system.department;
    })

  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  methods: {
    openChangePasswordPage(){
      // let herf = 'http://192.168.1.36/api/ld_user/password'
      // window.open(herf);
      let routeUrl = this.$router.resolve({
        path: '/forget/emil'
      })
      window.open(routeUrl.href, '_blank')
    },
     getPrefix(){
      let isTrue = false
      for(let i=0;i<this.options.length;i++){
        if(this.options[i].id == this.ruleForm.system){
          isTrue = true
          return this.options[i].routerPrefix
        }
      }
      // this.options.forEach(item => {
      //   if(item.id == this.ruleForm.system){
      //     console.log(item.routerPrefix ,'item.id ')
      //     isTrue = true
      //     return item.routerPrefix
      //   }
      // });
      if(!isTrue){
        console.log('daozhele ')
        return false
      }
    },
    async submitForm(formName) {
      let getPrefix = this.getPrefix()
      console.log(this.ruleForm,'this.ruleForm')
      let ruleForm = {
        account:this.ruleForm.account,
        password:md5(this.ruleForm.password),
        system:this.ruleForm.system,
        ststemPrefix:getPrefix?getPrefix:'',
        department:this.ruleForm.system == 3?'version':this.ruleForm.system == 1?'vehicle' :this.ruleForm.system == 2?'road':''
      }

      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          this.$store.dispatch('operation/login', ruleForm)
            .then(() => {
              this.$router.push({ path: '/' })
              this.loading = false
              if(this.savePassWord){
                Cookies.set('spw', JSON.stringify(this.ruleForm))
              }
            })
            .catch((err) => {
              this.loading = false
              if(err.error_message == 'not allowed to enter the system'){
                this.$message({
                  message:'该系统未注册此账号，请切换系统尝试',
                  type: 'warning'
                });
              }else if(err.error_message == 'account error or password error'){
                this.$message({
                  message:'账户名或密码错误',
                  type: 'warning'
                });
              }else{
                this.$message({
                  message:'登录失败',
                  type: 'warning'
                });
              }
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
    height: 370px;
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
