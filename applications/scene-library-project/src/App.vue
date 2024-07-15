<template>
  <div id="sceneLibraryProject">
    <router-view :key="key"/>
  </div>
</template>

<script>
export default {
  created(){
    let params = this.getQueryVariable()
    if(params.lang){
      this.$i18n.locale = params.lang
    }
  },
  computed: {
    key() {
      return this.$route.name?this.$route.name+ +new Date():this.$route+ +new Date()
    }
  },
  methods:{
    getQueryVariable() {
      let href = window.location.href
      let query = href.substring(href.indexOf('?')+1);
      let vars = query.split("&");
      let obj = {}
      for (var i = 0; i < vars.length; i++) {
        let pair = vars[i].split("=");
        obj[pair[0]] = pair[1]
      }
      return obj;
    }
  }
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
#sceneLibraryProject {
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
