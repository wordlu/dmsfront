<script setup>
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import { ref } from 'vue'
import { initialElements } from './lib/flow'
import './lib/flow.css'

// customNodes
import scriptNode from './customNodes/script.vue'

const { onConnect, addEdges } = useVueFlow()

const elements = ref(initialElements)

function nodeClick({connectedEdges,event,node}) {
  return console.log('on connect start', {connectedEdges,event,node})
}

onConnect((params) => addEdges(params))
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
    <!-- fit-view-on-init -->
      <Background pattern-color="#aaa" gap="8" />
    
      <template #node-script="{ data }">
        <scriptNode :data="data"/>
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