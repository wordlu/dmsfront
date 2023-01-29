<!--
 * @Author: your name
 * @Date: 2021-07-09 14:48:54
 * @LastEditTime: 2021-08-31 10:26:04
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\App.vue
-->
<template>
  <div id="commonPipeline">
    <router-view />
  </div>
</template>

<script>
import $ from 'jquery'
import actions from '@/actions/actions'
export default {
  name: 'reactApp',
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
  },
  mounted(){
    actions.onGlobalStateChange((state,prevState)=>{
      // 主框架传递路由信息，检测是否变更写入vuex
      if (state.url!=prevState.url) {
        // console.log('主框架传入路由地址：',state,prevState);
        // window.location.reload()
        this.$store.dispatch('app/setPipeline', state.url)
        // console.log(this.$store,'kanan存进去url了吗');

      }
      // console.log(state,prevState);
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
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  background:#fff;
  // font-family: "Deng";
  padding-right: 0 !important;

}
</style>
