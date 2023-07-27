<template>
  <div id="list">
    <el-card class="box-card" style="margin-bottom: 4px;">
      <div slot="header" class="clearfix">
        <span class="icon-title">
          <i class="el-icon-timer"></i>
        </span>
        <span class="title">近一月日报列表</span>
      </div>
      <searchFrom @setSearchInfo="getSearchInfo" @openEditerDaily="openEditerDaily" :listType="{name:'dailyList'}"/>  
    </el-card>
    <el-card class="box-card" style="height:72.5vh;display: flex;">
      <dailyListVue :searchInfo="searchInfo" :reList="reList" :listType="{name:'dailyList'}" @openEditerDaily="openEditerDaily"  @openReViewDaily="openReViewDaily"/>
      <editerDailyVue :editerDailyProps="editerDailyProps" @closeEditer="closeEditer" v-if="editerDailyProps.dialogVisible" />
      <reViewDaily :reViewDailyProps="reViewDailyProps" v-if="reViewDailyProps.dialogVisible"/>
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/daily/searchFrom.vue';
import dailyListVue from '@/components/daily/dailyList.vue';
import editerDailyVue from '@/components/daily/editerDaily.vue';
import reViewDaily from '@/components/daily/reViewDaily.vue';
export default {
  components:{ searchFrom , dailyListVue , editerDailyVue , reViewDaily },
  data(){
    return {
      editerDailyProps:{
        dialogVisible:false
      },
      reViewDailyProps:{
        dialogVisible:false,
        row:null
      },
      searchInfo:{},
      reList:0
    }
  },
  created(){
    
  },
  methods:{
    getSearchInfo(e){
      this.searchInfo = e;
    },
    openEditerDaily(e,type,row){
      if(e){
        this.editerDailyProps.dialogVisible = true;
        this.editerDailyProps.type = type;
        if(type == 'write'){
          this.editerDailyProps.title = '填写日报';
        }else if(type == 'writeUp'){
          this.editerDailyProps.title = '补填日报';
        }else if(type == 'update'){
          this.editerDailyProps.title = '编辑日报';
        }
        this.editerDailyProps.row = row
      }
    },
    openReViewDaily(e){
      if(e){
        this.reViewDailyProps.row = e;
        this.reViewDailyProps.dialogVisible = true;
      }
    },
    closeEditer(){
      this.reList++
    }
  }
}
</script>

<style lang="scss">
#list{
  padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  .el-card{
    width: 100%;
    
    .el-card__header{
      padding: 8px 20px;
      .clearfix{
        display: flex;
        align-items: center;
        .title{
          font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          font-size: 16px;
          line-height: 40px;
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