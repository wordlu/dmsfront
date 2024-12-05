<!-- 路侧实时检视版本 -->
<template>
  <div id="roadsidevisualization">
    <div class="view">
      <div class="main">
        <div class="container">
          <threeDView />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import threeDView from "../../components/visualization/roadsideThreeDView.vue";
import { loadCSVData, loadODSData } from '../../components/socket/roadsideSocket';
import { onMounted } from 'vue';

onMounted(async () => {
  loadCSVData()
  // loadODSData()
})

</script>

<style lang="scss">
#roadsidevisualization{
  width: 100%;
  height: 100%;
  .view{
    width: 100%;
    height: 100%;
    display: flex;
    .main{
      flex: 1;
      height: 100%;
      background: #000000;
      border-radius: 12px;
      position: relative;
      .container{
        width: 100%;
        // height: 50%;
        height: calc(100% - 2px);
      }
    }
  }
}
</style>