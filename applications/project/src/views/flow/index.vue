<template>
  <div id="flow">
    <flowView  @setClickNode="getClickNode"/>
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
    params,flowView
    , dataSet
  },
  data() {
    this.flowId = ''
    this.runResult = {}
    return {
      execParams: {},
      isRuning: false, // 是否在运行中
      showDataSet: false, // 是否显示选择数据集组件
    }
  },
  created() {
    this.getParams()
  },
  methods: {
    async getClickNode(info,node){
      console.log('点击数据',info,node)
      if (node.type === 'inputCustom') {
        this.showDataSet = true
      }
    },
    // 获取参数模板
    getParams() {
      this.flowId = this.$route.params.id
      // this.flowId = 'LD2224a288'
      fetchFlowExecute({ flow: this.flowId, get_parameters: 1 }).then(res=> {
        this.execParams = res.data
      })
    },
    // 选择数据集弹窗点击取消/确定
    setDataSet(isSave, dataSet) {
      if (!isSave) { // 取消
        this.showDataSet = false
      } else {
        console.log(dataSet)
        this.showDataSet = false
      }
    },
    // 点击运行,更新算法参数
    updateParams(params) {
      const postData = {
        flow: this.flowId,
        owner: jsCookie.get('account'),
        parameters: params,
        input_node_datasets: [{'node': 'xxxx', 'dataset': 'awe'}]
      }
      updateFlowExecute(postData).then(res => {
        this.runResult = res.data.attributes || {}
        if (this.runResult.runid) {
          this.isRuning = true
        }
      })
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