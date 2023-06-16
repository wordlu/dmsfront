<template>
  <div id="flow">
    
    <flowView />
    <params :execParams="execParams" @run="updateParams"></params>
  </div>
</template>

<script>
import params from '@/components/flow/params.vue'
import { fetchFlowExecute, updateFlowExecute } from '@/api/flow'
import flowView from '@/components/flow/flowView.vue';

export default {
  components: {
    params,flowView
  },
  data() {
    return {
      execParams: {},
      flowId: ''
    }
  },
  created() {
    this.getParams()
  },
  methods: {
    getParams() {
      // this.flowId = this.$route.params.id
      this.flowId = 'LD2224a288'
      fetchFlowExecute({ flow: this.flowId, get_parameters: 1 }).then(res=> {
        this.execParams = res.data
      })
    },
    updateParams(params) {
      const postData = {
        flow: this.flowId,
        owner: "haodong.li",
        parameters: params
      }
      updateFlowExecute(postData).then(res => {
        console.log(res)
        this.$router.push(`/project/projectFlowHistory/12`)
      })
      // this.$router.push(`/project/projectFlowHistory/12`)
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