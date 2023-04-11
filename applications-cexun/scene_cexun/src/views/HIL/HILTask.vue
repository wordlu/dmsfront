<template>
  <div id="HILTask">
    <el-card class="box-card">
      <div class="HILTask_header">
        <b style="margin-right:15px">HIL 任务列表</b>
        <div>
          <el-input size="mini" placeholder="请输入设备名称或设备ID" v-model="input1" style="margin-right:15px">
            <template slot="prepend">按设备查询：</template>
          </el-input>
          <el-date-picker
            v-model="value1"
            style="margin-right:15px"
            size="mini"
            type="datetimerange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :default-time="['12:00:00']">
          </el-date-picker>
          <el-button type="primary" @click="openCreateHILDom()" size="mini">
            创建HIL测试任务
          </el-button>
        </div>
      </div>
      <div class="task_list">
        <el-table
          :data="tableData"
          border
          :height="tableHeight"
          style="width: 100%">
          <el-table-column
            prop="ID"
            label="任务ID"
            width="70">
          </el-table-column>
          <el-table-column
            prop="status"
            label="状态"
            width="80">
          </el-table-column>
          <el-table-column
            prop="startTime"
            label="开始时间"
            width="180">
          </el-table-column>
          <el-table-column
            prop="endTime"
            label="结束时间"
            width="180">
          </el-table-column>
          <el-table-column
            prop="HilList"
            label="所属设备"
            width="180">
          </el-table-column>
          <el-table-column
            prop="dataInfo"
            label="数据信息">
          </el-table-column>
          <el-table-column
            prop="Description"
            label="任务描述">
          </el-table-column>
          <el-table-column
            prop="Operation"
            label="操作"
            width="160">
            <template slot-scope="scope">
              <el-switch
                v-model="scope.row.value"
                active-color="#13ce66"
                inactive-color="#ff4949">
              </el-switch>
              <span v-if="scope.row.value">运行状态</span>
              <span v-else>终止状态</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="Detail"
            label="任务详情"
            width="160">
            <template slot-scope="scope">
              <el-button type="success" size="mini" @click="openInfoPage(scope.row.ID)">
                <i class="el-icon-info"></i>
                任务详情
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          style="margin-top:5px"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[20, 30, 40]"
          :page-size="page_size"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <createHILTask :createHILTask="createHILTask" :v-if="createHILTask.dialogVisible" />
  </div>
</template>

<script>
import createHILTask from './components/createHILTask.vue'
export default {
  components:{
    createHILTask
  },
  data(){
    return{
      input1:'',
      value1:'',
      createHILTask:{
        dialogVisible:false
      },
      total:0,
      page_size:20,
      tableHeight:window.innerHeight - 50 - 36 - 49 - 40 - 32,
      tableData:[
        {
          ID:1,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:2,
          value:false,
          status:'终止',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:3,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:4,
          status:'进行中',
          value:true,
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:5,
          value:false,
          status:'终止',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:6,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:7,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:1,
          value:false,
          status:'终止',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:2,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:3,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:4,
          value:false,
          status:'终止',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:5,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:6,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:7,
          value:false,
          status:'终止',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        },{
          ID:6,
          value:true,
          status:'进行中',
          startTime:'startTime',
          endTime:'endTime',
          HilList:'HilList',
          dataInfo:'dataInfo',
          Description:'Description',
          Operation:'Operation',
          Detail:'Detail'
        }
      ],
      currentPage: 1
    }
  },
  mounted(){
    this.total = this.tableData.length
  },
  methods:{
    openInfoPage(ID){

    },
    openCreateHILDom(){
      this.createHILTask.dialogVisible = true
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.page_size = val
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    }
  }
}
</script>

<style lang="scss">
#HILTask{
  width: 100%;
  height: calc(100vh - 50px - 36px);
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .searchTask{
    display: flex;
  }
  .el-card{
    height: 100%;
    .el-card__body{
      padding: 0;
    }
  }
  .HILTask_header{
    padding: 10px;
    border-bottom: 1px solid rgb(238, 234, 234);
    display: flex;
    justify-content: space-between;
    align-items: center;
    .el-input{
      width: 300px;
    }
  }
  .task_list{
    padding: 10px;
    .el-table--medium th, .el-table--medium td{
      padding: 5px 0;
    }
  }
}
</style>
