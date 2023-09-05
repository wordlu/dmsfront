<template>
  <div id="IndicatorCalculation">
    <topBar />
    <splitpanes class="default-theme" horizontal :push-other-panes="false" style="height:calc(100% - 100px)">
      <pane>
        <splitpanes :push-other-panes="false">
          <pane size="60">
            <div class="splitpane_content">
              <threeDView />
            </div>
          </pane>
          <pane>
            <splitpanes horizontal>
              <pane> <cameraVideo /> </pane>
              <pane>   
                <splitpanes>
                  <pane size="30"> <attrDisplay /> </pane>
                  <pane> <attrList /> </pane>
                </splitpanes>
              </pane>
              <pane></pane>
            </splitpanes>
          </pane>
        </splitpanes>
      </pane>
    </splitpanes>
    <videoBar />
  </div>
</template>

<script>
// In your Vue component.
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
//顶部功能区域
import topBar from '@/components/IndicatorCalculation/topBar.vue'
//底部帧控制器
import videoBar from '@/components/IndicatorCalculation/videoBar.vue'
//3d 视图
import threeDView from '@/components/IndicatorCalculation/threeDView.vue' 
//车载摄像头视频
import cameraVideo from '@/components/IndicatorCalculation/cameraVideo.vue'
//属性显示
import attrDisplay from '@/components/IndicatorCalculation/attrDisplay.vue'
//属性列表
import attrList from '@/components/IndicatorCalculation/attrList.vue'
export default {
  components: { Splitpanes, Pane , videoBar , threeDView , cameraVideo , topBar , attrDisplay , attrList },
}
</script>

<style lang="scss">
#IndicatorCalculation{
  width: 100%;
  height:100vh;
  max-height: 100vh;
  overflow: auto;
  background: #08080A;
  box-sizing: border-box;
  .splitpanes__splitter{
    background: #08080A;
  }
  .default-theme.splitpanes--vertical>.splitpanes__splitter, .default-theme .splitpanes--vertical>.splitpanes__splitter{
    width: 2px;
    border-left: 2px solid rgba(255, 255, 255, 0.1);
  }
  .default-theme.splitpanes--horizontal>.splitpanes__splitter, .default-theme .splitpanes--horizontal>.splitpanes__splitter{
    height: 2px;
    border-top: 2px solid rgba(255, 255, 255, 0.1);
  }
  .default-theme.splitpanes--vertical>.splitpanes__splitter, .default-theme .splitpanes--vertical>.splitpanes__splitter:hover{
    width: 2px;
    border-left: 2px solid rgba(247, 247, 243, 0.37);
  }
  .default-theme.splitpanes--horizontal>.splitpanes__splitter, .default-theme .splitpanes--horizontal>.splitpanes__splitter:hover{
    height: 2px;
    border-top: 2px solid rgba(247, 247, 243, 0.37);
  }
  .splitpanes__pane {
    min-width:30px;
    display: flex;
    background: #08080A;
    justify-content: center;
    font-family: Helvetica, Arial, sans-serif;
    color: rgba(255, 255, 255, 0.6);
  }
  .splitpane_content{
    width: 100%;
    height: 100%;
  }
}
</style>