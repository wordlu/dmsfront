<template>
  <div id="review">
    <el-card class="box-card" style="margin-bottom: 4px;" shadow="never">
      <div slot="header" class="clearfix-card">
        <div class="left-area">
          <span class="title">审核列表</span>
        </div>
        <span style="display: flex;">
          <el-button style="width: 120px;" @click="func_report_bulk_review()" type="primary" size="mini" icon="el-icon-edit">
            批量审核通过
          </el-button>
        </span>
      </div>
      <searchFrom @setSearchInfo="getSearchInfo" :projects="projectGroupOptions"  :searchInfo="searchInfo" :func_report_bulk_review="func_report_bulk_review"  :listType="{name:'dailyReview'}" />
      
    </el-card>
    <el-card class="box-card" style="height:calc(100vh - 260px);display: flex;" shadow="never">
      <dailyListVue ref="dailyListVue" :searchInfo="searchInfo" :listType="{name:'dailyReview'}" @openReViewDaily="openReViewDaily" />
      <reViewDaily :reViewDailyProps="reViewDailyProps" v-if="reViewDailyProps.dialogVisible"/>
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/daily/searchFromReview.vue';
import dailyListVue from '@/components/daily/dailyList.vue';
import reViewDaily from '@/components/daily/reViewDaily.vue';

export default {
  components:{ searchFrom , dailyListVue , reViewDaily },
  data(){
    return {
      showAll:true,
      searchInfo:{},
      reViewDailyProps:{
        dialogVisible:false,
        row:null
      },
      projectGroupOptions:[]
    }
  },
  mounted(){
    this.getProjects()
  },
  methods:{
    getProjects() {
      const params = {
        'status': '实施,售前',
        'user-account': this.getCookie("account")
      }
      this.$api['findAll']('user-projects', params).then(res=>{
        this.projectGroupOptions =  [{
          label: '售前机会',
          options: res.data.filter(it => it.level === 2)
        },{
          label: '项目',
          options: res.data.filter(it => it.level === 1)
        }]
      })
    },
    getCookie(cookieName) {
      const cookies = document.cookie.split("; ");
      for (const cookie of cookies) {
        const [name, value] = cookie.split("=");
        if (name === cookieName) {
          return decodeURIComponent(value);
        }
      }
      return null;
    },
    // 批量审核
    func_report_bulk_review(){
      // 获取子组件的实例
      const childInstance = this.$refs.dailyListVue;

      childInstance.bulkReview()
    },
    getSearchInfo(e){
      this.searchInfo = e;
    },
    openReViewDaily(e){
      if(e){
        this.reViewDailyProps.row = e;
        this.reViewDailyProps.dialogVisible = true;
      }
    }
  }
}
</script>

<style lang="scss">
#review{
  padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  background-color: #fff;

  .el-button--primary {
    color: #fff;
    border-radius: 4px;
    background-color: #FF7900;
    border-color: #FF7900;
  }

  .button-normal:hover, .button-normal:active, .button-normal:focus {
    color: #FF7900;
    border-radius: 4px;
    border-color: #FF7900;
  }

  .el-card{
    width: 100%;
    border: none;

    .el-card__header{
      padding: 8px 20px;
      border: none;

      .clearfix-card{
        display: flex;
        align-items: center;
        justify-content: space-between;

        .left-area {
          display: flex;
          align-items: center;
        }

        .title{
          font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          // font-size: 16px;
          line-height: 40px;
          font-size: 28px;
          color: #2d2f39;
          margin-left: 12px;
        }
        .icon-title{
          width: 28px;
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ff7900;
          color: aliceblue;
          border-radius: 5px;
          font-size: 16px;
        }
      }
    }
    .el-card__body{
      flex: 1;
      width: 100%;
      display: flex;
      flex-direction: column;
      padding: 8px 20px;

      #dailyList{
        flex: 1;
      }
    }
  }
}
</style>
