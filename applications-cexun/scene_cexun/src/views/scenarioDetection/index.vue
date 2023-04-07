<template>
  <div id="scenarioDetection">
    <el-steps :active="active" simple>
      <el-step :title="$t('cutIn.Scene_screening')" icon="el-icon-finished"></el-step>
      <el-step :title="$t('cutIn.scene_config')" icon="el-icon-edit-outline"></el-step>
      <el-step :title="$t('cutIn.Filter_configuration')" icon="el-icon-document"></el-step>
      <el-step :title="$t('cutIn.success')" icon="el-icon-document-checked"></el-step>
    </el-steps>
    <component :is="currentComponent" />
  </div>
</template>

<script>
  import screenBox from './screen/screen';
  import selectConfiguration from './selectConfiguration/selectConfiguration';
  import screenConfiguration from './screenConfiguration/screenConfiguration';
  import wait from './waitOrder/wait'

  export default {
    components:{ screenBox, selectConfiguration, screenConfiguration, wait },
    name: 'scenarioDetection',
    data() {
      return {
        currentComponent:'',
        active:0
      }
    },
    created() {

    },
    watch:{
      $route:{
        handler(newRouter){
          if(newRouter.query.active == undefined || this.$Base64.decode(newRouter.query.active) == 'screen'){
            this.currentComponent = 'screenBox'
            this.active = 0
          }else if(this.$Base64.decode(newRouter.query.active) == 'selectConfiguration'){
            this.currentComponent = 'selectConfiguration'
            this.active = 1
          }else if(this.$Base64.decode(newRouter.query.active) == 'screenConfiguration'){
            this.currentComponent = 'screenConfiguration'
            this.active = 2
          }else if(this.$Base64.decode(newRouter.query.active) == 'wait'){
            this.currentComponent = 'wait'
            this.active = 4
          }
        },
        immediate: true
      }
    },
    methods: {

    }
  }
</script>

<style scoped>
#scenarioDetection{
  padding: 10px;
  background-color: rgb(240, 242, 245);
}
</style>
