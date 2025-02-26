<!-- logger回放可视化 -->
<template>
  <div id="replayvisualization">
    <div class="base-content" v-if="route.query.viewportId !== 'changcheng'">
      <div class="view">
        <div class="main">
          <div class="container">
            <threeDView />
          </div>
          <!-- <cameras /> -->
          <toolBarVue />
          <videoBarVue />
        </div>
      </div>
    </div>
    <div class="special-content" v-else>
      <div class="content">
        <div class="view">
          <div class="main">
            <div class="container">
              <threeDView />
            </div>
            <cameras />
            <toolBarVue />
          </div>
        </div>
        <div class="view">
          <div class="main">
            <div class="container">
              <threeDView1 />
            </div>
            <!-- <cameras /> -->
            <toolBarVue1 />
          </div>
        </div>
      </div>
      <videoBarVue1 />
    </div>
    
  </div>
</template>

<script setup lang="ts">
import videoBarVue from "./components/videoBar.vue";
import videoBarVue1 from "./components/videoBar1.vue";
import toolBarVue from "./components/toolBar.vue";
import toolBarVue1 from "./components/toolBar1.vue";
import threeDView from "@/components/visualization/replayThreeDView.vue";
import threeDView1 from "@/components/visualization/replayThreeDView1.vue";
import cameras from "@/components/camera/cameras.vue";
import { createHub, initAllSocket } from '@/components/socket/replaysocket';
import { initAllSocket1 } from '@/components/socket/replaysocket1';
import { ref , watch, onMounted } from 'vue';
import { useRouter , useRoute } from 'vue-router'
import { dataSetStore } from '@/pinia/dataSet';
import { findAll } from '@/api/jsonApi'
import gostore from '@/services/governance-store'

const dataSet = dataSetStore();
const route = useRoute()

onMounted(() => {
  if (route.query.viewportId !== 'changcheng') {
    initAllSocket()
  } else {
    initAllSocket1()
  }
})
</script>

<style lang="scss">
#replayvisualization{
  width: 100%;
  height: 100%;
  .base-content {
    width: 100%;
    height: 100%;

    .view{
      width: 100%;
      height: 100%;
      display: flex;
      #toolBar{
        height: 80%;
      }
      .main{
        flex: 1;
        height: 100%;
        background: #000000;
        // border-radius: 12px;
        position: relative;
        .container{
          width: 100%;
          // height: 50%;
          height: calc(100% - 80px);
        }
      }
      .vdr-container.active{
        border-color: #ffffff!important;
      }
      .vdr-container.dragging{
        border-color: #ffffff!important;
      }
      .draggable-container{
        width: 100%;
        height: 100%;
        overflow: hidden;
        img{
          width: 400px;
          height: auto;
        }
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
  .special-content {
    width: 100%;
    height: 100%;

    .content{
      width: 100%;
      height: 100%;
      display: flex;

      .view{
        width: 50%;
        height: 100%;
        display: flex;
        #toolBar{
          height: 80%;
        }
        .main{
          flex: 1;
          height: 100%;
          background: #000000;
          // border-radius: 12px;
          position: relative;
          .container{
            width: 100%;
            // height: 50%;
            height: calc(100% - 80px);
          }
        }
        .vdr-container.active{
          border-color: #ffffff!important;
        }
        .vdr-container.dragging{
          border-color: #ffffff!important;
        }
        .draggable-container{
          width: 100%;
          height: 100%;
          overflow: hidden;
          img{
            width: 400px;
            height: auto;
          }
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }
    }
  }
}
</style>