<script setup>
import { VueFlow, useVueFlow , MarkerType, Position } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import './lib/flow.css'
import { func_flow_adapter } from '@/api/flow'

// customNodes
import taskNode from './customNodes/script.vue'
import inputNode from './customNodes/input.vue'
import outputNode from './customNodes/output.vue'

import jsCookie from 'js-cookie'

import { ref , watch} from 'vue'

const emit = defineEmits(["setClickNode"])

const { onConnect, addEdges } = useVueFlow()
let elements = ref();
let data;
const LineType = {
  marker_type_arrow:MarkerType.Arrow,
  position_right:Position.Right,
  position_left:Position.Left
}

const props = defineProps({
  clickNodeId: {
    type: String,
    required: true,
  },
  clickDataSetName: {
    type: String,
    required: true,
  }
})

watch(() => props.clickDataSetName, (newValue, oldValue) => {
  data.forEach((item,index) => {
    if(item.id == props.clickNodeId){
      data[index].data.text = newValue;
    }
  });
  elements.value = data;
  onConnect((params) => addEdges(params));
},{ deep: true })

func_flow_adapter({
  flow:jsCookie.get('flowId')
}).then(res=>{
  data = res.data.node_adapter
  for(let i=0;i<data.length;i++){
    if(data[i].type == 'task'){
      if(!data[i].data){
        data[i].data = {};
      }
      data[i].data.pattern = '/'+data[i].pattern;
      data[i].data.title = data[i].title;
    }
    if(data[i].type == 'input'){
      if(!data[i].data){
        data[i].data = {};
      }
      data[i].type = 'inputCustom';
      data[i].data.text = '数据集名称';
    }
    if(data[i].type == 'output'){
      data[i].type = 'outputCustom';
    }
    if(data[i].hasOwnProperty('sourcePosition')){
      data[i].sourcePosition = LineType[data[i].sourcePosition];
    }
    if(data[i].hasOwnProperty('targetPosition')){
      data[i].targetPosition = LineType[data[i].targetPosition];
    }
    if(!data[i].hasOwnProperty('type')){
      data[i].type = '';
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

function nodeClick({connectedEdges,event,node}) {
  emit("setClickNode",{},node)
}

</script>
<template>
  <div id="flowView">
    <VueFlow
      v-model="elements"
      class="basicflow"
      :default-edge-options="{ type: 'smoothstep' }"
      :default-viewport="{ zoom: 1 }"
      :min-zoom="0.2"
      :max-zoom="4"
      @node-click="nodeClick"
      fit-view-on-init
    >
      <Background pattern-color="#aaa" gap="8" />
    
      <template #node-task="{ data }">
        <div class="node-text">
          {{ data.title }}
        </div>
        <div class="flowScript-task script-def">
          <svg-icon :icon-class="data.title == '主车停车'?'急刹车':data.title" :class="`flowScript script-def`" style="width:44px;height:44px;"/>
        </div>
        
        <taskNode :data="data"/>
      </template>

      <template #node-inputCustom="{ data , sourcePosition  }">
        <div class="node-text">
          {{ data.text }}
        </div>

        <inputNode :sourcePosition="sourcePosition" :data="data"/>
      </template>

      <template #node-outputCustom="{ data , sourcePosition }">
        <outputNode :sourcePosition="sourcePosition" :data="data"/>
      </template>
      <MiniMap />

      <Controls />
    </VueFlow>
  </div>
</template>

<style lang="scss">
  #flowView{
    width: 100%;
    height: 100%;
    overflow: hidden;
    text-transform: uppercase;
    .vue-flow__minimap {
      transform: scale(75%);
      transform-origin: bottom right;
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
    }
  }
</style>