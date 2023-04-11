<!--
 * @Author: your name
 * @Date: 2021-08-30 15:48:01
 * @LastEditTime: 2021-09-29 09:39:08
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\calibration\index.vue
-->
<template>
  <div id="calibration_blank">
    <iframe id='calibration_view' name='calibration_view' src="/lidar_cali" width="100%" :height="heightH"></iframe>
  </div>
</template>

<script>
export default {
  data(){
    return{
      isOk:false,
      calibration_url:'/lidar_cali'
    }
  },
  computed:{
    heightH: function() {
      const windowH = document.documentElement.clientHeight + 'px'
      return windowH
    },
  }
}
</script>

<style lang="scss">
#calibration_blank{
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
}
</style>
