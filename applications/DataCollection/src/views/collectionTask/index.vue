<template>
  <div id="collectionTask">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>查询采集任务</span> -->
        <span>{{$t('new.searchtask')}}</span>
      </div>
      <div>
        <el-form :inline="true" :model="formInline" class="demo-form-inline"  size="mini">
          <!-- 任务名id-->
          <el-form-item :label="$t('new.task_id')">
              <el-input v-model.trim="formInline.task_id" ></el-input>
          </el-form-item>
          <!-- 任务名称 -->
          <el-form-item :label="$t('new.task_name')">
              <el-input v-model.trim="formInline.task_desc" ></el-input>
          </el-form-item>
          <!-- 传感器组合 -->
          <el-form-item :label="$t('new.device_combination_id')">
              <el-select v-model="formInline.device_combination_id"  :clearable="true" @clear="delete formInline.device_combination_id">
                <el-option v-for="(item,index) in DeviceCombinationList" :key="index" :label="item.name_user_def" :value="item.device_combination_id"></el-option>
              </el-select>
          </el-form-item>
          <br/>
          <!-- 车辆 -->
          <el-form-item :label="$t('new.vehicle_id')">
              <el-select v-model="formInline.vehicle_id"  :clearable="true" @clear="delete formInline.vehicle_id">
                <el-option v-for="(item,index) in Vehicle" :key="index" :label="item.vehicle_model" :value="item.vehicle_id"></el-option>
              </el-select>
          </el-form-item>
          <!-- 司机 -->
          <el-form-item :label="$t('new.driver_id')">
              <el-select v-model="formInline.driver_id"  :clearable="true" @clear="delete formInline.driver_id">
                <el-option v-for="(item,index) in Participant" :key="index" :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name" :value="item.participant_id"></el-option>
              </el-select>
          </el-form-item>
          <!-- 选择日期 -->
          <el-form-item :label="$t('new.task_id')">
            <el-date-picker
              v-model="formInlinedate"
              type="daterange"
              align="right"
              size="mini"
              unlink-panels
              range-separator="-"
              :start-placeholder="$t('taskmanagementList.StartDate')"
              :end-placeholder="$t('taskmanagementList.EndDate')"
              value-format="yyyy-MM-dd"
              @change="getStartandEndTime(formInlinedate)"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>
          <el-form-item>
              <el-button type="primary" @click="onSubmit">{{$t('new.search')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('new.tasklist')}}</span>
      </div>
      <div>
        <div style="margin-bottom:5px">
          <el-button size="mini" type="success" @click="openAddTask">{{$t('new.add')}}</el-button>
          <el-button size="mini" type="danger" plain @click="removeTask">{{$t('new.delete')}}</el-button>
        </div>
        <el-table
          ref="multipleTable"
          :data="tableData"
          tooltip-effect="dark"
          style="width: 100%"
          :height="tableHeight"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <!-- 任务id -->
          <el-table-column
            :label="$t('new.task_id')"
            width="120">
            <template slot-scope="scope">{{ scope.row.task_id }}</template>
          </el-table-column>
          <!-- 任务名称 -->
          <el-table-column
            prop="task_desc"
            :label="$t('new.task_name')"
            width="250">
          </el-table-column>
          <el-table-column
            prop="vehicle_model"
             :label="$t('new.vehicle_id')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="name_user_def"
             :label="$t('new.device_combination_id')"
            width="200">
          </el-table-column>
          <el-table-column
            prop="driver_name"
             :label="$t('new.driver_id')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="recorder_name"
             :label="$t('new.TaggingUser')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="start_datetime"
             :label="$t('taskmanagementList.StartDate')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="end_datetime"
             :label="$t('taskmanagementList.EndDate')"
            width="180">
          </el-table-column>
          <el-table-column
            fixed="right"
             :label="$t('Resourcemanagement.operation')"
            show-overflow-tooltip>
            <template slot-scope="scope">
              <el-button @click="seeTaskInfo(scope.row)" type="text" size="small">
                <!-- 查看详情 -->
                {{$t('new.detail')}}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[50]"
          :page-size="formInline.limit"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <addTaskDom :addTaskProps="addTaskProps" @addsuccessed="addsuccessed" v-if="addTaskProps.dialogVisible"/>
  </div>
</template>

<script>
import { getParticipant , getVehicle , getArea } from '@/api/tagging'
import { getDeviceCombinationList } from '@/api/resources'
import { collection_task , collection_task_delete } from '@/api/collection.js'
import addTaskDom from './addTask.vue'
export default {
  components:{ addTaskDom },
  data(){
    return{
      formInline:{
        limit:50,
        offset:0
      },
      currentPage: 0,
      tableHeight:44 * 14,
      Participant:[],
      Vehicle:[],
      Area:[],
      DeviceCombinationList:[],
      multipleSelection:[],
      tableData:[],
      total:0,
      addTaskProps:{
        dialogVisible: false
      },
      formInlinedate:null,
      pickerOptions: {
        // disabledDate(time) {
        //   return time.getTime() < Date.now() - 8.64e7;
        // },
        shortcuts: [{
          text: this.$t('Resourcemanagement.lastWeek'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastThreeMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
    }
  },
  created(){
    getParticipant().then(res=>{
      this.Participant = res.message
    })
    getVehicle().then(res=>{
      this.Vehicle = res.message
    })
    getArea().then(res=>{
      this.Area = res.message
    })
    getDeviceCombinationList().then(res=>{
      this.DeviceCombinationList = res.message
    })
    this.getTaskList()
  },
  methods:{
    getTaskList(){
      collection_task(this.formInline).then(res=>{
        this.tableData = res.results
        this.total = res.total
      }).catch((err)=>{
        if(err.error_message.indexOf('Enter a number.') == -1){
          this.$message({
            message: this.$t('new.Search_Error'),
            type: 'warning'
          });
        }else{
          this.$message({
            message: this.$t('new.Task_ID_input_format_error'),
            type: 'warning'
          });
        }
      })
    },
    seeTaskInfo(row){
      this.$router.push({name:'collectionTaskinfo',params:{id:row.task_id}})
    },
    handleSelectionChange(val) {
      let task_ids = []
      val.forEach(item => {
          task_ids.push(item.task_id)
      });
      this.multipleSelection = task_ids;
    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.tableHeight = 45 * (val+8)
      this.getTaskList()
    },
    handleCurrentChange(val) {
      this.formInline.offset = (val - 1) * this.formInline.limit
      this.getTaskList()
    },
    onSubmit(){
      this.formInline.offset = 0
      this.getTaskList()
    },
    openAddTask(){
      this.addTaskProps.dialogVisible = true
    },
    getStartandEndTime(date){
      if(date == null){
        delete this.formInline.start_datetime
        delete this.formInline.end_datetime
      }else{
        this.formInline.start_datetime = date[0]
        this.formInline.end_datetime = date[1]
      }

    },
    addsuccessed(){
      this.getTaskList()
    },
    removeTask(){
      if(this.multipleSelection.length > 0){
          this.$confirm(this.$t('new.deleteTaskMessage'), this.$t('new.Tips'), {
          confirmButtonText: this.$t('new.confirm'),
          cancelButtonText: this.$t('new.Cancel'),
          type: 'warning'
          }).then(() => {
          collection_task_delete({ids:this.multipleSelection}).then(res=>{
              this.$notify({
              title: this.$t('sceanrioBank.success'),
              message: this.$t('new.Deletionsucceeded'),
              type: 'success'
              });
              this.getTaskList()
          })
          }).catch(() => {
          this.$message({
              type: 'info',
              message: this.$t('new.undelete')
          });
          });
      }else{
          this.$notify({
          title: this.$t('cutIn.warning'),
          message:this.$t('new.No_task_is_selected_to_delete'),
          type: 'warning'
          });
      }
    }
  }
}
</script>

<style lang="scss">
#collectionTask{
  padding: 10px;
}
</style>
