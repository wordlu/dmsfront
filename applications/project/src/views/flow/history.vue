<template>
  <div id="flowHistory">
    <div class="left">
      <div class="left-top">
        <historyFlow />
      </div>
      <div class="left-bot">
        <algoDetail :data="selectedLog" />
        <historyLog :data="logData" />
      </div>
    </div>
    <div class="right">
      <historyList :data="historyData" @item-click="getLog" />
    </div>
  </div>
</template>

<script>
import historyList from '@/components/flow/historyList.vue';
import algoDetail from '@/components/flow/algoDetail.vue'
import historyLog from '@/components/flow/historyLog.vue'
import historyFlow from '@/components/flow/historyFlow.vue';

import { fetchFlowHistory, fetchFlowLog , fetchFlowstatus } from '@/api/flow'

export default {
  components: { historyList, algoDetail, historyLog , historyFlow },
  data() {
    return {
      historyData: [],
      selectedLog: {
        name: '算法标题-算法1',
        status: 'success',
        params: [{key: 'key1', placeholder: 'placeholder1'}, {key: 'key2', placeholder: 'placeholder2'}]
      },
      logData: '',
      timer:null,
      runids:[]
    }
  },
  created() {
    this.getHistory()
    // this.getLog()
    fetchFlowstatus().then(res=>{
      console.log(res,'res 123456')
    })
  },
  methods: {
    getHistory(){
      fetchFlowHistory().then(res=>{
        this.historyData = (res.data || []).map(i => i.attributes)
        this.runids = []
        let runingList = this.historyData.filter((item)=>{
          return item.status == 'running'
        })
        runingList.forEach((item,index)=>{
          this.runids.push(item.runid)
        })

        this.polling()
      })
    },
    getLog(item) {
      fetchFlowLog({ dagname: item.dagname, runid: item.runid, taskname: 'end' }).then(res=>{
        this.logData = res.data
      })
      // const xhr = new XMLHttpRequest();
      // xhr.open("GET", '?dagname=hello_dag&runid=lyctest-003&taskname=end');
      // xhr.responseType = 'json'
      // xhr.send()
      // xhr.onload = (res) => {
      //   console.log(xhr.response)
      //   // this.historyData = (xhr.response.data || []).map(i => i.attributes)
      //   // console.log(this.historyData)
      // }
    },
    polling(){
      if(this.runids.length>0){
        this.timer = setTimeout(()=>{
          fetchFlowHistory({runids:this.runids.toString()}).then(res=>{
            let data = (res.data || []).map(i => i.attributes)

            for(let i=0;i<this.historyData.length;i++){
              for(let j=0;j<data.length;j++){
                if(this.historyData[i].runid == data[j].runid){
                  this.historyData[i].status = data[j].status
                }
              }
            }
            
            this.polling()
          })
        },3000)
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
  &.success {
    color: #15B881;
    background: rgba(21, 184, 129, 0.12);
    border-color: #50BBAE;
  }
  &.running {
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