<template>
  <div id="dataSetList">
    <!-- 头部 -->
    <div class="header">
      <div class="title">
        <div class="Grey-Background-box">
          <img src="/icon/default/场景库首页.svg" style="width: 40px;height: 40px;" alt="">
        </div>
        <span>{{ $t(`sceneLib['场景库']`) }}</span>
      </div>
    </div>
    <!-- 筛选 -->
    <div class="search">
      <div class="search-input">
        <el-autocomplete
          v-model="state"
          :fetch-suggestions="querySearch"
          :trigger-on-focus="false"
          clearable
          style="width:320px"
          class="inline-input w-50"
          :placeholder="$t(`sceneLib['搜索数据集名称']`)"
          @select="handleSelect"
          @clear="clearInput"
        />
        <el-date-picker
          v-model="startEndDate"
          type="datetimerange"
          style="width:373px; height: 37px; margin-left: 10px;"
          range-separator="-"
          :start-placeholder="$t(`common['开始时间']`)"
          :end-placeholder="$t(`common['结束时间']`)"
          @change="startEndDateChange"
        />
        <div class="vertical"></div>
      </div>
      <!-- 筛选按钮 -->
      <filterTagsVue 
        :showFilterContent="showFilterContent" 
        :icons="searchIcons"
        @seticons="setIcons"
        @setAllTags="setAllTags"
        @reFilter="reFilter"
        @setShowFilterContent="setShowFilterContent" />
      <tagsVue :icons="searchIcons" @clear-tag="clearTag"/>
      <!-- <importTagging  ref="dialogRef" :taggingshow="dialogVisible"></importTagging> -->
      <!-- <importTool  ref="dialogRef" :taggingshow="dialogVisible"></importTool> -->
    </div>

    <!-- 列表 -->
    <div class="table_list">
      <dataSetTable :reList="reList" :iconsall="iconsall" :search="search" />
    </div>

  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { ref , onMounted , getCurrentInstance } from 'vue';
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import dataSetTable from '@/components/scenelib/table.vue'
import importTagging from '@/components/importTaggingTool/dialog.vue'


import jsCookie from 'js-cookie'
const route = useRoute();
const dialogVisible = ref(false)

onMounted(() => {
  // 默认搜索跳转过来的场景
  if (!route.query?.dataSetName) {
    return
  }

  let params = {
    offset:0,
    limit:200,
    fuzzyMatch:[
      'name',route.query?.dataSetName
    ],
    project: jsCookie.get('projectId'),
    "filter[created][min]": "2000-01-01 00:00:00",
  };

  proxy.$api['findAll']('datasets',params).then(res=>{
    
    state.value= route.query?.dataSetName
    search.value.input = res.data[0].id
  })
});
const { proxy } = getCurrentInstance()

const search = ref({
  input:null,
  icons:[],
  startEndDate: null
})

const state = ref('')
const startEndDate = ref([])
const searchIcons = ref([])
const iconsall = ref([])
const showFilterContent = ref(false)
const reList = ref(0)

const restaurants = ref([])

const startEndDateChange = (value) => {
  startEndDate.value = value
  if (startEndDate.value) {
    search.value.startEndDate = [Number(value[0].getTime() + '000000'), Number(value[1].getTime() + '000000')]
  } else {
    search.value.startEndDate = null
  }
}

const querySearch = (queryString, cb) => {
  let params = {
    offset:0,
    limit:200,
    fuzzyMatch:[
      'name',queryString
    ],
    project: jsCookie.get('projectId'),
    "filter[created][min]": "2000-01-01 00:00:00",
  };

  proxy.$api['findAll']('datasets',params).then(res=>{
    console.log(params,'11');
    let data = []
    for(let i=0;i<res.data.length;i++){
      data.push({
        value:res.data[i].name,
        label:res.data[i].name,
        id:res.data[i].id
      })
    }
    restaurants.value = data
    const results = restaurants.value
    if (route.query.dataSetName) {
      const foundElement = results.find(item => item.name === route.query.dataSetName);
      console.log(foundElement,'foundElement');
    }
    cb(results)
  })
}

const handleSelect = (item) => {
  search.value.input = item.id
}

const clearInput = ()=>{
  search.value.input = null
}

function setIcons(tag) {
  const icons = searchIcons.value
  const _index = icons.findIndex(i => i.name === tag.name)
  if (_index > -1) {
    icons.splice(_index, 1)
  } else {
    icons.push(tag)
  }
  searchIcons.value = icons
  search.value.icons = icons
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
  search.value.icons = icons
}

function reFilter() {
  searchIcons.value = []
  search.value.icons = []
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
    align-items: center;

    .el-input__inner{
      height: 35px;
    }

    .search-input{
      // width: 332px;
      padding-right: 12px;
      position: relative;
      display: flex;
      align-items: center;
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

    .el-table::before {
      background-color: transparent;
    }
  }
}
</style>