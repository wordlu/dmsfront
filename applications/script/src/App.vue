<template>
  <div id="script">
    <router-view/>
  </div>
</template>

<script>
import jsCookie from 'js-cookie';
export default {
  mounted(){
    this.$i18n.locale = jsCookie.get('language')?jsCookie.get('language'):'zh'
  },
  watch:{
    '$i18n.messages':{
      deep: true,
      handler(val) {
        console.log(this.$i18n,'val')
      }
    }
  },
}
</script>

<style lang="scss">
*{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
html,body{
  width: 100%;
  height: 100%;
}
#script {
  width: 100%;
  height: 100%;
  overflow: auto;
}

::-webkit-scrollbar-track-piece {
  background: #d3dce6;
}

::-webkit-scrollbar {
  width: 2px;
  height: 2px;
}

::-webkit-scrollbar-thumb {
  background: #99a9bf;
  border-radius: 20px;
}
</style>
