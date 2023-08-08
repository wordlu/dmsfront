<script setup>
import flowEdit from '@/components/flowEdit/flowEdit.vue'
import flowToolbar from '@/components/flowEdit/toolbar.vue'

import { useVueFlow } from '@vue-flow/core'
import { nextTick, watch } from 'vue'

let id = 0
function getId() {
  return `dndnode_${id++}`
}

const { findNode, onConnect, addEdges, addNodes, project, vueFlowRef } = useVueFlow()

function onDragOver(event) {
  event.preventDefault()

  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
}

onConnect((params) => addEdges(params))

function onDrop(event) {
  const { nodeType , nodeText , data } = JSON.parse(event.dataTransfer?.getData('application/vueflow'))
  const { left, top } = vueFlowRef.value.getBoundingClientRect()
  const position = project({
    x: event.clientX - left,
    y: event.clientY - top,
  })

  let props;
  
  if(nodeType == 'task'){
    props = data
  }else{
    props = {
      text: nodeText + id
    }
  }

  const newNode = {
    id: getId(),
    type:nodeType,
    position,
    data:props
  }

  addNodes([newNode])

  // align node position after drop, so it's centered to the mouse
  nextTick(() => {
    const node = findNode(newNode.id)
    const stop = watch(
      () => node.dimensions,
      (dimensions) => {
        if (dimensions.width > 0 && dimensions.height > 0) {
          node.position = { x: node.position.x - node.dimensions.width / 2, y: node.position.y - node.dimensions.height / 2 }
          stop()
        }
      },
      { deep: true, flush: 'post' },
    )
  })
}
</script>
<template>
  <div id="flowEdit" @drop="onDrop">
    <flowToolbar />
    <flowEdit @dragover="onDragOver"/>
  </div>
</template>

<style lang="scss">
#flowEdit{
  position: relative;
  background-color: #f3f4f7;
  height: 100%;
  display: flex;
}
</style>