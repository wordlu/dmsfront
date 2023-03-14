<template>
  <div id="dataQuality">
    <el-dialog
      title="数据质量详情"
      top="50px"
      v-dialogDrag
      :visible.sync="dataQualityProps.dialogVisible"
      width="80%"
      :before-close="handleClose">
      <div>
        <el-table
          :data="tableData"
          border
          :header-cell-class-name="tableRowClassName"
          style="width: 100%">
          <el-table-column
            type="index"
            width="50">
          </el-table-column>
          <el-table-column
            prop="topic_name"
            align="center"
            label="Topic"
            width="120">
          </el-table-column>
          <el-table-column
            align="center"
            label="数据可用率"
            width="130">
            <template slot-scope="scope">
              {{scope.row.data_availability_percent}} %
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="丢帧次数"
            width="130">
            <template slot-scope="scope">
              {{scope.row.lost_frame_count}} 次
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="丢帧频率"
            width="130">
            <template slot-scope="scope">
              {{scope.row.lost_frame_frequency}} 次/分钟
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="最大丢帧"
            width="130">
            <template slot-scope="scope">
              {{scope.row.lost_frame_max}} 帧
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="值异常"
            width="130">
            <template slot-scope="scope">
              {{scope.row.value_error_count}} 次
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="值异常频次"
            width="130">
            <template slot-scope="scope">
              {{scope.row.value_error_frequency}} 次/分钟
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="最大异常"
            width="130">
            <template slot-scope="scope">
              {{scope.row.value_error_max}} 帧
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="变化率异常"
            width="130">
            <template slot-scope="scope">
              {{scope.row.change_error_count}} 次
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="变化率异常频次"
            width="130">
            <template slot-scope="scope">
              {{scope.row.change_error_frequency}} 次/分钟
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="变化率-最大异常"
            width="130">
            <template slot-scope="scope">
              {{scope.row.change_error_max}} 帧
            </template>
          </el-table-column>
        </el-table>

        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page.sync="currentPage"
          :page-size="paginationFrom.limit"
          layout="total, prev, pager, next"
          :total="total">
        </el-pagination>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dataQualityProps.dialogVisible = false"> <!-- 确 定 -->
          {{$t("table.confirm")}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { data_quality } from '@/api/trip'
export default {
  props:{
    dataQualityProps:{
      type:Object
    }
  },
  data(){
    return{
      tableData:[],
      total:0,
      paginationFrom:{
        limit:10,
        offset:0,
        data_id:null
      },
      currentPage:1
    }
  },
  created(){
    this.paginationFrom.data_id = this.dataQualityProps.data_id
    this.getDataQualityList()
  },
  methods:{
    getDataQualityList(){
      data_quality(this.paginationFrom).then(res=>{
        console.log(res,'res')
        this.tableData = res.results
        this.total = res.total
      }).catch(res=>[

      ])
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    tableRowClassName(row){
      if(row.columnIndex == 0 || row.columnIndex == 1 || row.columnIndex == 2){
        return 'topic'
      }else if(row.columnIndex == 3 || row.columnIndex == 4 || row.columnIndex == 5){
        return 'lost_frame'
      }else if(row.columnIndex == 6 || row.columnIndex == 7 || row.columnIndex == 8){
        return 'value_error'
      }else if(row.columnIndex == 9 || row.columnIndex == 10 || row.columnIndex == 11){
        return 'change_error'
      }
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.paginationFrom.offset = (val-1)*this.paginationFrom.limit
      this.getDataQualityList()
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
      .then(_ => {
        done();
      })
      .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
#dataQuality{
  .topic{
    background: papayawhip;
  }
  .lost_frame{
    background: pink;
    
  }
  .value_error{
    background: skyblue;
  }
  .change_error{
    background: yellowgreen;
  }
}
</style>
