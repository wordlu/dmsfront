<template>
  <div id="review">
    <el-card class="box-card">
      <searchFrom @setSearchInfo="getSearchInfo"  :searchInfo="searchInfo" :listType="{name:'dailyReview'}" />
      <dailyListVue :searchInfo="searchInfo" :listType="{name:'dailyReview'}"  />
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/daily/searchFrom.vue';
import dailyListVue from '@/components/daily/dailyList.vue';

export default {
  components:{ searchFrom , dailyListVue },
  data(){
    return {
      searchInfo:{},
    }
  },
  methods:{
    getSearchInfo(e){
      this.searchInfo = e;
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