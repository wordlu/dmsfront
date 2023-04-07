<!--
 * @Author: your name
 * @Date: 2021-08-30 15:48:01
 * @LastEditTime: 2021-09-29 09:39:15
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\calibration\index.vue
-->
<template>
  <div id="calibration">
    <el-tooltip class="item" effect="dark" content="新建标定工具" placement="bottom-end">
      <el-button class="blank_href" type="success" size="mini" @click="openNewpage" circle>
        <svg-icon class-name="size-icon nextIcon" icon-class="blank"/>
      </el-button>
    </el-tooltip>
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
      const windowH = document.documentElement.clientHeight - 90 + 'px'
      return windowH
    },
  },
  mounted(){

  },
  methods:{
    openNewpage(){
      let routeUrl = this.$router.resolve({
        path: "/calibration/system"
      });
      window.open(routeUrl.href, '_blank');
    }
  }
}
</script>

<style lang="scss">
#calibration{
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  .blank_href{
    position: absolute;
    right: 378px;
    top: 17px;
  }
}
</style>
