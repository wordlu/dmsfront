<template>
  <div id="scriptList">
    <!-- <el-button>创建任务</el-button> -->
    <el-tabs v-model="activeName" class="tabs-area" @tab-click="handleClick">
      <el-tab-pane label="step1" name="first">
        <iframe 
          id="frames"
          frameborder="0"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          class="iframe-area"
          src="http://10.86.24.55:1025/project/dataSetList/LD93e755de">
        </iframe>
      </el-tab-pane>
      <el-tab-pane label="step1" name="step2">
        <iframe 
          id="frames"
          frameborder="0"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          class="iframe-area"
          src="http://10.86.24.55:1025/project/dataSetList/LD93e755de">
        </iframe>
      </el-tab-pane>
      <el-tab-pane label="step3" name="step3">
        <iframe 
          id="frames"
          frameborder="0"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          class="iframe-area"
          src="http://10.86.24.55:1025/project/dataSetList/LD93e755de">
        </iframe>
      </el-tab-pane>
      <el-tab-pane label="step4" name="step4">
        <iframe 
          id="frames"
          frameborder="0"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          class="iframe-area"
          src="http://10.86.24.55:1025/project/dataSetList/LD93e755de">
        </iframe>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>

export default {
  components:{
   
  },
  data(){
    return{
      activeName: 'first'
    }
  },
  created() {
  },
  methods:{
    handleClick(tab, event) {
        console.log(tab, event);
      }
  }
}
</script>

<style lang="scss">
#scriptList{
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  // display: flex;
  padding: 20px;

  .tabs-area {
    height: 100%;

    .el-tabs__content {
      height: 100%;

      .el-tab-pane {
        height: 100%;
      }
    }
  }

  .iframe-area{
    width: 100%;
    height: 100%;
  }

}

</style>