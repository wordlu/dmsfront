<template>
  <div id="algorithm">
    <!-- 算法列表显示 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>算法注册信息</span>
      </div>
      <div>
        <el-table
          :data="tableData"
          border
          style="width: 100%">
          <el-table-column
            prop="id"
            label="算法ID"
            width="120">
          </el-table-column>
          <el-table-column
            prop="class_name"
            label="算法类型"
            width="180">
          </el-table-column>
          <el-table-column
            prop="name_version"
            label="算法和版本名"
            width="200">
          </el-table-column>
          <el-table-column
            prop="executable_file"
            label="可执行文件URL">
          </el-table-column>
          <el-table-column
            prop="args_template"
            label="默认参数"
            width="180">
          </el-table-column>
          <el-table-column
            prop="create_time"
            label="创建日期"
            width="180">
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
import {  algorithms } from '@/api/kpi.js'
export default {
  data(){
    return{
      tableData: [
        // {
        //   "id": 1,
        //   "class_name": "vehicle",
        //   "name_version": "ALT Car v1.01",
        //   "executable_file": "C:\\app\\alt_101.exe",
        //   "args_template": "-in {in_path} -out {out_path}",
        //   "create_time": "2022-09-14 11:13:25"
        // },
        // {
        //   "id": 2,
        //   "class_name": "vehicle",
        //   "name_version": "ALT Car v1.02",
        //   "executable_file": "C:\\app\\alt_102.exe",
        //   "args_template": "-in {in_path} -out {out_path}",
        //   "create_time": "2022-09-14 15:22:21"
        // }
      ]
    }
  },
  created () {
    // 获取算法注册表
    this.getalgorithms()
  },
  methods: {
    getalgorithms(){
      algorithms().then(res => {
        this.tableData = res.results
      }).catch(err => {
        console.log(err)
      })
    }
  }
}
</script>

<style lang="scss">
#algorithm{
  width: 100%;
  height: calc(100vh - 90px);
  box-sizing: border-box;
  padding: 5px;
  overflow: auto;
}
</style>
