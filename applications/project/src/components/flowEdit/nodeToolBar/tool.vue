<script setup>
import { ref , watch } from 'vue'
const props = defineProps({
  clickNode:Object,
  elements:Object
})
const emit = defineEmits(['deleteNode'])

const data = ref({
  name:''
})

watch(()=>props.clickNode,(newValue)=>{
  data.value = newValue
  console.log(newValue,'type')
},{ deep: true })

const setDataName=()=>{
  data.value.data.name = data.value.name
}

const deleteNode = ()=>{
  emit('deleteNode',data.value.id)
}
</script>

<template>
  <div id="nodeTool">
    <label>{{ $t(`common['名称']`) }}:</label>
    <div>
      <el-input v-model="data.name" :disabled="data.type !== 'inputCustom'" @change="setDataName" :placeholder="$t(`flow['请输入节点名称']`)" />
    </div>
    <label>{{ $t(`common['操作']`) }}:</label>
    <div>
      <el-button type="danger" @click="deleteNode">{{ $t(`flow['删除节点']`) }}</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#nodeTool{
  width: 150px;
  height: 150px;
  background: #d3d3d3;
  border-radius: 12px;
  margin: 12px;
  padding: 12px;
  z-index: 4;
  position: absolute;
  // display: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  label{
    font-size: 12px;
    margin: 8px;
  }
}
</style>
