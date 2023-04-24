<template>
    <div id="planInfo">
      <el-card class="box-card">
          <div>
              <el-descriptions class="margin-top" :title="$t('new.collectionPlanInfo')" :column="2" style="width:800px;margin-bottom:10px" size="small" border>
                  <el-descriptions-item>
                  <template slot="label">
                      <!-- 计划ID -->
                      {{$t('new.planId')}}
                  </template>
                  {{ rowInfo.plan_id }}
                  </el-descriptions-item>
                  <el-descriptions-item>
                  <template slot="label">
                      <!-- 创建日期 -->
                      {{$t('new.createDate')}}
                  </template>
                  {{ rowInfo.create_datetime }}
                  </el-descriptions-item>
                  <el-descriptions-item>
                  <template slot="label">
                      <!-- 计划名称 -->
                      {{$t('new.name')}}
                  </template>
                  <span v-if="!updateStatus">
                      {{ rowInfo.plan_desc }}
                  </span>
                  <span v-else>
                      <el-input v-model.trim="ruleForm.plan_desc" size="mini"></el-input>
                  </span>
                  </el-descriptions-item>
                  <el-descriptions-item>
                  <template slot="label">
                      <!-- 创建人 -->
                      {{$t('new.caretePerson')}}
                  </template>
                  {{ rowInfo.creator }}
                  </el-descriptions-item>
              </el-descriptions>

              <el-button type="primary" v-if="!updateStatus" size="mini" @click="Toupdate">
              <!-- 修改 -->
              {{$t('taskmanagementList.revise')}}
              </el-button>
              <el-button type="success" v-else size="mini" @click="updatePlan">{{$t('new.save')}}</el-button>
              <el-button type="danger" v-if="updateStatus" size="mini" @click="cancelUpdate">{{$t('new.CancelSave')}}</el-button>
              <el-button type="danger" @click="deletePlan" size="mini">{{$t('new.DeletePlan')}}</el-button>
          </div>
      </el-card>
      <el-card class="box-card" style="margin-top:10px">
          <div slot="header" class="clearfix">
              <span>{{$t('route.collectionTask')}}</span>
              <el-button type="success" size="mini" @click="addNewTask" plain style="margin-left:50px">{{$t('new.addTask')}}</el-button>
              <el-button type="danger" @click="deleteTasks" size="mini">{{$t('new.DeleteTask')}}</el-button>
          </div>
          <div>
              <el-table
                  ref="multipleTable"
                  :data="tableData"
                  border
                  tooltip-effect="dark"
                  style="width: 100%"
                  :height="tableHeight"
                  :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
                  @selection-change="handleSelectionChange">
                  <el-table-column
                      type="selection"
                      width="55">
                  </el-table-column>
                  <el-table-column
                  :label="$t('new.task_id')"
                  width="180">
                  <template slot-scope="scope">
                      <el-button type="text" @click="$router.push({name:'collectionTaskinfo',params:{id:scope.row.task_id}})" size="mini">{{scope.row.task_id}}</el-button>
                  </template>
                  </el-table-column>
                  <!-- 任务名称 -->
                  <el-table-column
                  prop="task_desc"
                  :label="$t('new.task_name')"
                  width="180">
                  </el-table-column>
                  <el-table-column
                  prop="vehicle_model"
                   :label="$t('new.vehicle_id')"
                  width="180">
                  </el-table-column>
                  <el-table-column
                  prop="name_user_def"
                   :label="$t('new.device_combination_id')"
                  width="180">
                  </el-table-column>
                  <el-table-column
                  prop="driver_name"
                   :label="$t('new.driver_id')"
                  width="180">
                  </el-table-column>
                  <el-table-column
                  prop="recorder_name"
                   :label="$t('new.TaggingUser')"
                  width="180">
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
  import { collection_plan_update , collection_plan , collection_task , collection_task_delete,collection_plan_delete } from '@/api/collection.js'
  import addTaskDom from '../collectionTask/addTask.vue'
  import { NullableTypeAnnotation } from '@babel/generator/lib/node/parentheses'
  export default {
      components:{ addTaskDom },
      data(){
          return{
              rowInfo:{},
              ruleForm:{
                  plan_desc:null
              },
              formInline:{
                  plan_id:JSON.parse(this.$Base64.decode(this.$route.params.id)).plan_id,
                  limit: 50,
                  offset: 0
              },
              updateStatus:false,
              total:0,
              tableData: [],
              multipleSelection: [],
              currentPage: 0,
              tableHeight:44.1 * 16,
              addPlanProps:{
                  dialogVisible:false
              },
              addTaskParams:{

              },
              addTaskProps:{
                  dialogVisible: false
              }
          }
      },
      created(){
          this.getPlanInfo()
          this.getTaskList()
      },
      methods:{
          getPlanInfo(){
              this.$api['findItem']('collect_plan',JSON.parse(this.$Base64.decode(this.$route.params.id)).plan_id).then(res=>{
                  this.rowInfo = res.attributes
                  this.ruleForm.plan_desc = this.rowInfo.plan_desc
              })
              // collection_plan({plan_id:JSON.parse(this.$Base64.decode(this.$route.params.id)).plan_id}).then(res=>{
              //     this.rowInfo = res.results[0]
              //     this.ruleForm.plan_desc = this.rowInfo.plan_desc
              // })
          },
          getTaskList(){
              collection_task(this.formInline).then(res=>{
                  this.tableData = res.results
                  this.total = res.total
              })
          },
          Toupdate(){
              this.updateStatus = true
          },
          deletePlan(){
              this.$confirm(this.$t('new.deletePlanMessage'), this.$t('new.Tips'), {
                  confirmButtonText: this.$t('new.confirm'),
                  cancelButtonText: this.$t('new.Cancel'),
                  type: 'warning'
              }).then(() => {
                  collection_plan_delete({ids:[this.rowInfo.plan_id]}).then(res=>{
                      this.$notify({
                      title: this.$t('sceanrioBank.success'),
                      message: this.$t('new.Deletionsucceeded'),
                      type: 'success'
                      });
                      this.closeSelectedTag()
                      this.$router.push('/dataCollectionManage/collectionPlan')
                  })
              }).catch(() => {
                  this.$message({
                      type: 'info',
                      message: this.$t('new.undelete')
                  });
              });
          },
          closeSelectedTag(view) {
              this.$store.dispatch('tagsView/delView', this.$route).then(({ visitedViews }) => {})
          },
          updatePlan(){
              if(this.ruleForm.plan_desc==null || this.ruleForm.plan_desc == ''  || this.ruleForm.plan_desc.length == 0){
                  this.$message({
                      message: this.$t('new.Name_cannot_be_empty'),
                      type: 'warning'
                  });
              }else{
                  collection_plan_update(this.rowInfo.plan_id,this.ruleForm).then(res=>{
                      this.$message({
                          message: this.$t('new.savesuccessful'),
                          type: 'success'
                      });
                      this.updateStatus = false
                      this.getPlanInfo()
                  }).catch((err)=>{
                      this.$notify({
                      title: this.$t('cutIn.warning'),
                      message: err.error_message=='trip_name This field may not be blank.'?
                      this.$t('new.Name_cannot_be_empty'):err.error_message.indexOf('already exists') !== -1?
                      this.$t('new.Duplicatename'):err.error_message,
                      type: 'warning'
                      });
                  })
              }
          },
          cancelUpdate(){
              this.updateStatus = false
              this.ruleForm.plan_desc = this.rowInfo.plan_desc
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
              this.tableHeight = 45 * (val+1)
              this.getTaskList()
          },
          handleCurrentChange(val) {
              this.formInline.offset = (val - 1) * this.formInline.limit
              this.getTaskList()
          },
          deleteTasks(){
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
                  message: this.$t('new.No_task_is_selected_to_delete'),
                  type: 'warning'
                  });
              }
          },
          addNewTask(){
              this.addTaskProps.dialogVisible = true
              this.addTaskProps.plan_id = JSON.parse(this.$Base64.decode(this.$route.params.id)).plan_id
          },
          addsuccessed(){
              this.getTaskList()
          }
      }
  }
  </script>

  <style lang="">

  </style>
