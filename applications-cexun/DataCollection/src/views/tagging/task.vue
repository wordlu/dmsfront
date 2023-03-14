<template>
  <div id="taggingTask">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.AcquisitionTask')}}</span>
      </div>
      <div style="width:100%">
        <el-table
          :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
          :height="tableHeight"
          border
          style="width:100%">
          <el-table-column
            fixed
            label="State"
            align="center"
            width="70">
            <template slot-scope="scope">
              <svg-icon icon-class="no" style="font-size:20px" v-if="scope.row.is_finished == 0"/>
              <svg-icon icon-class="ok-in" style="font-size:20px" v-if="scope.row.is_finished == 1"/>
            </template>
          </el-table-column>
          <el-table-column
            prop="task_desc"
            width="250"
            :label="$t('taskmanagementList.TaskName')">
          </el-table-column>
          <el-table-column
            prop="plan_desc"
            width="300"
            :label="$t('TableListName.Plan_desc')">
          </el-table-column>
          <el-table-column
            prop="area_name"
            :label="$t('TableListName.Area')"
            width="150">
          </el-table-column>
          <el-table-column
            prop="task_id"
            :label="$t('TableListName.Task_id')"
            width="100">
          </el-table-column>
          <el-table-column
            prop="vehicle_model"
            :label="$t('TableListName.vehicle_desc')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="driver_name"
            :label="$t('TableListName.driver_name_cn')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="recorder_name"
            :label="$t('TableListName.recorder_name_cn')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="start_datetime"
            :label="$t('TableListName.StartDate')"
            width="250">
          </el-table-column>
          <el-table-column
            prop="end_datetime"
            :label="$t('TableListName.EndDate')"
            width="250">
          </el-table-column>
          <el-table-column
            fixed="right"
            :label="$t('TableListName.Edit')"
            width="150">
            <template slot-scope="scope">
              <!-- <el-button v-if="scope.row.is_finished == 1" @click="addData(scope.row)" type="text" size="small">追加导入数据</el-button> -->
              <!-- <el-button @click="handleClick(scope.row)" type="text" size="small">{{$t('TableListName.Info')}}</el-button> -->
              <el-button  @click="openUpdateModel(scope.row)" type="text" size="small">{{$t('TableListName.Revise')}}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <el-pagination
        background
        layout="prev, pager, next"
        page-size: pagesize
        current-page:currentPage
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :total="total">
      </el-pagination>
    </el-card>
    <updateTask :transmitUpdate="updateData" v-if="updateData.dialogVisible"/>
  </div>
</template>

<script>
import { getTaskList } from '@/api/tagging'
import updateTask from './components/updateTask'
export default {
  components:{ updateTask },
  data(){
    return{
      tableData:[],
      pagesize:10,
      total:0,
      tableHeight: window.innerHeight * 0.77,
      currentPage:1,
      updateData:{
        dialogVisible:false,
        data:{}
      }
    }
  },
  mounted(){
    this.getTaskListData()
  },
  methods:{
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    getTaskListData(){
      getTaskList().then(res=>{
        console.log(res.message.sort(this.compare("task_id")),'res.message.sort(this.compare("task_id"))')
        this.tableData = res.message.sort(this.compare("task_id"))
        this.total = res.message.length
      }).catch(err=>{
        console.log(err)
      })
    },
    handleClick(row) {
      console.log(row);
      this.$router.push({path:'/taskManage/collectionTask/display'})
    },
    openUpdateModel(row){
      this.updateData.data = row
      this.updateData.dialogVisible = true
      console.log(row)
    },
    compare(p){
        return function(m,n){
            var a = m[p];
            var b = n[p];
            return b - a; //升序
        }
    }
  }
}
</script>

<style lang="scss">
#taggingTask{
  height: 100%;
  padding: 10px;
  .cell{
    font-size: 14px;
  }
  .el-card__header{
    padding: 10px 20px;
  }
  .el-table--medium th, .el-table--medium td {
    padding: 17px 0!important;
  }
}
body .el-table th.gutter{
 display: table-cell!important;
}
</style>
