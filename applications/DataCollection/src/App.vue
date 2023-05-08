<template>
  <div id="DataCollection_FrontEnd">
    <router-view />
  </div>
</template>

<script>
import $ from 'jquery'
// 多语言 乾坤框架 子服务依赖
import actions from '@/actions/actions'
export default {
  name: 'App',
  // 语言切换
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    console.log(this.$i18n,'this.$i18n')
    console.log(this.$CommandInfoIsVisible,'this.$CommandInfoIsVisible')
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

}
</style>
