<template>
  <div id="DailyReport_FrontEnd">
    <router-view />
  </div>
</template>

<script>
import $ from 'jquery'
// 多语言 乾坤框架 子服务依赖
import actions from '@/actions/actions'
import jsCookie from 'js-cookie'
export default {
  name: 'App',
  // 语言切换
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    if(this.$i18n.locale == 'ja'){
      $('.html').css('font-family','msgothic')
      $('body').css('font-family','msgothic')
    }else if(this.$i18n.locale == 'en'){
      $('.html').css('font-family','calibrii')
      $('body').css('font-family','calibrii')
    }else if(this.$i18n.locale == 'zh'){
      $('.html').css('font-family','Deng')
      $('body').css('font-family','Deng')
    }

    const account = jsCookie.get('account')
    const params = {
        'account': account
      }
    this.$api['findAll']('users',params).then(res=>{
        // console.log(res.data[0].name,'acc');
        let  account_cn = res.data[0].name
        // this.usernamesArray = res.data

        // 设置一个名为 'account' 的 Cookie，值为 'exampleValue'
        document.cookie = `account_cn=${account_cn};`

        // 你也可以包含其他选项，比如过期时间和路径

        // alert('accname')
        // Cookies.set('account_cn', account_cn, { expires: 7, path: '/' });
      })
  },
  mounted(){
    actions.onGlobalStateChange((state,prevState)=>{
      this.$store.dispatch('app/setApiData', state.apiData)
      if(state.msg == 'zh'){
        this.$i18n.locale = state.msg
        this.$store.dispatch('app/setLanguage', state.msg)
      }else if(state.msg == 'en'){
        this.$i18n.locale = state.msg
        this.$store.dispatch('app/setLanguage', state.msg)
      }
    })

  },
  destroyed(){
    jsCookie.remove('account_cn');
    document.cookie = 'account_cn=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  }
}
</script>
<style lang="scss">
//英文
@font-face {
  font-family: calibrii;
  src: url('./assets/fonts/calibrii.ttf');
}
//中文
@font-face {
  font-family: Deng;
  src: url('./assets/fonts/Deng.ttf');
}
//日文
@font-face {
  font-family: msgothic;
  src: url('./assets/fonts/MS-Gothic-01.ttf');
}
*{
  margin:0;
  padding:0;
}
html,body{
  height: 100%;
  // -webkit-user-select: none;
  // -moz-user-select: none;
  // -ms-user-select: none;
  // user-select: none;
  background:#fff;
  // font-family: "Deng";
  padding-right: 0 !important;
  font-family: Poppins;
  font-style: normal;

}
</style>
