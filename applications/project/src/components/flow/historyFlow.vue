<script setup>
import { VueFlow, useVueFlow , MarkerType, Position } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import { ref } from 'vue'
import './lib/flow.css'
import { func_flow_adapter } from '@/api/flow'

// customNodes
import taskNode from './customNodes/script.vue'
import inputNode from './customNodes/input.vue'
import outputNode from './customNodes/output.vue'

import jsCookie from 'js-cookie'

import { getCurrentInstance , watch } from 'vue'
const internalInstance = getCurrentInstance()

const props = defineProps({
  execution: {
    type: String,
    required: true,
  },
  showFlow:{
    type: Boolean,
    required: true,
  }
})

const { onConnect, addEdges } = useVueFlow()
let elements;
const LineType = {
  marker_type_arrow:MarkerType.Arrow,
  position_right:Position.Right,
  position_left:Position.Left
}

watch(()=>props.execution,(newValue)=>{
  if(newValue){
    func_flow_adapter({
      flow:jsCookie.get('flowId'),
      execution:props.execution
    }).then(res=>{
      let data = res.data.node_adapter
      for(let i=0;i<data.length;i++){
        if(data[i].type == 'input'){
          data[i].type = 'inputCustom'
        }
        if(data[i].type == 'output'){
          data[i].type = 'outputCustom'
        }

        if(data[i].hasOwnProperty('sourcePosition')){
          data[i].sourcePosition = LineType[data[i].sourcePosition]
        }
        if(data[i].hasOwnProperty('targetPosition')){
          data[i].targetPosition = LineType[data[i].targetPosition]
        }
        if(data[i].hasOwnProperty('markerEnd')){
          data[i].markerEnd = LineType[data[i].markerEnd]
        }
        if(data[i].data && data[i].data.hasOwnProperty('left')){
          data[i].data.position_left = data[i].data.left
        }
        if(data[i].data && data[i].data.hasOwnProperty('right')){
          data[i].data.position_right = data[i].data.right
        }
      }
      
      elements = ref(data)
      onConnect((params) => addEdges(params))
      internalInstance.proxy.$forceUpdate()

    })
  }
})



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
    >
    <!-- fit-view-on-init -->
      <Background pattern-color="#aaa" gap="8" />
    
      <template #node-task="{ data }">
        <taskNode :data="data"/>
      </template>

      <template #node-inputCustom="{ data , sourcePosition }">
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

  }
</style>