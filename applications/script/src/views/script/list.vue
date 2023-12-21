<template>
  <div id="scriptList">
    <!-- 头部 -->
    <div class="header">
      <div class="title">
        <div class="Grey-Background-box">
          <img src="/icon/default/算法首页小图标.svg" style="width: 40px;height: 40px;" alt="">
        </div>
        <span>{{ $t(`script['算法']`) }}</span>
      </div>
      <div class="btn-add">
        <el-button @click="contactDialog('add')" type="primary" icon="el-icon-plus">{{ $t(`script['新增算法']`) }}</el-button>
        <!-- <el-button type="info" icon="el-icon-plus" @click="clickAdd">新增算法</el-button> -->
      </div>
    </div>

    <!-- 筛选 -->
    <div class="search">
      <div class="search-input">
        <el-input
          :placeholder="$t(`script['搜索算法名称']`)"
          prefix-icon="el-icon-search"
          style="height:40px;width:320px"
          clearable
          v-model="search.input">
        </el-input>
        <div class="vertical"></div>
      </div>

      <!-- 筛选按钮 -->
      <filterTagsVue 
        :showFilterContent="showFilterContent" 
        :oneClearTag="oneClearTag" 
        :icons="search.icons"
        @setAllTags="setAllTags"
        @reFilter="reFilter"
        @setShowFilterContent="setShowFilterContent" />
      <tagsVue style="height: 32px;margin-top: 4px;" :icons="search.icons" @clearTag="clearTag" :hasClear="true"/>
    </div>

    <!-- 列表 -->
    <div class="table_list">
      <scriptTable :iconsall="iconsall" :search="search" :reList="reList" @contactDialog="contactDialog"/>
    </div>

    <drawerScript :iconsall="iconsall" :DrawerScriptProps="DrawerScriptProps" @closeDrawerScript="closeDrawerScript" v-if="DrawerScriptProps.dialogVisible"/>
  </div>
</template>

<script>
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import scriptTable from '@/components/script/table.vue'
import drawerScript from '@/components/script/drawerScript.vue'
import jsCookie from 'js-cookie'

export default {
  components:{
    tagsVue , filterTagsVue , scriptTable , drawerScript
  },
  data(){
    return{
      search:{
        input:'',
        icons:[]
      },
      iconsall:[],
      showFilterContent:false,
      oneClearTag:{},
      DrawerScriptProps:{
        dialogVisible:false
      },
      reList:0,
      customflow:false
    }
  },
  created(){
    this.customflow = jsCookie.get('customflow') === 'true'?true:false
  },
  methods:{
    closeDrawerScript(){
      this.DrawerScriptProps.dialogVisible = false
      delete this.DrawerScriptProps.row
      this.reList++
    },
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
    contactDialog(type,row){
      if(row){
        this.DrawerScriptProps.row = row
      }
      this.DrawerScriptProps.type = type
      this.DrawerScriptProps.dialogVisible = true
    }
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
  .el-dialog{
    border-radius: 12px;
    .dialog-footer{
      .el-button--primary{
        background-color:#FF7900;
        border-color: #FF7900;
      }
    }
  }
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

    .el-table::before {
      background-color: transparent;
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