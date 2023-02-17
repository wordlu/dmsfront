<template>
  <div id="detail">
    场景详情页


    <el-table :data="tableData" border style="width: 100%" :header-cell-style="{background:'#7fa077',color:'#606266'}">
          <el-table-column prop="label" :label="$t('sceanrioBank.scenarioDisplay')" width="140">
          </el-table-column>
          <el-table-column prop="value" :label="$t('sceanrioBank.value')">
          </el-table-column>
        </el-table>
  </div>
</template>

<script>
import {  scene_detail } from '@/api/company.js'
export default {
  name: 'HelloWorld',
  data () {
    return {
      msg: 'Welcome to Your Vue.js App',
      Props:{
        id
      },
      tableData:[]
    }
  },
  created() {
    this.Props = this.$route.params
    // console.log(this.Props);
    console.log(this.Props,'shuju ');
    let params = {
      id:this.Props.id,
      record:2,
      // country:
    }
    scene_detail(params).then(res=>{
      console.log(res,'res');
    }).catch(err=>{

    })



  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

</style>
