<template>
  <div id="connectorList">
    <!-- 头部 -->
    <div class="header">
      <div class="title">
        <div class="Grey-Background-box">
          <img src="/icon/default/连接器.svg" style="width: 40px;height: 40px;" alt="">
        </div>
        <span>连接器</span>
      </div>
      <div class="btn-add">
        <el-button type="primary" @click="openAddDataDom" icon="el-icon-plus">新增连接器</el-button>
      </div>
    </div>
    <!-- 筛选 -->
    <div class="search">
      <div class="search-input">
        <el-input
          placeholder="搜索连接器名称"
          prefix-icon="el-icon-search"
          style="height:40px;width:320px"
          clearable
          v-model="searchInput">
        </el-input>
      </div>
    </div>

    <!-- 列表 -->
    <div class="table_list">
      <connectorTable :reList="reList" :iconsall="iconsall" :search="searchInput" @showDetail="showDetail" />
    </div>

    <addDataVue 
      v-if="addDataProps.dialogVisible" 
      :connectorconfigs="connectType" 
      :visibleShow="addDataProps.dialogVisible"  
      @closeAddDataDom="closeAddDataDom" />

    <dataDetail v-if="detailShow" :detail="currentDetail" :show="detailShow" @hide="detailShow = false" />

  </div>
</template>

<script>
import connectorTable from '@/components/connector/table.vue'
import addDataVue from '@/components/connector/addData.vue'
import dataDetail from '@/components/connector/dataDetail.vue'

export default {
  components:{ connectorTable , addDataVue, dataDetail },
  data(){
    return{
      searchInput:'',
      iconsall:[],
      showFilterContent:false,
      addDataProps:{
        dialogVisible:false
      },
      reList:0,
      connectType: [],
      detailShow: false, // 是否展示连接器详情
      currentDetail: {}, // 当前选中连接器得详情
    }
  },
  created() {
    this.getConnectorConfig()
  },
  methods:{
    openAddDataDom(){
      // this.addDataProps.dialogVisible = true

      const h = this.$createElement;
      
      this.$msgbox({
        title: '联系客服',
        message: h('p', null, [
          h('span', { style: 'color: #5A5E72;fontSize: 14px' }, 'The human experience is far larger and richer than just running around and busy to the limit  '),
          h('span', { style: 'color: #FF7900' }, '000-000 0000')
        ]),
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            done();
          } else {
            done();
          }
        }
      }).then(action => {
        
      }).catch(()=>{
        
      })
    },
    closeAddDataDom(){
      this.reList ++;
      this.addDataProps.dialogVisible = false
    },
    setAllTags(tags){
      this.iconsall = tags
    },
    setShowFilterContent(bool){
      this.showFilterContent = bool
    },
    getConnectorConfig(){
      this.$api['findAll']('connectorconfigs').then(conf_res => {
        const configs = []
        conf_res.data.forEach(conf => {
          const _index = configs.findIndex(i => i.category === conf.category)
          if (_index < 0) {
            configs.push({
              category: conf.category,
              params: conf.params
            })
          } else {
            configs[_index].params = configs[_index].params.concat(conf.params)
          }
        })
        this.connectType = configs
      })
    },
    showDetail(row) {
      this.currentDetail = row
      this.detailShow = true
      console.log(row)
    }
  }
}
</script>

<style lang="scss">
.el-message-box{
  width: 480px;
  height: 192px;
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

#connectorList{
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