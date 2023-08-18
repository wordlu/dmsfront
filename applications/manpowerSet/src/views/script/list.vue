<template>
  <div id="scriptList">
    <zTreeVue />
    <div class="table_list">
      <!-- 筛选 -->
      <div class="search">
        <div class="search-input">
          <el-input
            placeholder="搜索数据集名称"
            prefix-icon="el-icon-search"
            clearable
            v-model="search.input">
          </el-input>
        </div>
        <!-- 时间 -->
        <div class="block">
          <el-date-picker
            v-model="search.time"
            type="datetimerange"
            :picker-options="pickerOptions"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            align="right">
          </el-date-picker>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索任务ID"
            prefix-icon="el-icon-search"
            
            clearable
            v-model="search.input">
          </el-input>
          <div class="vertical"></div>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索任务名称"
            prefix-icon="el-icon-search"

            clearable
            v-model="search.input">
          </el-input>
          <div class="vertical"></div>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索任务状态"
            prefix-icon="el-icon-search"
            
            clearable
            v-model="search.input">
          </el-input>
          <div class="vertical"></div>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索人员名称"
            prefix-icon="el-icon-search"
            clearable
            v-model="search.input">
          </el-input>
        </div>
      </div>
      <scriptTable ref="scriptTable" :iconsall="iconsall"  :search="search" @contactDialog="addScript"/>
    </div>
  </div>
</template>

<script>
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import scriptTable from '@/components/script/table.vue'
import { contactMessageBox } from "@/utils/messageBox"
import zTreeVue from '@/components/ztree/index.vue'

export default {
  components:{
    tagsVue , filterTagsVue , scriptTable , zTreeVue
  },
  data(){
    return{
      pickerOptions: {
          shortcuts: [{
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end]);
            }
          }]
        },
        value2: '',
      // activeIndex: 'single',
      search:{
        input:'',
        icons:[]
      },
      iconsall:[],
      showFilterContent:false,
      oneClearTag:{}
    }
  },
  methods:{
    setAllTags(tags){
      this.iconsall = tags
    },
    setShowFilterContent(bool){
      this.showFilterContent = bool
    },
    clearTag(item){
      this.oneClearTag = {}
      this.oneClearTag = item
    },
    reFilter(){
      this.search.icons = []
    },
    addScript(){

      const h = this.$createElement;
      contactMessageBox(h, (err) => console.log(err))
    },
    // merge(){
    //   this.$refs.scriptTable.mergeTask();
    // }
  }
}
</script>

<style lang="scss">
.el-message-box{
  width: 480px;
  // height: 192px;
  font-size: 14px;
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  border-radius: 12px!important;
  .el-message-box__title{
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 28px;
    color: #313235;
  }
  .el-message-box__btns{
    padding-top: 16px;
    .el-button--primary{
      background-color: #FF7900!important;
      border-color: #FF7900!important;
      color: #ffffff!important;
    }
    .el-button{
      background: #F3F4F7;
      color: #2D2F39;
    }
    .el-button:hover{
      color: #2D2F39;
      border-color: #DCDFE6;
    }
    .el-button--primary:hover{
      color: #ffffff;
    }
  }
}
#scriptList{
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  display: flex;
  
  .tags{
    margin-left: 8px;
  }
  .table_list{
    width: calc(100% - 204px);
    height: calc(100% - 144px);
    .el-table::before {
      background-color: transparent;
    }
    // 搜索
    .search{
      width: 100%;
      padding: 12px;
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
}
.el-message-box__btns{
    padding-top: 16px;
    .el-button--primary{
      background-color: #FF7900!important;
      border-color: #FF7900!important;
      color: #ffffff!important;
    }
    .el-button{
      background: #F3F4F7;
      color: #2D2F39;
    }
    .el-button:hover{
      color: #2D2F39;
      border-color: #DCDFE6;
    }
    .el-button--primary:hover{
      color: #ffffff;
    }
  }
</style>