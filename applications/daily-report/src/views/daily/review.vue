<template>
  <div id="review">
    <el-card class="box-card">
      <searchFrom @setSearchInfo="getSearchInfo"  :searchInfo="searchInfo" :listType="{name:'dailyReview'}" />
      <dailyListVue :searchInfo="searchInfo" :listType="{name:'dailyReview'}" @openReViewDaily="openReViewDaily" />
      <reViewDaily :reViewDailyProps="reViewDailyProps" v-if="reViewDailyProps.dialogVisible"/>
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/daily/searchFrom.vue';
import dailyListVue from '@/components/daily/dailyList.vue';
import reViewDaily from '@/components/daily/reViewDaily.vue';

export default {
  components:{ searchFrom , dailyListVue , reViewDaily },
  data(){
    return {
      searchInfo:{},
      reViewDailyProps:{
        dialogVisible:false,
        row:null
      },
    }
  },
  methods:{
    getSearchInfo(e){
      this.searchInfo = e;
    },
    openReViewDaily(e){
      if(e){
        this.reViewDailyProps.row = e;
        this.reViewDailyProps.dialogVisible = true;
      }
    },
  }
}
</script>

<style lang="scss">
#review{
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