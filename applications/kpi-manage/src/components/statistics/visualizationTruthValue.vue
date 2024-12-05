<template>
  <div class="visalization">
    <iframe :src="iframeUrl" frameborder="0" style="width: 100%;height: 100%;"></iframe>
  </div>
</template>

<script>
export default {
  props:{
    runid:{
      type:String
    },
    sceneInfo:{
      type:Object
    }
  },
  data(){
    return{
      iframeUrl:'',
      reqip: ''
    }
  },
  created(){
    const urlParams = new URLSearchParams(window.location.search);
    this.reqip= urlParams.get('reqip') || '';
    this.iframeUrl = `${this.reqip}/pointcloud/visualization?dataset=${this.sceneInfo.dut_dataset}&app_name=kpi&client_name=${window.server.client_name}&kpi=${this.runid}`
    // this.iframeUrl = `${this.reqip}/bevfront/visualization?dataset=${this.sceneInfo.dut_dataset}&app_name=kpi&client_name=${window.server.client_name}&kpi=${this.runid}`
  }
}
</script>

<style>
.visalization{
  height: calc(100vh - 430px);
}
</style>