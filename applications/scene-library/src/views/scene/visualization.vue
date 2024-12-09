<template>
  <iframe :src="iframeUrl" frameborder="0" style="width: 100%;height: 100%;"></iframe>
</template>

<script>
export default {
  data(){
    return{
      // iframeUrl:'/bevfront/visualization'
      iframeUrl:'/pointcloud/visualization'
    }
  },
  created(){
    this.iframeUrl += `?dataset=${this.$route.params.dataset}&app_name=${this.$route.params.app_name}&endtime=${this.$route.params.endtime}&starttime=${this.$route.params.starttime}&client_name=${window.server.client_name}`
  }
}
</script>

<style>

</style>