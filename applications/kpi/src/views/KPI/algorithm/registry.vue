<template>
  <div id="algorithm">
    <!-- 算法列表显示 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('KPI_management.Algorithm_registration_information')}}</span>
      </div>
      <div>
        <el-table
          :data="tableData"
          border
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          style="width: 100%">
          <el-table-column
            prop="id"
            :label="$t('KPI_management.AlgorithmID')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="class_name"
            :label="$t('KPI_management.AlgorithmType')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="name_version"
            :label="$t('KPI_management.algoVersion')"
            width="200">
          </el-table-column>
          <el-table-column
            prop="executable_file"
            :label="$t('KPI_management.Executablefile')">
          </el-table-column>
          <el-table-column
            prop="args_template"
            :label="$t('KPI_management.DefaultParameters')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="create_time"
            :label="$t('TableListName.CreateDate')"
            width="180">
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
import {  algorithms_list } from '@/api/kpi.js'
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
      algorithms_list().then(res => {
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
