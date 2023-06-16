<template>
  <div id="flowHistory">
    <div class="left">
      <div class="left-top">
        <historyFlow />
      </div>
      <div class="left-bot">
        <algoDetail :data="selectedLog" />
        <historyLog />
      </div>
    </div>
    <div class="right">
      <historyList :data="historyData" />
    </div>
  </div>
</template>

<script>
import historyList from '@/components/flow/historyList.vue';
import algoDetail from '@/components/flow/algoDetail.vue'
import historyLog from '@/components/flow/historyLog.vue'
import historyFlow from '@/components/flow/historyFlow.vue';

export default {
  components: { historyList, algoDetail, historyLog , historyFlow },
  data() {
    return {
      historyData: [
        { id: 'Run ID1', time: '06-14 12:23:33', user: 'owner', status: 1 },
        { id: 'Run ID2', time: '06-14 12:20:33', user: '执行人', status: 0 },
        { id: 'Run ID3', time: '06-14 12:18:33', user: '宝宝', status: -1 },
        { id: 'Run ID4', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID5', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID6', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID7', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID8', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID9', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID10', time: '06-14 12:20:33', user: '执行人', status: 1 },
        { id: 'Run ID11', time: '06-14 12:20:33', user: '执行人', status: 1 },
      ],
      selectedLog: {
        name: '算法标题-算法1',
        status: 1,
        params: [{key: 'key1', placeholder: 'placeholder1'}, {key: 'key2', placeholder: 'placeholder2'}]
      }
    }
  }
}
</script>

<style scoped lang="scss">
#flowHistory {
  height: 100%;
  display: flex;
  background-color: #f3f4f7;
  .left {
    flex: 1;
    &-top {
      height: 320px;
    }
    &-bot {
      height: calc(100% - 320px);
      display: flex;
      background: #ffffff;
      // height: 100%;
      padding: 24px;
      display: flex;
      font-family: 'PingFang SC';
      color: #2D2F39;
    }
  }
  .right {
    width: 320px;
  }
}
</style>

<style lang="scss">
.run-status {
  display: inline-block;
  box-sizing: border-box;
  font-size: 24px;
  line-height: 38px;
  border-radius: 8px;
  width: 104px;
  text-align: center;
  border-width: 1px;
  border-style: solid;
  transform: scale(0.5);
  &.done {
    color: #15B881;
    background: rgba(21, 184, 129, 0.12);
    border-color: #50BBAE;
  }
  &.doing {
    color: #FF7900;
    background: rgba(255, 146, 51, 0.12);;
    border-color: #FF7900;
  }
  &.failed {
    color: #EB4747;
    background: rgba(235, 71, 71, 0.12);;
    border-color: #EB4747;
  }
}
</style>