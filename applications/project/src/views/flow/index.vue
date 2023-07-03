<template>
  <div id="flow">
    <flowView  @setClickNode="getClickNode" :clickNodeId="clickNodeId" :clickDataSetName="clickDataSetName"/>
    <params :execParams="execParams" :isRuning="isRuning" @run="updateParams" @stop="stopRuning" />
    <dataSet v-if="showDataSet" @handler="setDataSet" />
  </div>
</template>

<script>
import params from '@/components/flow/params.vue'
import { fetchFlowExecute, updateFlowExecute, stopFlowExecute } from '@/api/flow'
import flowView from '@/components/flow/flowView.vue';
import jsCookie from 'js-cookie';
import dataSet from '@/components/flow/dataSet/index.vue'

export default {
  components: {
    params,flowView,dataSet
  },
  data() {
    this.flowId = ''
    this.runResult = {}
    return {
      execParams: {},
      isRuning: false, // 是否在运行中
      showDataSet: false, // 是否显示选择数据集组件
      clickNodeId: null,
      clickDataSetName: null,
      clickDataSetId: null
    }
  },
  created() {
    this.getParams()
  },
  methods: {
    async getClickNode(info,node){
      if (node.type === 'inputCustom') {
        console.log(node.id,'node-id')
        this.clickNodeId = node.id
        this.showDataSet = true
      }
    },
    // 获取参数模板
    getParams() {
      this.flowId = jsCookie.get('flowId')
      fetchFlowExecute({ flow: this.flowId, get_parameters: 1 }).then(res=> {
        this.execParams = res.data
      })
    },
    // 选择数据集弹窗点击取消/确定
    setDataSet(isSave, dataSet) {
      if (!isSave) { // 取消
        this.showDataSet = false;
      } else {
        this.clickDataSetName = dataSet.name;
        this.clickDataSetId = dataSet.id;
        this.showDataSet = false;
      }
    },
    // 点击运行,更新算法参数
    updateParams(params) {
      if(this.clickDataSetId){
        const postData = {
          flow: this.flowId,
          owner: jsCookie.get('account'),
          parameters: params,
          input_node_datasets: [{'node': this.clickNodeId, 'dataset': this.clickDataSetId}],
        }
        updateFlowExecute(postData).then(res => {
          this.runResult = res.data.attributes || {}
          if (this.runResult.runid) {
            this.isRuning = true
          }
        })
      }else{
        this.showDataSet = true
        this.$message({
          message: '未指定数据集',
          type: 'warning'
        });
      }
    },
    // 点击停止运行
    stopRuning() {
      const { runid, dagname } = this.runResult
      stopFlowExecute({ runid, dagname, state: "failed"}).then(res => {
        this.isRuning = false
      })
    }
  }
}
</script>

<style scoped lang="scss">
#flow {
  position: relative;
  background-color: #f3f4f7;
  height: 100%;
}
</style>