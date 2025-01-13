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
    this.iframeUrl += `?dataset=datasets${this.$route.query.datasetprefix}&app_name=${this.$route.params.app_name}&client_name=${window.server.client_name}`
  }
}
</script>

<style>

</style>