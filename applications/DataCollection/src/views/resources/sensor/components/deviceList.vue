<template>
  <div id="deviceList">
    <div>
      <el-table
        :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
        :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
        border
        :height="tableHeight"
        style="width: 100%">
        <el-table-column
          fixed
          prop="device_id"
          :label="$t('new.device_id')"
          width="120">
        </el-table-column>
        <el-table-column
          prop="device_type"
          :label="$t('new.device_type')"
          width="150">
        </el-table-column>
        <el-table-column
          prop="device_model"
          :label="$t('new.device_model')"
          width="200">
        </el-table-column>
        <el-table-column
          prop="device_provider"
          :label="$t('new.device_provider')">
        </el-table-column>
        <!-- <el-table-column
          fixed="right"
           :label="$t('Resourcemanagement.operation')"
          width="200">
          <template slot-scope="scope">
            <el-tooltip class="item" effect="dark" content="由于设备可能会联系到数据暂不支持各类操作！" placement="top">
              <svg-icon @click="prohibit(scope.row)" style="font-size:22px;cursor:pointer;" class="drag-handler" icon-class="prohibit" />
            </el-tooltip>
          </template>
        </el-table-column> -->
      </el-table>
    </div>
    <!-- 分页 -->
    <el-pagination
      background
      layout="prev, pager, next"
      page-size:pagesize
      current-page:currentPage
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :total="total">
    </el-pagination>
  </div>
</template>

<script>
// import bus from './bus'
import { lookDeviceList , deleteDeviceList } from '@/api/resources'
export default {
  props:{
    updateNewList:{
      type:Number
    }
  },
  data(){
    return{
      tableData: [],
      pagesize:50,
      total:0,
      tableHeight: window.innerHeight * 0.65,
      currentPage:1,
      formInline:{
        limit:50,
        offset:0
      },
    }
  },
  watch:{
    updateNewList(newV,oldV){
      this.getList()
    }
  },
  created(){
    // lookDeviceList().then(res=>{
    //   this.tableData = res.message
    //   this.total = res.message.length
    // }).catch(err=>{
    //   console.log(err)
    // })
    // bus.$on('success',(val)=>{
    //   lookDeviceList().then(res=>{
    //     this.tableData = res.message
    //     this.total = res.message.length
    //   }).catch(err=>{
    //     console.log(err)
    //   })
    // })
    this.getList()
  },
  methods:{
    getList(){
      let self = this
      this.$api['findAll']('device',{
        'page[limit]':self.formInline.limit,
        'page[offset]':self.formInline.offset
      }).then(res=>{
        self.tableData = res.data
        self.total = res.meta.pagination.count
      })
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
      this.formInline.limit = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
      this.formInline.offset = (currentPage - 1) * this.formInline.limit;
      this.getList()
    },
  }
}
</script>
<style lang="stylus">
#deviceList{
  .cell{
    font-size: 13px;
  }
  .el-table th, .el-table td{
    padding: 9px 0;
  }
  .el-card__header{
    padding: 10px 20px;
  }
  body .el-table th.gutter{
    display: table-cell!important;
  }
}
</style>
