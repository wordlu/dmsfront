<template>
  <div class="params">
    <div class="params-content">
      <p class="params-title">参数</p>
      <div class="params-list">
        <!-- 参数列表 -->
        <div class="params-item" v-for="(item, index) in paramList" :key="item.key">
          <p class="params-item-name">{{ item.name }}</p>
          <div>
            <p class="params-item-key">key</p>
            <div class="params-item-key-val">{{ item.key }}</div>
          </div>
          <div class="pt-4">
            <p class="params-item-key">Placeholder</p>
            <div class="params-item-key-val">{{ item.placeholder }}</div>
          </div>
          <!-- 分割线 -->
          <p class="split-line"  :class="{'hide': index === paramList.length -1}"></p>
        </div>
      </div>
    </div>
    <el-button type="primary" class="run-btn" @click="runClick">
      <svg-icon icon-class="projectFlowRun" style="width:10px;height:16px"/>
    </el-button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      paramList: [
        {name: '算法一', key: 'default key', placeholder: 'default placeholder'}, 
        {name: '算法二', key: 'default key', placeholder: 'default placeholder'}, 
        {name: '算法三', key: 'default key', placeholder: 'default placeholder'}
      ]
    }
  },
  created() {
    // this.getList()
  },
  methods: {
    runClick() {
      this.$router.push(`/project/projectFlowHistory/12`)
    }
    
  }
    
}
</script>

<style scoped lang="scss">
.params {
  height: calc(100% - 32px);
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  font-family: 'PingFang SC';
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px 16px;
  width: 320px;
  &-content {
    flex: 1;
  }
  &-title {
    font-weight: 600;
    font-size: 24px;
    line-height: 32px;
    color: #2D2F39;
  }
  &-list {
    height: calc(100% - 40px);
    overflow: auto;
  }
  &-item {
    padding-top: 24px 0;
    &-name {
      margin-top: 24px;
      font-weight: 600;
      font-size: 12px;
      line-height: 20px;
      color: #2D2F39;
    }
    &-key {
      font-size: 14px;
      line-height: 22px;
      color: #5A5E72;
      margin: 12px 0 4px;
      &-val {
        box-sizing: border-box;
        line-height: 40px;
        border: 1px solid #E1E3EB;
        border-radius: 4px;
        font-size: 14px;
        padding-left: 12px;
        color: #C2C5D6;
      }
    }
  }
  .run-btn {
    width: 100%;
    border-radius: 8px;
  }
}
.pt-4 {
  padding-top: 4px;
}
.split-line {
  margin-top: 24px;
  height: 1px;
  width: 200%;
  border-radius: 198px;
  background: rgba(11, 12, 14, 0.12);
  transform: scale(0.5) translateX(-50%);
  &.hide {
    display: none;
  }
}

.el-button--primary{
  background-color: #FF7900!important;
  border-color: #FF7900!important;
  color: #ffffff!important;
}
.el-button{
  background: #F3F4F7;
  color: #2D2F39;
}
.el-button:hover{
  color: #2D2F39;
  border-color: #DCDFE6;
}
.el-button--primary:hover{
  color: #ffffff;
}
</style>