<template>
  <div id="flow">
    <flowView ref="flowViewRef" :execution="execution" :isStop="isStop" :isRuning="isRuning" :pollingNum="pollingNum" @setClickNode="getClickNode" :clickNodeId="clickNodeId" :clickDataSetName="clickDataSetName"/>
    <params :execParams="execParams" :isRuning="isRuning" @run="updateParams" @stop="stopRuning" :switchClick="switchClick"/>
    <dataSet v-if="showDataSet" @handler="setDataSet" />
  </div>
</template>
<script setup>
import flowView from '@/components/flow/flowView.vue';
import params from '@/components/flow/params.vue';
import dataSet from '@/components/flow/dataSet/index.vue';
</script>

<script>
import { onBeforeUnmount , setup } from 'vue';
import { fetchFlowExecute , updateFlowExecute , stopFlowExecute , fetchFlowHistory , fetchFlowstatus } from '@/api/flow';
import jsCookie from 'js-cookie';
import { ElMessageBox } from 'element-plus';
import i18n from '../../lang/index'

let timer = null
let isUnmount = false

export default {
  data() {
    this.flowId = ''
    this.runResult = {}
    return {
      execParams: {},
      isRuning: false, // 是否在运行中
      isStop:true,
      showDataSet: false, // 是否显示选择数据集组件
      clickNodeId: null,
      clickDataSetName: null,
      clickDataSetId: null,
      activeRunId:null,
      pollingNum:0,
      dagName:null,
      execution:'',
      isUnmount:false,
      switchClick: true,
      nodeDatasetArray: []
    }
  },
  created() {
    this.getParams()
    isUnmount = false
  },
  methods: {
    async getClickNode(info,node){
      if (node.type === 'inputCustom') {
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
      if (isSave) {
        this.clickDataSetName = dataSet.name;
        this.clickDataSetId = dataSet.id;
        //当前节点已经选过ds
        if (this.nodeDatasetArray.filter(it => it.clickNodeId === this.clickNodeId)[0]) {
          this.nodeDatasetArray = this.nodeDatasetArray.filter(it => it.clickNodeId !== this.clickNodeId)
        }
        this.nodeDatasetArray.push({
          clickNodeId: this.clickNodeId,
          clickDataSetName: this.clickDataSetName,
          clickDataSetId: this.clickDataSetId
        })
      }
      this.showDataSet = false;
    },
    // 点击运行,更新算法参数
    updateParams(params) {
      this.switchClick = false
      const input_node_datasets_array = this.nodeDatasetArray.map(it => {
        return {'node': it.clickNodeId, 'dataset': it.clickDataSetId}
      })
      // 所有input节点都要选择数据集才能运行
      const inputNodes = this.$refs.flowViewRef.inputNodes
      if (inputNodes && input_node_datasets_array.length < inputNodes.length) {
        ElMessageBox.alert(i18n.global.t(`flow['未指定数据集']`),i18n.global.t(`common['操作提示']`), { confirmButtonText: 'OK' })
        this.switchClick = true
        return;
      }
      if(this.clickDataSetId){
        const postData = {
          flow: this.flowId,
          owner: jsCookie.get('account'),
          parameters: params,
          // input_node_datasets: [{'node': this.clickNodeId, 'dataset': this.clickDataSetId}]
          input_node_datasets: input_node_datasets_array
        }
        updateFlowExecute(postData).then(res => {
          this.runResult = res.data.attributes || {}
          if (this.runResult.runid) {
            this.isRuning = true
            this.isStop = false
            this.switchClick = true
            this.activeRunId = res.data.attributes.runid
            this.dagName = res.data.attributes.dagname
            this.execution = res.data.id
            this.updateStatus()
          }
        }).catch(err => {
          ElMessageBox.alert(i18n.global.t(`flow['启动失败']`)+'！', i18n.global.t(`common['操作提示']`), { confirmButtonText: 'OK' })
        })
      }else{
        ElMessageBox.alert(i18n.global.t(`flow['未指定数据集']`),i18n.global.t(`common['操作提示']`), { confirmButtonText: 'OK' })
        this.switchClick = true
      }
    },
    // 点击停止运行
    stopRuning() {
      const { runid, dagname } = this.runResult
      stopFlowExecute({ runid, dagname, state: "failed"}).then(res => {
        this.isRuning = false
      })
    },
    polling(){
      if(this.activeRunId && !isUnmount){
        this.pollingNum++;
        timer = setTimeout(()=>{
          fetchFlowHistory({runids:this.activeRunId}).then(res=>{
            let data = (res.data || []).map(i => i.attributes)
            if(data[0].status == 'failed'){
              ElMessageBox.confirm(i18n.global.t(`flow['运行失败，请前往历史界面查看具体详情']`), 'Warning', { confirmButtonText: i18n.global.t(`flow['前往历史记录']`),cancelButtonText: i18n.global.t(`common['取消']`),type: 'warning' }).then(() => {
                this.$router.push(`/project/projectFlowHistory/${jsCookie.get('flowId')}`)
              }).catch(() => {})
              this.isRuning = false
              this.updateStatus()
            }else if(data[0].status == 'success'){
              ElMessageBox.confirm(i18n.global.t(`flow['运行成功，请前往历史界面查看具体详情']`), 'Success', { confirmButtonText: i18n.global.t(`flow['前往历史记录']`),cancelButtonText:i18n.global.t(`common['取消']`),type: 'success' }).then(() => {
                this.$router.push(`/project/projectFlowHistory/${jsCookie.get('flowId')}`)
              }).catch(() => {})
              this.updateStatus();
              this.pollingNum++;
              this.isRuning = false;
              setTimeout(()=>{
                this.updateStatus();
                this.activeRunId = null;
                this.dagName = null;
                this.execution = '';
              },2000)
            }else{
              this.updateStatus();
              this.pollingNum++;
            }
          }).catch((err)=>{
            ElMessageBox.alert(err, i18n.global.t(`flow['系统错误']`), { confirmButtonText: 'OK' });
          })
        },3000)
      }
    },
    updateStatus(){
      fetchFlowstatus({
        dagname:this.dagName,
        runid:this.activeRunId
      }).then(res=>{
        if(this.isRuning){
          this.polling()
        }else{
          this.pollingNum++;
        }
      })
    }
  },
  setup(){
    onBeforeUnmount(()=>{
      isUnmount = true;
      clearTimeout(timer)
      timer = null
    })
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