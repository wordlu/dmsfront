<template>
  <div id="importLogs">
    <el-dialog
      title="导入时log"
      :visible.sync="importLogsProps.dialogVisible"
      width="80%"
      :before-close="handleClose">
      <span>
        <el-table
        :data="importLogsProps.row.message.slice((currentPage-1)*pageSize,currentPage*pageSize)"
        :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
        style="width: 100%">
        <el-table-column
            label="类型"
            width="180">
            <template slot-scope="scope">
                {{scope.row.type == 'error'?'错误':scope.row.type == 'warning'?'警告':''}}
            </template>
        </el-table-column>
        <el-table-column
            :show-overflow-tooltip="true"
            label="目录、文件、数据项">
            <template slot-scope="scope">
                {{scope.row.item }}
            </template>
        </el-table-column>
        <el-table-column
            width="180"
            :label="$t('aware. describe')">
            <template slot-scope="scope">
                {{scope.row.message }}
            </template>
        </el-table-column>
        </el-table>
        <el-pagination
        background
        layout="prev, pager, next"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :total="importLogsProps.row.message.length">
        </el-pagination>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="importLogsProps.dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    importLogsProps:{
      type:Object
    }
  },
  data(){
    return{
        pagesize:50,
        currentPage:1

    }
  },
  methods:{
    handleClose(){
      this.importLogsProps.dialogVisible = false
    },
    handleSizeChange(val) {
    console.log(`每页 ${val} 条`);
    this.pageSize = val
    },
    handleCurrentChange(val) {
    console.log(`当前页: ${val}`);
    this.currentPage = val
    }
  }
}
</script>

<style>

</style>
