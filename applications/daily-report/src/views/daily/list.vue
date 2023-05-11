<template>
  <div id="list">
    <el-card class="box-card">
      <searchFrom @openEditerDaily="openEditerDaily"/>  
      <dailyListVue :reList="reList" :listType="{name:'dailyList'}" @openEditerDaily="openEditerDaily"  @openReViewDaily="openReViewDaily"/>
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
      reList:0
    }
  },
  methods:{
    openEditerDaily(e,row){
      if(e){
        this.editerDailyProps.dialogVisible = true;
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
    height: calc(100vh - 105px);
    .el-card__body{
      height: 100%;
      display: flex;
      flex-direction: column;
      #dailyList{
        flex: 1;
      }
    }
  }
}
</style>