<template>
  <div id="flow">
    <flowView  @setClickNode="getClickNode"/>
    <params :execParams="execParams" :isRuning="isRuning" @run="updateParams" @stop="stopRuning" />
    <!-- <dataSet /> -->
  </div>
</template>

<script>
import params from '@/components/flow/params.vue'
import { fetchFlowExecute, updateFlowExecute, stopFlowExecute } from '@/api/flow'
import flowView from '@/components/flow/flowView.vue';
// import dataSet from '@/components/flow/dataSet/index.vue'

export default {
  components: {
    params,flowView
    // , dataSet
  },
  data() {
    this.flowId = ''
    this.runResult = {}
    return {
      execParams: {},
      isRuning: false, // 是否在运行中
    }
  },
  created() {
    this.getParams()
  },
  methods: {
    async getClickNode(info,node){
      console.log('点击数据',info,node)
    },
    // 获取参数模板
    getParams() {
      this.flowId = this.$route.params.id
      // this.flowId = 'LD2224a288'
      fetchFlowExecute({ flow: this.flowId, get_parameters: 1 }).then(res=> {
        this.execParams = res.data
      })
    },
    // 点击运行,更新算法参数
    updateParams(params) {
      const postData = {
        flow: this.flowId,
        owner: "haodong.li",
        parameters: params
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