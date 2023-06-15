<template>
  <div class="history">
    <p class="title">历史数据</p>
    <!-- list列表 -->
    <div class="list">
      <div class="list-item" v-for="(item, index) in data" :key="item.id" :class="{'lastest': index === 0}">
        <!-- runId & 状态 -->
        <div class="list-item-line">
          <span class="list-item-id">{{ item.id }}</span>
          <span class="run-status" :class="statusMap[item.status].class">{{ statusMap[item.status].text }}</span>
        </div>
        <!-- 执行时间 & 执行人 -->
        <div class="list-item-line mt-4">
          <span class="list-item-time">{{ item.time }}</span>
          <span class="list-item-user">
            <span>{{ item.user }}</span>
            <span class="list-item-user-icon"></span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: Array,
      default: []
    }
  },
  data() {
    this.statusMap = {
      '-1': { text: '失败', class: 'failed' },
      '0': { text: '进行中', class: 'doing' },
      '1': { text: '已通过', class: 'done' },
    }
    return {

    }
  }
}
</script>

<style scoped lang="scss">
.history {
  height: 100%;
  font-family: 'PingFang SC';
  background-color: #ffffff;
  border-radius: 0 0 12px 12px;
  padding: 0 8px;
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  .title {
    font-weight: 600;
    font-size: 20px;
    line-height: 28px;
    color: #2D2F39;
    padding: 16px;
  }
  .list {
    height: calc(100% - 60px);
    overflow: auto;
    &-item {
      padding: 12px 16px;
      color: #9194A1;
      font-size: 14px;
      line-height: 22px;
      &.lastest {
        background: linear-gradient(90deg, #FFF1E5 -3.88%, rgba(255, 241, 229, 0) 100%);
        border-radius: 8px;
      }
      &-line {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      &-id {
        font-family: 'Poppins';
        font-weight: 600;
        font-size: 18px;
        line-height: 28px;
        color: #2D2F39;
      }
      &-user {
        display: flex;
        align-items: center;
        &-icon {
          display: inline-block;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background-color: #D9D9D9;
          margin-left: 6px;
        }
      }
    }
  }
  .mt-4 {
    margin-top: 4px;
  }
  .run-status {
    margin-top: -20px;
    transform-origin: right bottom;
  }
}
</style>