<script setup>
// vue-flow
import { VueFlow, useVueFlow , MarkerType, Position } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import '../flow/lib/flow.css'
import menuBar from './menu/menu.vue'

// customNodes
import taskNode from '../flow/customNodes/script.vue'
import inputNode from '../flow/customNodes/input.vue'
import outputNode from '../flow/customNodes/output.vue'

import { ref , watch } from 'vue'

const emit = defineEmits(["setClickNode"])

const { onConnect, addEdges } = useVueFlow()

const openMenu = ref({
  open:false,
  offsetX:0,
  offsetY:0
})

let elements = ref();

const props = defineProps({
  
})

function nodeClick({connectedEdges,event,node}) {
  emit("setClickNode",{},node)
}

function contextClick({connectedEdges,event,node}){
  const { x , y } = node.position;
  openMenu.value.offsetX = x;
  openMenu.value.offsetY = y;
  setTimeout(()=>{
    openMenu.value.open = true;
  },200)
}

document.oncontextmenu = function(e){
	return false;
}

</script>
<template>
  <div id="flowEdit-component">
    <VueFlow
      v-model="elements"
      class="basicflow"
      :default-edge-options="{ type: 'smoothstep' }"
      :default-viewport="{ zoom: 1 }"
      :min-zoom="0.2"
      :max-zoom="4"
      @node-click="nodeClick"
      @node-context-menu="contextClick"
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
          {{ data.text }}
        </div>
        <inputNode :sourcePosition="sourcePosition" :data="data"/>
      </template>

      <!-- 输出节点 -->
      <template #node-outputCustom="{ data , sourcePosition }">
        <div class="node-text">
          {{ data.text }}
        </div>
        <outputNode :sourcePosition="sourcePosition" :data="data"/>
      </template>
      <MiniMap />

      <Controls />
      <menuBar :openMenu="openMenu" v-if="openMenu.open" />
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