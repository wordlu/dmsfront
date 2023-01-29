<template>
  <div class="annotationTaskModularBox">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.FileFilter')}}</span>
      </div>
      <div>
        <el-card class="box-card" style="margin-bottom:10px">
          <span class="demonstration">{{$t('taskmanagementList.AcquisitionPlan')}}：</span>
          <el-select v-model="value" :placeholder="$t('taskmanagementList.Please_selectAcquisitionPlan')" size="mini" @change="selectTaskList(value)">
            <el-option
              v-for="item in options_plan"
              :key="item.plan_id"
              :label="item.plan_desc"
              :value="item.plan_id">
            </el-option>
          </el-select>

          <span class="demonstration" style="margin-left:10px">{{$t('taskmanagementList.AcquisitionTask')}}：</span>
          <el-select style="width:270px" v-model="value1" :placeholder="$t('taskmanagementList.Please_selectAcquisitionTask')" size="mini" @change="selectFileInfo(value1)">
            <el-option
              v-for="item in options_task"
              :key="item.task_id"
              :label="item.start_datetime +' - '+ item.task_desc +' - '+ item.route_name"
              :value="item.task_id">
            </el-option>
          </el-select>
        </el-card>

        <el-card class="box-card" style="margin-bottom:10px;">
          <el-table
            ref="multipleTable"
            :data="tableData"
            tooltip-effect="dark"
            :height="tableHeight"
            style="width: 100%"
            :header-cell-style="{background:'#eef1f6',color:'#606266'}"
            @selection-change="handleSelectionChange">
            <el-table-column
              type="selection"
              width="55">
            </el-table-column>
            <el-table-column
              prop="data_starttime_utc"
              :label="$t('taskmanagementList.StartDate')"
              width="230">
            </el-table-column>
            <el-table-column
              prop="data_endtime_utc"
              :label="$t('taskmanagementList.EndDate')"
              width="230">
            </el-table-column>
            <el-table-column
              prop="datauri"
              :label="$t('taskmanagementList.Filepath')"
              show-overflow-tooltip>
            </el-table-column>
            <el-table-column
              prop="info"
              :label="$t('taskmanagementList.Fileinfo')">
            </el-table-column>
          </el-table>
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

        <div class="next-btn">
          <el-button type="success" size="mini" @click="openSelectTagPage">Next</el-button>
        </div>
      </div>
    </el-card>
  </div>

</template>

<script>
import { collection_plan } from '@/api/tagging'
import { TaskSelectFileInfo , PlanSelectTaskList } from '@/api/labelling'
export default {
  data() {
    return {
      modularShow:'',
      value: '',
      value1:'',
      options_plan: [],
      options_task:[],
      tableData: [],
      multipleSelection: [],
      pagesize:10,
      total:0,
      tableHeight: window.innerHeight * 0.58,
      currentPage:1,
    }
  },
  created(){
    collection_plan().then(res=>{
      this.options_plan = res.message
      this.value = res.message[1].plan_desc
      PlanSelectTaskList(res.message[0].plan_id).then(res=>{
        this.options_task = res.message
        if(this.options_task.length !== 0){
          this.value1 = this.options_task[0].task_id
          TaskSelectFileInfo(this.value1).then(res=>{
            if(res.message.length !== 0){
              this.tableData = res.message
            }else{
              this.tableData = []
            }
          }).catch(err=>{
            console.log(err)
          })
        }else{
          this.value1 = ''
          this.tableData = []
        }
      }).catch(err=>{
        console.log(err)
      })
    }).catch(err=>{
      console.log(err)
    })
  },
  modularShow: {
    get() {
      return this.annotationTaskModularShow
    },
    set(val) {
      this.$emit('getAnnotationTaskModularShow', val)
    }
  },
  methods: {
    handleSelectionChange(val){
      this.multipleSelection = val;
    },
    selectTaskList(v){
      PlanSelectTaskList(v).then(res=>{
        this.options_task = res.message
        if(this.options_task.length !== 0){
          this.value1 = this.options_task[0].task_id
          TaskSelectFileInfo(this.value1).then(res=>{
            if(res.message.length !== 0){
              this.tableData = res.message
            }else{
              this.tableData = []
            }
          }).catch(err=>{
            console.log(err)
          })
        }else{
          this.value1 = ''
          this.tableData = []
        }
      }).catch(err=>{
        console.log(err)
      })
    },
    selectFileInfo(v){
      TaskSelectFileInfo(v).then(res=>{
        this.tableData = res.message
      }).catch(err=>{
        console.log(err)
      })
    },
    getTreansmitData(v){

    },
    openSelectTagPage(){
      if(this.multipleSelection.length != 0){
        this.$router.push({path:'/taskmanagement/seletTag',query:{fileList:this.$Base64.encode(JSON.stringify(this.multipleSelection))}})
      }else{
        this.$message.error('您还未选择文件');
      }
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
  }
}
</script>

<style lang="scss" >
.annotationTaskModularBox{
  padding: 10px;
  height: 100%;
  overflow: auto;
  font-size: 14px;
  background-color: rgb(240, 242, 245);
  .cell{
    font-size: 14px!important;
  }
  .orderList{
    .el-card__body{
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      .order-box{
        width: 40%;
        height: auto;
        overflow: auto;
        background-color: rgb(240, 242, 245);
        padding: 10px;
      }
    }
  }
  .next-btn{
    width: 100%;
    height: 30px;
    position: relative;
    .el-button{
      position:absolute;
      right: 0;
      top: 0;
    }
  }
}

@media (max-width:1294px) {
  .order-box{
    width: 100%!important;
    height: 300px!important;
    margin-top: 10px;
    overflow: auto;
  }
}
</style>
