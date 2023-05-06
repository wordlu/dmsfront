<template>
  <div id="list">
    <el-card class="box-card">
      <searchFrom @openEditerDaily="openEditerDaily" />  
      <dailyListVue />
      <editerDailyVue :editerDailyProps="editerDailyProps" v-if="editerDailyProps.dialogVisible" />
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/daily/searchFrom.vue';
import dailyListVue from '@/components/daily/dailyList.vue';
import editerDailyVue from '@/components/daily/editerDaily.vue';
export default {
  components:{ searchFrom , dailyListVue , editerDailyVue },
  data(){
    return {
      editerDailyProps:{
        dialogVisible:false
      }
    }
  },
  methods:{
    openEditerDaily(e){
      if(e){
        this.editerDailyProps.dialogVisible = true;
      }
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
    height: calc(100vh - 70px);
  }
}
</style>