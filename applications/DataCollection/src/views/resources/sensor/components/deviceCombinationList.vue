<template>
  <div id="deviceCombinationList">
    <div>
      <el-table
        :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
        :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
        border
        :height="tableHeight"
        style="width: 100%">
        <el-table-column
          fixed
          prop="device_combination_id"
          :label="$t('new.device_combination_id')"
          width="120">
        </el-table-column>
        <el-table-column
          width="150"
          prop="name_user_def"
          :label="$t('sceanrioBank.name')">
        </el-table-column>
        <el-table-column
          width="150"
          :label="$t('TableListName.type')">
          <template slot-scope="scope">
            <span v-if="scope.row.type == 'Ref'">
              {{$t('Resourcemanagement.Device_list')}}
            </span>
            <span v-else>
              <!-- 待测设备 -->
              {{$store.getters.language === 'zh'?'待测设备':'Equipment under test'}}
            </span>
          </template>
        </el-table-column>
        <el-table-column
          prop="device_combination_desc"
          :label="$t('Resourcemanagement.device_combination')">
        </el-table-column>
        <!-- <el-table-column
          fixed="right"
          label="operation"
          width="200">
          <template slot-scope="scope">
            <el-tooltip class="item" effect="dark" :content="$t('Resourcemanagement.not_Supported')" placement="top">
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
import { getDeviceCombinationList } from '@/api/resources'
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
    this.getList()
  },
  methods:{
    getList(){
      let self = this
      this.$api['findAll']('device_combination',{
        'page[limit]':self.formInline.limit,
        'page[offset]':self.formInline.offset
      }).then(res=>{
        self.tableData = res.data
        self.total = res.meta.pagination.count
      })
    },
    handleSizeChange: function (size) {
      this.pagesize = size;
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
#deviceCombinationList{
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
