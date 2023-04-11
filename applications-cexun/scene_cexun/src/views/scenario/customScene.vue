<template>
  <div id="customScene">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>用户自定义场景</span>
      </div>
      <div>
        <template>
          <el-button size="mini" style="margin-bottom:10px" @click="createdNewCustomScene" type="success">创建用户自定义场景</el-button>
          <el-table
            :data="tableData"
            border
            :header-cell-style="{'text-align':'center'}"
            :cell-style="setCellStyle"
            @selection-change="handleSelectionChange"
            style="width: 100%">
            <el-table-column
              type="selection"
              width="55">
            </el-table-column>
            <el-table-column
              prop="scene_node_id"
              label="场景id"
              width="100">
            </el-table-column>
            <el-table-column
              prop="display_name"
              label="场景名称"
              width="250">
            </el-table-column>
            <el-table-column
              prop="scene_group_name"
              label="自动添加到场景"
              width="250">
            </el-table-column>
            <el-table-column
              prop="creator"
              label="创建人"
              width="180">
            </el-table-column>
            <el-table-column
              prop="create_time"
              label="创建日期"
              width="200">
            </el-table-column>
            <el-table-column
              fixed="right"
              label="操作">
              <template slot-scope="scope">
                <span style="display:flex;justify-content: space-around;">
                  <el-link type="info">下载定义</el-link>

                  <el-link @click="editScene(scope.row)" type="primary">编 辑</el-link>

                  <el-link type="success">去搜索</el-link>

                  <el-link type="danger" @click.native.prevent="deleteRow(scope.$index, tableData)">删除</el-link>
                </span>
              </template>
            </el-table-column>
          </el-table>

          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[10, 20, 30, 40]"
            :page-size="fromParams.limit"
            layout="total, sizes, prev, pager, next, jumper"
            style="margin-top:10px"
            :total="total">
          </el-pagination>

          <createCustomScene :createdProps="createdProps" @RefreshList="RefreshList" v-if="createdProps.dialogVisible" />
          <editCustomScene :editCustomSceneProps="editCustomSceneProps" v-if="editCustomSceneProps.dialogVisible" />
        </template>
      </div>
    </el-card>
  </div>
</template>

<script>
import createCustomScene from './createCustomScene/createCustomScene.vue'
import editCustomScene from './editCustomScene/editCustomScene.vue'

import { get_custom_search_scene } from '@/api/scenario'

export default {
  components:{
    createCustomScene , editCustomScene
  },
  data(){
    return{
      createdProps:{
        dialogVisible:false
      },
      editCustomSceneProps:{
        dialogVisible:false
      },
      currentPage:1,
      fromParams:{
        limit:10,
        offset:0
      },
      tableData:[],
      total:0
    }
  },
  created(){
    this.getList()
  },
  methods:{
    getList(){
      get_custom_search_scene(this.fromParams).then(res=>{
        this.tableData = res.results
        this.total = res.total
      }).catch(err=>{
        console.log(err,'err')
      })
    },
    RefreshList(){
      this.getList()
    },
    createdNewCustomScene(){
      this.createdProps.dialogVisible = true
    },
    editScene(){
      this.editCustomSceneProps.dialogVisible = true
    },
    rowStyle() {
      return "text-align:center";
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    setCellStyle(arg){
      let { row,column,rowIndex,columnIndex } = arg
      if(columnIndex == 6){
        return {
          'text-align':'center'
        }
      }else{
        return {
          'text-align':'center'
        }
      }
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.getList()
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.fromParams.offset = (val - 1) * this.fromParams.limit
      this.getList()
    }
  }
}
</script>

<style lang="scss">
#customScene{
  width: 100%;
	overflow: hidden;
	padding: 0 10px;
	background-color: rgb(240, 242, 245);
  .cell{
    width: 100%!important;
  }
}
</style>