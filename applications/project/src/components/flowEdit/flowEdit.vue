<script setup>
// vue-flow
import { VueFlow, useVueFlow , MarkerType , Position } from '@vue-flow/core';
import { Background } from '@vue-flow/background';
import { Controls } from '@vue-flow/controls';
import { MiniMap } from '@vue-flow/minimap';
import './lib/flow.css';
import { func_flow_adapter , func_flow_save } from '@/api/flow';
import { saveFlowData } from './model/saveFlowData';
import { ElMessage } from 'element-plus';

// customNodes
import taskNode from './customNodes/script.vue';
import inputNode from './customNodes/input.vue';
import outputNode from './customNodes/output.vue';
import CustomConnectionLine from './customNodes/CustomConnectionLine.vue';
import nodeToolBar from './nodeToolBar/tool.vue';

import { ref } from 'vue';
import jsCookie from 'js-cookie';

const emit = defineEmits(["setClickNode"]);

const { addEdges , onConnect } = useVueFlow();

const LineType = {
  marker_type_arrow:MarkerType.Arrow,
  position_right:Position.Right,
  position_left:Position.Left
}

const elements = ref([]);

const loading = ref(false);

const clickNode = ref(null);

function nodeClick({connectedEdges,event,node}) {
  isShow.value = true
  clickNode.value = node
  emit("setClickNode",{},node)
};

// 开始连接
function onConnectStart({ nodeId, handleType }) {
  return console.log('on connect start', { nodeId, handleType })
}

// 结束连接
function onConnectEnd(event) {
  setTimeout(()=>{
    elements.value.forEach((item)=>{
      if(item.type == 'smoothstep'){
        item.type = ''
      }
    })
  },100)

  return console.log('on connect end', event)
}

// 线连接监听
function onConnects(params) {
  addEdges(params, elements.value)
}

function contextClick({connectedEdges,event,node}){
  const { x , y } = node.position;
}

// 获取初始 flow 数据并渲染
getFlowAdapter()

function getFlowAdapter(){
  func_flow_adapter({
    flow:jsCookie.get('flowId'),
    customization:1
  }).then(res=>{
    let data = res.data.node_adapter
    for(let i=0;i<data.length;i++){
      if(data[i].type == 'task'){
        if(!data[i].data){
          data[i].data = {};
        }
        data[i].data.pattern = '/'+data[i].pattern;
        data[i].data.title = data[i].title;
        data[i].data.point = data[i].point;
        data[i].data.name = data[i].name;
      }
      if(data[i].type == 'input'){
        if(!data[i].data){
          data[i].data = {};
        }
        data[i].type = 'inputCustom';
        data[i].data.name = data[i].name;
      }
      if(data[i].type == 'output'){
        data[i].type = 'outputCustom';
        data[i].data.name = data[i].name;
      }
      if(data[i].hasOwnProperty('sourcePosition')){
        data[i].sourcePosition = LineType[data[i].sourcePosition];
      }
      if(data[i].hasOwnProperty('targetPosition')){
        data[i].targetPosition = LineType[data[i].targetPosition];
      }
      if(!data[i].hasOwnProperty('type')){
        data[i].type = '';
        if(data[i].source){
          let source = data[i].source
          data[i].source = `${source.split('.')[0]}`
          data[i].sourceHandle = `${source.split('.')[1]}.source`
        }
        if(data[i].target){
          let target = data[i].target
          data[i].target = `${target.split('.')[0]}`
          data[i].targetHandle = `${target.split('.')[1]}.target`
        }
        data[i].id = `${data[i].source}-${data[i].target}`;
      }else{
        data[i].data.toolbarPosition = Position.Right
      }
      if(data[i].hasOwnProperty('markerEnd')){
        data[i].markerEnd = LineType[data[i].markerEnd];
      }
      if(data[i].data && data[i].data.hasOwnProperty('left')){
        data[i].data.position_left = data[i].data.left;
      }
      if(data[i].data && data[i].data.hasOwnProperty('right')){
        data[i].data.position_right = data[i].data.right;
      }
    }
    elements.value = data
    onConnect((params) => addEdges(params))
  })
}

document.oncontextmenu = function(e){
	return false;
}

function saveData(){
  loading.value = true
  const data = {
    flow:jsCookie.get('flowId'),
    nodes: saveFlowData(elements.value)
  }
  func_flow_save(data).then(res=>{
    loading.value = false
    ElMessage({
      message: '流程修改成功',
      type: 'success',
    })
  })
}

function deleteNode(id){
  for(let i=0;i<elements.value.length;i++){
    if(elements.value[i].id == id){
      elements.value.splice(i,1)
    }
  }
  isShow.value = false
}

const isShow = ref(false)
function panetClick(e){
  isShow.value = false
}

</script>
<template>
  <div id="flowEdit-component" v-loading="loading">
    <div class="flowEdit-component-btns">
      <el-button type="success" @click="saveData">{{$t(`common['保存']`)}}</el-button>
    </div>
    <VueFlow
      v-model="elements"
      class="basicflow"
      :default-edge-options="{ type: 'smoothstep' }"
      :default-viewport="{ zoom: 1 }"
      :min-zoom="0.2"
      :max-zoom="4"
      @pane-click="panetClick"
      @node-click="nodeClick"
      @node-context-menu="contextClick"
      @connect="onConnects"
      @connect-start="onConnectStart"
      @connect-end="onConnectEnd"
      fit-view-on-init
    >
      <Background pattern-color="#aaa" gap="8" />

      <!-- 任务节点 -->
      <template #node-task="{ data }">
        <div class="node-text">
          {{ data.title }}
        </div>
        <div :class="`flowScript-task script-def`">
          <el-tooltip :content="data.title" effect="customized">
            <svg-icon :icon-class="data.title" :class="`flowScript script-def`" style="width:44px;height:44px;"/>
          </el-tooltip>
        </div>

        <taskNode :data="data"/>
      </template>

      <!-- 输入节点 -->
      <template #node-inputCustom="{ data , sourcePosition  }">
        <div class="node-text">
          {{ data.name ? data.name:data.title }}
        </div>
        <inputNode :sourcePosition="sourcePosition" :data="data" />
      </template>

      <!-- 输出节点 -->
      <template #node-outputCustom="{ data , sourcePosition }">
        <div class="node-text">
          {{ data.name ? data.name:data.title }}
        </div>
        <outputNode :sourcePosition="sourcePosition" :data="data"/>
      </template>

      <!-- 自定义连接线 -->
      <template #connection-line="{ sourceX, sourceY, targetX, targetY }">
        <CustomConnectionLine :source-x="sourceX" :source-y="sourceY" :target-x="targetX" :target-y="targetY" />
      </template>

      <nodeToolBar :clickNode="clickNode" :elements="elements" @deleteNode="deleteNode" v-show="isShow" />

      <MiniMap />

      <Controls />
    </VueFlow>
  </div>
</template>

<style lang="scss">
  #flowEdit-component{
    width: 100%;
    height: 100%;
    overflow: hidden;
    text-transform: uppercase;
    position: relative;
    border-top: 1px solid #edf1f5;
    .vue-flow__minimap {
      transform: scale(75%);
      transform-origin: bottom right;
    }

    .flowEdit-component-btns{
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 999;
    }
    
    .node-text{
      width: 120px;
      position: absolute;
      bottom: -55px;
      left: 50%;
      z-index: 999;
      text-align: center;
      margin-left: -60px;
      font-family: 'Noto Sans SC';
      font-style: normal;
      font-weight: 500;
      font-size: 12px;
      line-height: 28px;
      color: #FF7900;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .el-popper.is-customized {
    /* Set padding to ensure the height is 32px */
    padding: 6px 12px;
    background: linear-gradient(90deg, rgba(243, 134, 9, 0.8), rgba(243, 134, 9,.8));
    color: aliceblue;
  }

  .el-popper.is-customized .el-popper__arrow::before {
    background: linear-gradient(45deg, rgba(243, 134, 9, 0.8), rgba(243, 134, 9, 0.8));
    right: 0;
    color: aliceblue;
  }
</style>