<template>
  <div id="assignLabelling">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.List_of_tasks_to_be_assigned')}}</span>
        <el-button style="margin-left:15px" @click="toggleSelection()" type="primary" size="mini">Reselect</el-button>
      </div>
      <div>
        <el-table
          ref="multipleTable"
          :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
          tooltip-effect="dark"
          :height="tableHeight"
          style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column
            prop="description"
            :label="$t('taskmanagementList.TaskName')"
            width="150"
            show-overflow-tooltip>
          </el-table-column>
          <el-table-column
            prop="type"
            :label="$t('taskmanagementList.TaskType')"
            width="130">
          </el-table-column>
          <el-table-column
            :label="$t('taskmanagementList.TaskTags')">
            <template slot-scope="scope">
              <el-tag
                v-for="(item,index) in scope.row.tag_info.split(',')"
                :key="index"
                size="small"
                style="margin-right:5px"
                :type="item === '标签一' ? 'primary' : (item === '标签二' ? 'success': 'warning' )"
                disable-transitions>{{item}}</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="task_info"
            :label="$t('taskmanagementList.TaskInfomation')"
            show-overflow-tooltip>
          </el-table-column>
        </el-table>
        <div class="assign-box-foolter">
          <el-pagination
            style="margin-top:10px"
            background
            layout="prev, pager, next"
            page-size: pagesize
            current-page:currentPage
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :total="tableData.length">
          </el-pagination>
          <div style="margin-top:10px">
            <el-button style="margin-left:15px" @click="openAssignUserBox()" type="primary" size="mini">Next</el-button>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { lbl_tasks_retrieval } from '@/api/labelling'
import a from 'file-saver'
export default {
  data(){
    return{
      tableData: [],
      pagesize:50,
      total:0,
      tableHeight: window.innerHeight * 0.66,
      currentPage:1,
      TransmitData:{
        multipleSelection:[]
      }
    }
  },
  created(){
    let data = "unallocted"
    lbl_tasks_retrieval(data).then(res=>{
      res.message.forEach(item=>{
        if(item.file_info != ''){
          item.file_info = JSON.parse(item.file_info)
        }
      })
      this.tableData = res.message
      this.total = res.message.length
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    openAssignUserBox(){
      if(this.TransmitData.multipleSelection.length != 0){
        this.$router.push({name:'Assign',params:{id:'user'}})
        sessionStorage.setItem('AssignTaskInfo',JSON.stringify(this.TransmitData.multipleSelection))
      }else{
        this.$message({
          message: 'Please choose tasks to be assigned first',
          type: 'warning'
        });
      }
    },
    handleSelectionChange(val) {
      this.TransmitData.multipleSelection = val;
    },
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    }
  }
}
</script>

<style lang="scss">
#assignLabelling{
  padding:10px;
  .assign-box-foolter{
    display: flex;
    justify-content: space-between;
  }
}
</style>
