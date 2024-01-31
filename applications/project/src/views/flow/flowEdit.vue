<script setup>
import flowEdit from '@/components/flowEdit/flowEdit.vue'
import flowToolbar from '@/components/flowEdit/toolbar.vue'
import { useVueFlow } from '@vue-flow/core'
import { nextTick, watch , getCurrentInstance } from 'vue'
import { createNode } from '@/components/flowEdit/model/createNode'
const { proxy } = getCurrentInstance()

let id = 0
function getId(nodeInfo) {
  return `${nodeInfo.id}`
}

const { findNode, onConnect, addEdges, addNodes, project, vueFlowRef } = useVueFlow()

function onDragOver(event) {
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
}

onConnect((params) => addEdges(params))

async function onDrop(event) {
  const { nodeType , nodeText , data } = JSON.parse(event.dataTransfer?.getData('application/vueflow'))
  const { left, top } = vueFlowRef.value.getBoundingClientRect()
  const position = project({
    x: event.clientX - left,
    y: event.clientY - top,
  })
  const nodeInfo = await createNode(nodeType,nodeText,id,position,data,proxy.$api)
  console.log(nodeInfo,'nodeInfo')
  const newNode = {
    id: getId(nodeInfo),
    type:nodeType,
    position,
    data:nodeInfo,
    script:nodeInfo.script,
    point:nodeInfo.point,
    title:data.title,
    name:nodeInfo.name ? nodeInfo.name : nodeInfo.taskname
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