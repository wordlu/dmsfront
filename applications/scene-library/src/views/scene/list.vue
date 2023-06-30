<template>
  <div id="dataSetList">
    <!-- 头部 -->
    <div class="header">
      <div class="title">
        <div class="Grey-Background-box"></div>
        <span>场景库</span>
      </div>
    </div>
    <!-- 筛选 -->
    <div class="search">
      <!-- 筛选按钮 -->
      <filterTagsVue 
        :showFilterContent="showFilterContent" 
        :icons="searchIcons"
        @seticons="setIcons"
        @setAllTags="setAllTags"
        @reFilter="reFilter"
        @setShowFilterContent="setShowFilterContent" />
      <tagsVue :icons="searchIcons" @clear-tag="clearTag"/>
    </div>

    <!-- 列表 -->
    <div class="table_list">
      <dataSetTable :reList="reList" :iconsall="iconsall" :search="searchIcons" />
    </div>


  </div>
</template>

<script setup>
import { ref } from 'vue';
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import dataSetTable from '@/components/scenelib/table.vue'

const searchIcons = ref([])
const iconsall = ref([])
const showFilterContent = ref(false)
const reList = ref(0)

function setIcons(tag) {
  const icons = searchIcons.value
  const _index = icons.findIndex(i => i.name === tag.name)
  if (_index > -1) {
    icons.splice(_index, 1)
  } else {
    icons.push(tag)
  }
  searchIcons.value = icons
}
function setAllTags(tags) {
  iconsall.value = tags
}

function setShowFilterContent(bool) {
  showFilterContent.value = bool
}


function clearTag(name) {
  const icons = searchIcons.value
  const _index = icons.findIndex(i => i.name === name)
  icons.splice(_index, 1)
  searchIcons.value = icons
}

function reFilter() {
  searchIcons.value = []
  // this.reList++
}
</script>

<style lang="scss">
#dataSetList{
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  // 头部
  .header{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .btn-add{
      .el-button--primary{
        background: #FF7900;
        border-color: #FF7900;
        border-radius: 8px;
      }
    }
    .title{
      display: flex;
      align-items: center;
      .Grey-Background-box{
        width: 40px;
        height: 40px;
        background: #F3F4F7;
        border-radius: 8px;
      }
      span{
        /* Header/text-3xl/I-EL-Medium */
        font-family: 'Poppins';
        font-style: normal;
        font-weight: 600;
        font-size: 28px;
        line-height: 40px;
        /* identical to box height, or 143% */
        /* 01 Netural/N700 */
        color: #2D2F39;
        margin-left: 12px;
      }
    }
  }
  // 搜索
  .search{
    width: 100%;
    padding: 12px;
    margin-top: 40px;
    background: #F9F9FB;
    border-radius: 12px;
    display: flex;
    .search-input{
      width: 332px;
      padding-right: 12px;
      position: relative;
      .vertical{
        width: 2px;
        height: 28px;
        background: #E1E3EB;
        border-radius: 99px;
        position: absolute;
        top: 50%;
        margin-top: -14px;
        right: -1px;
      }
    }
  }
  .tags{
    margin-left: 8px;
  }
  .table_list{
    height: calc(100% - 144px);
  }
}
</style>