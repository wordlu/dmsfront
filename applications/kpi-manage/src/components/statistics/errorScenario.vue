<template>
  <div class="error-scenario-content">
    <div class="check-type">
      <div class="radio-area">
        <el-radio-group v-model="radioData" class="ml-4">
          <el-radio label="" size="large">全部</el-radio>
          <el-radio v-for="item in redioArray" :key="item.key+item.value" :label="item.key" size="large">{{ item.value }}</el-radio>
        </el-radio-group>
      </div>
      <div class="videos">

      </div>
    </div>
    <div class="error-list">
      <div class="title">错误列表</div>
      <div class="list-area">
        <div class="list" v-for="item in errorList" :key="item.id">
        
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  components: {
    
  },
  watch:{
  },
  mounted() {
  },
  data() {
    return {
      radioData: '',
      errorList: [{}, {}],
      redioArray: [
        {key: 'Collision', value: '物体碰撞'},
        {key: 'Low PR', value: '低召回率、低准确率'},
        {key: 'Distance', value: '物体距离差超限'},
        {key: 'Velocity', value: '物体速度差超限'},
        {key: 'FN', value: '连续多帧漏识别FN'},
        {key: 'FP', value: '连续多帧多识别FP'},              
      ]
    }
  }
}
</script>
<style lang="scss">
  .error-scenario-content {
    display: flex;
    overflow: auto;
    height: calc(100vh - 430px);

    .error-list {
      width: 20%;
      min-width: 330px;
      height: 100%;
      overflow: auto;
      padding: 16px 0px;
      background: #FCFCFD;
      border-radius: 16px;

      .title {
        color: #2D2F39;
        font-size: 20px;
        font-style: normal;
        font-weight: 600;
        margin-bottom: 16px;
      }

      .list-area {
        display: flex;
        flex-direction: column;

        .list {
          height: 102px;
          background: #F9F9FB;
          margin-bottom: 10px;
        }
      }
    }

    .check-type {
      display: flex;
      flex-direction: column;
      margin-right: 24px;
      flex: 1;
      height: 100%;

      .radio-area {
        margin-bottom: 16px;
      }
      
      .videos {
        height: 100%;
        border-radius: 12px;
        background: var(--01-netural-n-020, #F9F9FB);
      }
      // .el-radio.el-radio--large .el-radio__inner {
      //   background-color: #FF7900 !important;
      //   border-color:#FF7900 !important;
      // }

      .el-radio.is-checked {
        border: 1px solid #FF7900;
        .el-radio__label {
          color: #FF7900;
          font-size: 16px;
        }

        .el-radio__inner {
          background-color: #FF7900;
          border-color:#FF7900;
        }
      }

      .el-radio {
        margin-right: 20px;
        padding: 10px;
        border-radius: 99px;
        border: 1px solid #E1E3EB;
        height: 32px;

        .el-radio__label {
          color: #2D2F39;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
        }
        
      }
    }
  }
</style>