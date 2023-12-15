<template>
  <div id="scriptList">
     <!-- 头部 -->
     <div class="header">
      <div class="title">
        <div class="Grey-Background-box">
          <img src="/icon/default/算法首页小图标.svg" style="width: 40px;height: 40px;" alt="">
        </div>
        <span>{{ $t(`labelMenu['人员配置']`) }}</span>
      </div>
      <div class="btn-add">
        <!-- <el-button @click="contactDialog('add')" type="primary" icon="el-icon-plus">{{ $t(`script['新增算法']`) }}</el-button> -->
        <!-- <el-button type="info" icon="el-icon-plus" @click="clickAdd">新增算法</el-button> -->
      </div>
    </div>
    <div style="display: flex;height: 90%;">
      <!-- 树 -->
      <zTreeVue ref="zTreeVue"  @child-event="handleChildEvent" @reData="reData" :treesOptions="treesOptions" />
      <!-- <button>新增</button> -->
      <div class="table_list">
        <!-- 筛选 -->
        <div class="search">
          <div class="search-input">
            <el-input style="width: 200px;"
              :placeholder="$t(`overview['搜索用户名称']`)"
              prefix-icon="el-icon-search"
              clearable
              size="small"
              v-model="search.name">
            </el-input>
          </div>
          <div class="search-input">
            <el-input style="width: 200px;"
              :placeholder=" $t(`overview['搜索公司名称']`)"
              prefix-icon="el-icon-search"
              clearable
              size="small"
              v-model="search.tenant">
            </el-input>
            <div class="vertical"></div>
          </div>
          <div class="search-input">
            <el-select v-model="search.groups" @clear="clearUserGroup" clearable filterable size="small" :placeholder="$t(`overview['搜索用户组']`)" @change="handleSelectChange">
              <el-option
                v-for="item in treesOptions"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </div>
          <div class="search-input">
            <div class="reSearch" @click="reSearch">
              {{ $t(`common['重置']`) }}
            </div>
          </div>
        </div>
        <usersTable ref="usersTable" :iconsall="iconsall" @getGroups="getGroups"  :search="search" @contactDialog="addScript"/>
      </div>
    </div>
  </div>
</template>

<script>
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import usersTable from '@/components/users/table.vue'
import { contactMessageBox } from "@/utils/messageBox"
import zTreeVue from '@/components/ztree/index.vue'

export default {
  components:{
    tagsVue , filterTagsVue , usersTable , zTreeVue
  },
  data(){
    return{
      treesOptions:[],
      dataFromZTREE:{},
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
      search:{
        name:'',
        tenant:'',
        groups:''
      },
      iconsall:[],
      showFilterContent:false,
      oneClearTag:{}
    }
  },
  watch:{
    dataFromZTREE(newValue, oldValue) {
      this.search.groups = newValue.id||''
    }
  },
  created(){
    this.getgroups1()
  },
  methods:{
    reSearch(){
      this.search = {
        name:'',
        tenant:'',
        groups:''
      }
    },
    handleSelectChange(id){
      const foundItem = this.treesOptions.find(item => item.id === id);
      this.search.res = foundItem
    },
    getGroups(){
      // 更新
      this.$refs.zTreeVue.getGroups();
    },
    clearUserGroup() {
      this.dataFromZTREE = {} 
    },
    reData(){
      this.$refs.usersTable.getList();

      this.search.groups = ''

      this.getgroups1()
    },
    getgroups1(){
      this.$labelApi['findAll']('groups',{index:2}).then(res=>{
        this.treesOptions = res.data;
      })
    },
    handleChildEvent(dataFromChild) {
      this.dataFromZTREE = dataFromChild;
      this.search.res = dataFromChild
      // this.search.groups = newValue.id||''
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
    addScript(){
      const h = this.$createElement;
      contactMessageBox(h, (err) => console.log(err))
    },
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
  flex-direction: column;

  // 头部
  .header{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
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

      .el-input__prefix, .el-input__suffix{
        color: #5A5E72;
      }
      .search-input{
        width: 220px;
        padding-right: 22px;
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

      .reSearch{
        display: flex;
        width: 80px;
        padding: 5px 12px;
        justify-content: center;
        align-items: center;
        gap: 10px;

        border-radius: 4px;
        background: var(--01-netural-n-060, #EDEEF3);
        cursor: pointer;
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