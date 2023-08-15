<script setup>
import { ref } from 'vue'

const props = defineProps({
  type:{
    type:String
  },
  text:{
    type:String
  },
  data:{
    type:Object
  }
})

const enums = ref({
  input:'inputCustom',
  output:'outputCustom',
  task:'task'
})

const nodeType = ref(props.type);
const nodeText = ref(props.text);
const data = ref(props.data);

function onDragStart(event, nodeType) {
  if (event.dataTransfer) {
    event.dataTransfer.setData('application/vueflow', JSON.stringify({nodeType:nodeType,nodeText:nodeText.value,data:data.value}))
    event.dataTransfer.effectAllowed = 'move'
  }
}
</script>
<template>
  <div :class="`node-box node-box-${nodeType}`">
    <div class="node-box-container" :draggable="true" @dragstart="onDragStart($event,enums[nodeType])">
      <div class="node-box-icon">
        <svg-icon icon-class="flowInput" class="flowInput" style="width:24px;height:24px" v-if="nodeType == 'input' || nodeType == 'output'"/>
        <svg-icon :icon-class="data.title" :class="data.title" style="width:24px;height:24px" v-else/>
      </div>
      <div class="node-box-label">
        {{nodeText}}
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.node-box{
  padding: 8px;
  margin-bottom: 15px;
  width: 100px;
  display: flex;
  justify-content: center;
  .node-box-container{
    width: 52px;
    height: 52px;
    border: 1px solid #e8eaec;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: move;       /*将光标变成一个拖拽图标*/
    -webkit-user-drag: element;    /*在webkit内核的浏览器中禁止图片被拖拽出去*/
    position: relative;
    .node-box-icon{
      width: 36px;
      height: 36px;
      background: #FF7900;
      border-radius: 4px;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
    }
  }
}

.node-box-task{
  .node-box-container{
    border-radius: 100%;
    .node-box-icon{
      border-radius: 50%;
    }
  }
}

.node-box-label{
  width: 100px;
  font-size: 11px!important;
  text-align: center;
  position: absolute;
  top: 50px;
  left: calc(50% - 50px);
}
</style>