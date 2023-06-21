<template>
  <div class="data-set">
    <!-- 头部 -->
    <div class="header">
      <div class="title">
        <div class="Grey-Background-box"></div>
        <span class="title-name">数据集</span>
        <span class="title-num">共计23项</span>
      </div>
      <div class="header-btn">
        <el-button>取消</el-button>
        <el-button type="primary" color="#FF7900">确定</el-button>
      </div>
    </div>
    <!-- 筛选 -->
    <div class="search">
      <div class="search-input">
        <el-input
          placeholder="搜索数据集"
          prefix-icon="el-icon-search"
          style="height:40px;width:320px"
          clearable
          v-model="searchText">
        </el-input>
        <div class="vertical"></div>
      </div>
      <!-- 筛选按钮 -->
      <!-- <filterTagsVue
        :showFilterContent="showFilterContent" 
        :oneClearTag="oneClearTag" 
        :icons="search.icons"
        @setAllTags="setAllTags"
        @reFilter="reFilter"
        @setShowFilterContent="setShowFilterContent" />
      <tagsVue :icons="search.icons" @clearTag="clearTag"/> -->
    </div>

    <!-- 列表 -->
    <div class="table_list">
      dateTable
      <!-- <dataSetTable :reList="reList" :iconsall="iconsall" :search="search" /> -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const searchText = ref('') // 搜索关键字
</script>

<style scoped lang="scss">
.data-set {
  height: 380px;
  width: calc(100% - 368px);
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  font-family: 'PingFang SC';
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: #ffffff;
  border-radius: 12px;
  padding: 16px;
  .header {
    display: flex;
    justify-content: space-between;
      align-items: center;
    .title {
      display: flex;
      align-items: center;
      .Grey-Background-box{
        width: 40px;
        height: 40px;
        background: #F3F4F7;
        border-radius: 8px;
      }
      &-name {
        margin: 0 8px 0 12px;
        font-family: 'Poppins';
        font-weight: 600;
        font-size: 24px;
        line-height: 40px;
      }
      &-num {
        font-size: 14px;
        line-height: 22px;
        color: #8D91A5;
        margin-top: 6px;
      }
    }
  }

  // 搜索
  .search{
    width: 100%;
    padding: 12px;
    margin-top: 12px;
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
}
</style>