<template>
  <div class="params">
    <div class="params-content">
      <p class="params-title">参数</p>
      <div class="params-list">
        <!-- 参数列表 -->
        <div class="params-item" v-for="(val, key, index) in params" :key="key">
          <!-- 分割线 -->
          <p class="split-line"  :class="{'hide': index === 0}"></p>
          <p class="params-item-name">{{ val.name }}</p>
          <div v-for="(p_val, p_key, p_index) in val.params" :key="p_val" :class="{'pt-4': p_index !== 0}">
            <p class="params-item-key">{{ p_key }}</p>
            <el-input class="params-item-key-val" v-model="val.params[p_key]" >{{ key }}</el-input>
          </div>
        </div>
      </div>
    </div>
    <el-button v-if="isRuning" type="danger" class="run-btn" @click="stopClick">
      <svg-icon icon-class="projectFlowPause" style="width:10px;height:16px"/>
    </el-button>
    <el-button v-else type="primary" color="#FF7900" class="run-btn" @click="runClick">
      <svg-icon icon-class="projectFlowRun" style="width:10px;height:16px"/>
    </el-button>
  </div>
</template>

<script>
export default {
  props: {
    execParams: {
      type: Object,
      default: {}
    },
    isRuning: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      params: [
        {name: '算法一', key: 'default key', placeholder: 'default placeholder'}, 
        {name: '算法二', key: 'default key', placeholder: 'default placeholder'}, 
        {name: '算法三', key: 'default key', placeholder: 'default placeholder'}
      ]
    }
  },
  created() {
  },
  methods: {
    runClick() {
      this.$emit('run', this.params)
    },
    stopClick() {
      this.$emit('stop')
    },
    toHistoryPage(){
      this.$router.push(`/project/projectFlowHistory/${this.$route.params.id}`)
    }
  },
  watch: {
    execParams(newVal) {
      this.params = newVal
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
  padding: 24px 0;
  width: 320px;
  &-content {
    flex: 1;
    overflow: hidden;
  }
  &-title {
    padding: 0 16px;
    font-weight: 600;
    font-size: 24px;
    line-height: 32px;
    color: #2D2F39;
  }
  &-list {
    height: calc(100% - 40px);
    overflow: auto;
    padding: 0 16px;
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
        height: 40px;
        border-radius: 4px;
        font-size: 14px;
        color: #C2C5D6;
      }
    }
  }
  .run-btn {
    margin: 0 16px;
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
</style>