<template>
  <div id="administration">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.labellingManagement')}}</span>
      </div>
      <div class="annotation-task">
        <!-- Created Labelling Task -->
        <div class="annotation-box-card" @click="annotationTaskModular">
          <el-card class="box-card " shadow="hover" >
            <div class="annotation-task-box">
              <svg-icon class-name="size-icon" icon-class="annotation" style="width:50px;height:50px;"/>
              <div>
                <b>
                  {{$t('taskmanagementList.CreatelabellingTask')}}
                </b>
              </div>
              <svg-icon class-name="size-icon nextIcon" icon-class="next" style="width:30px;height:30px;"/>
            </div>
          </el-card>
        </div>

        <!-- Labelling Task assignment -->
        <div class="annotation-box-card" @click="openAssignBox">
          <el-card class="box-card" shadow="hover">
            <div class="annotation-task-box">
              <!-- <svg-icon class-name="size-icon" icon-class="definition" style="width:50px;height:50px;"/> -->
              <svg-icon class-name="size-icon" icon-class="distribution" style="width:50px;height:50px;"/>
              <div>
                <b>
                  {{$t('taskmanagementList.Labelling_task_assignment')}}
                </b>
              </div>
              <svg-icon class-name="size-icon nextIcon" icon-class="next" style="width:30px;height:30px;"/>
            </div>
          </el-card>
        </div>

        <!-- review tasks assignment -->
        <div class="annotation-box-card" @click="toAuditor">
          <el-card class="box-card" shadow="hover">
            <div class="annotation-task-box">
              <svg-icon class-name="size-icon" icon-class="examine" style="width:50px;height:50px;"/>
              <div>
                <b>
                  {{$t('taskmanagementList.review_tasks_assignment')}}
                </b>
              </div>
              <svg-icon class-name="size-icon nextIcon" icon-class="next" style="width:30px;height:30px;"/>
            </div>
          </el-card>
        </div>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.taskLsit')}}</span>
        <span style="margin-left:15px">
          <el-button size="mini" @click="isStatus('unallocted&2')" plain>{{$t('taskmanagementList.All')}}</el-button>
          <el-button type="warning" size="mini" @click="isStatus('2')" plain>{{$t('taskmanagementList.doing')}}</el-button>
          <el-button type="info" size="mini" @click="isStatus('unallocted')" plain>{{$t('taskmanagementList.UnassignedTask')}}</el-button>
          <el-button type="success" size="mini" @click="isStatus('3')" plain>{{$t('taskmanagementList.done')}}</el-button>
          <el-button type="danger" size="mini" @click="isStatus('3')" plain>{{$t('taskmanagementList.Overdue')}}</el-button>
          <el-button type="danger" size="mini" @click="isStatus('3')" plain>{{$t('taskmanagementList.revise')}}</el-button>
          <el-button type="primary" size="mini" @click="refresh()" icon="el-icon-refresh" circle></el-button>
        </span>
      </div>
      <div>
        <el-table
          :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
          :height="tableHeight"
          style="width: 100%"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          :row-class-name="tableRowClassName">
          <el-table-column
            prop="type"
            :label="$t('TableListName.type')"
            width="150">
          </el-table-column>
          <el-table-column
            prop="status"
            :label="$t('TableListName.status')"
            width="150">
            <template slot-scope="scope">
              <span v-if="scope.row.status !== 'null'">
                {{scope.row.status}}
              </span>
              <span v-else>
                {{$t('taskmanagementList.UnassignedTask')}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="user_name"
            :label="$t('TableListName.userName')"
            width="150">
            <template slot-scope="scope">
              <span v-if="scope.row.status !== 'null'">
                {{scope.row.user_name}}
              </span>
              <span v-else>
                {{$t('taskmanagementList.UnassignedTask')}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="create_datetime"
            :label="$t('TableListName.CreateDate')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="start_datetime"
            :label="$t('Labelling.startdatetime')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="end_datetime"
            :label="$t('Labelling.enddatetime')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="description"
            :label="$t('TableListName.Description')">
          </el-table-column>
          <el-table-column
            fixed="right"
            :label="$t('TableListName.Info')"
            width="100">
            <template slot-scope="scope">
              <el-button @click="isInfo(scope.row)" type="text" size="small">{{$t('TableListName.Info')}}</el-button>
              <!-- <el-button type="text" size="small">{{$t('TableListName.Edit')}}</el-button> -->
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          background
          layout="prev, pager, next"
          :page-size="page_size"
          current-page:currentPage
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <infoBox :infoProps="info" v-if="info.dialogVisible"/>
  </div>
</template>

<script>
import accountDetails from './components/accountDetails'
import infoBox from './components/info.vue'
import { lbl_tasks_retrieval } from '@/api/labelling'
export default {
  components:{ accountDetails , infoBox },
  data() {
    return {
      annotationTaskModularShow:false,
      tableData: [],
      pagesize:50,
      total:0,
      tableHeight: window.innerHeight * 0.625,
      currentPage:1,
      status:1,
      info:{
        dialogVisible: false,
        row:{}
      }
    }
  },
  mounted(){
    this.getList()
  },
  methods: {
    isStatus(v){
      lbl_tasks_retrieval(v).then(res=>{
        res.message.forEach(item => {
          item.create_datetime = this.formatter(item.create_datetime,"yyyy-MM-dd hh:mm:ss")
          item.deadline_datetime = this.formatter(item.deadline_datetime,"yyyy-MM-dd hh:mm:ss")
          item.end_datetime = this.formatter(item.end_datetime,"yyyy-MM-dd hh:mm:ss")
          item.start_datetime = this.formatter(item.start_datetime,"yyyy-MM-dd hh:mm:ss")
        });
        this.tableData = res.message.sort(this.sortData)
        this.total = this.tableData.length
      }).catch(err=>{
        this.tableData = []
        this.total = 0
        console.log(err)
      })
    },
    sortData(a, b) {
      return b.id - a.id
    },
    getList(){
      lbl_tasks_retrieval('unallocted&2').then(res=>{
        res.message.forEach(item => {
          item.create_datetime = this.formatter(item.create_datetime,"yyyy-MM-dd hh:mm:ss")
          item.deadline_datetime = this.formatter(item.deadline_datetime,"yyyy-MM-dd hh:mm:ss")
          item.end_datetime = this.formatter(item.end_datetime,"yyyy-MM-dd hh:mm:ss")
          item.start_datetime = this.formatter(item.start_datetime,"yyyy-MM-dd hh:mm:ss")
        });
        this.tableData = res.message.sort(this.sortData)
        this.total = this.tableData.length
      }).catch(err=>{
        this.tableData = []
        this.total = 0
        console.log(err)
      })
    },
    //刷新
    refresh(){
      this.getList()
    },
    isInfo(row){
      this.info.dialogVisible = true
      this.info.row = row
      console.log(row,'row')
    },
    annotationTaskModular(){
      this.$router.push({path:'/taskManage/annotator'})
    },
    openAssignBox(){
      this.$router.push({name:'Assign',params:{id:'task'}})
    },
    toAuditor(){
      this.$router.push({path:'/taskManage/auditor'})
    },
    tableRowClassName({row, rowIndex}) {
      if (row.status === '未审核') {
        return 'warning-row';
      } else if (row.status === 'Done') {
        return 'success-row';
      } else if (row.status === '未分配') {
        return 'no-row';
      } else if (row.status === '超时') {
        return 'chao-row';
      }
      return '';
    },
    formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours(),
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
  }
}
</script>

<style lang="scss">
#administration{
  .el-table .warning-row {
    background: oldlace;
  }

  .el-table .success-row {
    background: #f0f9eb;
  }

  .el-table .no-row {
    background: #cccccc;
  }

  .el-table .chao-row {
    background: rgb(241, 143, 143);
  }
  .annotation-task{
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    .annotation-box-card{
      width: 30%;
      cursor:pointer;
      .annotation-task-box{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #707070;
        .nextIcon{
          color: #000!important;
        }
      }
    }
  }
}

@media (max-width:1224px) {
  .annotation-box-card{
    width: 100%!important;
    margin-bottom: 10px;
  }
}
</style>
