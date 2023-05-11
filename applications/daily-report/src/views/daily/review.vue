<template>
  <div id="review">
    <el-card class="box-card">
      <searchFrom @openEditerDaily="openEditerDaily" />
      <dailyListVue :listType="{name:'dailyReview'}"  />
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
      
    }
  },
  methods:{
    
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
    height: calc(100vh - 70px);
  }
}
</style>