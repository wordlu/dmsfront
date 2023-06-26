<template>
  <!-- <el-radio-group> -->
  <el-table :data="dataList" :show-header="false" stripe @row-click="rowClick">
    <el-table-column prop="name" />
    <el-table-column prop="tags">
      <template #default="scope">
        <tags :icons="filterTags(scope.row.tags)" :clickDisable="true" />
      </template>
    </el-table-column>
    <el-table-column prop="select" width="100">
      <template #default="scope">
        <svg-icon v-if="selectedId === scope.row.id" icon-class="radioSelected" style="width:16px;height:16px"/>
        <svg-icon v-else icon-class="radioDefault" style="width:16px;height:16px"/>
      </template>
    </el-table-column>
  </el-table>
  <!-- </el-radio-group> -->
</template>

<script setup>
import tags from './tags.vue';

const props = defineProps({
  dataList: {
    type: Array,
    default: []
  },
  allTags: {
    type: Array,
    default: []
  },
  selectedId: {
    type: String,
    default: ''
  } 
})

const emits = defineEmits(['select'])

function rowClick(row, col, event) {
  emits('select', row.id)
}

function filterTags(tags) {
  let tagsArr = []
  let iconsall = props.allTags;
  for(let i=0;i<tags.length;i++){
    for(let j=0;j<iconsall.length;j++){
      if(iconsall[j].id == tags[i]){
        tagsArr.push(iconsall[j])
      }
    }
  }
  return tagsArr;
}
</script>