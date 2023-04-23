<template>
  <div id="Perception_training">
    <!--感知训练 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('Perception_training.One_key_training')}}</span>
      </div>
      <!-- 新增任务 -->
      <el-button type="primary" @click="openCreateBox" size="mini" style="margin-bottom:10px">
        {{$store.getters.language === 'zh'?'新增调参任务':'Add the release of parameter adjustment task'}}
      </el-button>
      <!-- 列表 -->
      <div>
        <el-table :data="tableData" border style="width: 100%" @selection-change="handleSelectionChange" :header-cell-style="{ background: '#eef1f6', color: '#606266' }">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column prop="computing_task_id" :label="$store.getters.language === 'zh'?'任务ID':'Task ID'" width="80" align="center">
          </el-table-column>
          <el-table-column  :label="$store.getters.language === 'zh'?'任务描述':'Task details'" width="350" align="center">
            <template slot-scope="scope">
              <span> {{$store.getters.language === 'zh'?'算法名称：':'Algorithm name:'}}{{scope.row.base_algorithm_name}}</span><br>
              <!-- <span> {{$store.getters.language === 'zh'?'训练集':'Training set'}}：{{scope.row.training_dataset_name}}</span><br> -->
              <span> {{$store.getters.language === 'zh'?'测试集':'Test set'}}：{{scope.row.test_dataset_name}}</span><br>
              <span> {{$store.getters.language === 'zh'?'参数':'parameter'}}：{{scope.row.parameter_file_path}}</span><br>
              <span> {{$store.getters.language === 'zh'?'提交人：':'Submit by:'}}{{scope.row.submitter_name}}</span><br>
              <span> {{$store.getters.language === 'zh'?'优先级：':'Priority:'}}{{$store.getters.language === 'zh'?scope.row.priority_cn:scope.row.priority}}</span><br>
              <el-link type="primary" @click="downloadJson(scope.row.config_file_path,scope.row.computing_task_id)">{{$store.getters.language === 'zh'?'下载':'download'}}</el-link>
            </template>
          </el-table-column>
          <el-table-column  :label="$store.getters.language === 'zh'?'算法训练':'Algorithm training'"  align="center">
            <template slot-scope="scope" >
              <div class="data" v-if="scope.row.algorithm_training_task.task_status !== 'Created'">
                <div
                  :class="{
                  Exception:(scope.row.algorithm_training_task.task_status=='Exception'),
                  Finished:(scope.row.algorithm_training_task.task_status=='Finished'),
                  Processing:(scope.row.algorithm_training_task.task_status=='Processing')
                  }">
                  {{ ($store.getters.language =='zh')?
                    scope.row.algorithm_training_task.task_status_cn:scope.row.algorithm_training_task.task_status }}
                  {{$t('KPI_management.Takes')}}
                  {{(scope.row.algorithm_training_task)?scope.row.algorithm_training_task.computing_time_s:'' }}s
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ scope.row.algorithm_training_task.start_time }}
                <!-- 算法执行 下载log 异常  -->
                <div v-if="(scope.row.algorithm_training_task.task_status=='Exception')||!(scope.row.data_file_path)">
                  <el-button @click="DownloadLog2(scope.row.algorithm_training_task)" type="text" size="small">
                    <!-- 在线查看 -->
                    {{$t('KPI_management.download')}} log
                  </el-button>
                </div>
              </div>
              <div class="nodata" v-else-if="scope.row.algorithm_training_task.task_status == 'Created'">
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>
            </template>
          </el-table-column>
          <!-- 算法执行 -->
          <el-table-column :label="$t('KPI_management.Algorithm_execution_status')" align="center">
            <template slot-scope="scope">
              <div class="data" v-if="scope.row.algorithm_execute_task.task_status !== 'Created'">
                <div
                  :class="{Exception:(scope.row.algorithm_execute_task.task_status=='Exception'),Finished:(scope.row.algorithm_execute_task.task_status=='Finished'),Processing:(scope.row.algorithm_execute_task.task_status=='Processing')}">
                  {{ ($store.getters.language ==
                  'zh')?scope.row.algorithm_execute_task.task_status_cn:scope.row.algorithm_execute_task.task_status }}
                  {{$t('KPI_management.Takes')}} {{(scope.row.kpi_task)?scope.row.algorithm_execute_task.computing_time_s:'' }}s
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.algorithm_execute_task.create_time)) }}
                <!-- 算法执行 下载log 异常  -->
                <div v-if="(scope.row.algorithm_execute_task.task_status=='Exception')||!(scope.row.data_file_path)">
                  <el-button @click="DownloadLog2(scope.row.algorithm_execute_task)" type="text" size="small">
                    <!-- 在线查看 -->
                    {{$t('KPI_management.download')}} log
                  </el-button>
                </div>
              </div>
              <div class="nodata" v-else-if="scope.row.algorithm_execute_task.task_status == 'Created'">
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>
            </template>
          </el-table-column>
          <!-- kpi -->
          <el-table-column :label="$store.getters.language === 'zh'?'KPI测评状态':'KPI evaluation status'"  align="center">
            <template slot-scope="scope" >
              <div class="data" v-if="scope.row.kpi_task.task_status !== 'Created'">
                <div
                  :class="{Exception:(scope.row.kpi_task.task_status=='Exception'),Finished:(scope.row.kpi_task.task_status=='Finished'),Processing:(scope.row.kpi_task.task_status=='Processing')}">
                  {{ ($store.getters.language == 'en')? scope.row.kpi_task.task_status:scope.row.kpi_task.task_status_cn}} {{ $t('KPI_management.Takes')}}
                  {{((scope.row.kpi_task)&&(scope.row.kpi_task.computing_time_s))?(scope.row.kpi_task.computing_time_s):$t('KPI_management.NoData')
                  }}<span v-if="(scope.row.kpi_task)&&scope.row.kpi_task.computing_time_s">s</span>
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.kpi_task.start_time)) }}
                <!-- kpi测评 下载log 异常  -->
                <div v-if="(scope.row.kpi_task.log_path)">
                  <el-button @click="DownloadLog2(scope.row.kpi_task)" type="text" size="small">
                    {{$t('KPI_management.download')}} Log
                  </el-button>
                </div>
              </div>
              <div class="nodata" v-else-if="scope.row.kpi_task.task_status == 'Created'">
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>
            </template>
          </el-table-column>
          <!-- merge_task -->
          <el-table-column :label="$store.getters.language === 'zh'?'结果汇总':'Results summary'"  align="center">
            <template slot-scope="scope" >
              <div class="data" v-if="scope.row.merge_task.task_status !== 'Created'">
                <div
                  :class="{Exception:(scope.row.merge_task.task_status=='Exception'),Finished:(scope.row.merge_task.task_status=='Finished'),Processing:(scope.row.merge_task.task_status=='Processing')}">
                  {{ ($store.getters.language == 'en')? scope.row.merge_task.task_status:scope.row.merge_task.task_status_cn}} {{ $t('KPI_management.Takes')}}
                  {{((scope.row.merge_task)&&(scope.row.merge_task.computing_time_s))?(scope.row.merge_task.computing_time_s):$t('KPI_management.NoData')
                  }}<span v-if="(scope.row.merge_task)&&scope.row.merge_task.computing_time_s">s</span>
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.merge_task.start_time)) }}
                <!-- kpi测评 下载log 异常  -->
                <div v-if="(scope.row.merge_task.log_path)">
                  <el-button @click="DownloadLog2(scope.row.merge_task)" type="text" size="small">
                    {{$t('KPI_management.download')}} Log
                  </el-button>
                </div>
              </div>
              <div class="nodata" v-else-if="scope.row.merge_task.task_status == 'Created'">
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>
            </template>
          </el-table-column>
          <!-- fixed="right"  -->
          <el-table-column :label="$t('KPI_management.operation')" width="150" align="center">
            <template slot-scope="scope">
              <el-button v-if="(scope.row.task_status=='Created')||(scope.row.task_status=='Processing')" @click="Forced(scope.row)" type="danger" size="mini">{{$store.getters.language === 'zh'?'强制终止':'Forced termination'}}</el-button>
              <div v-else>{{$store.getters.language === 'zh'?'无':'None'}}</div>
            </template>
          </el-table-column>
        </el-table>
        <!-- 页码 -->
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[50]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <createArameterAdjustmentTaskVue :createTask="createTask" @getList="getList" v-if="createTask.dialogVisible" />
  </div>
</template>

<script>
import { obj_List } from '@/api/kpi.js'
import { perception_training_tasks ,kill_task} from '@/api/perception_training.js'
import moment from "moment"; //引入moment时间处理方法
import createArameterAdjustmentTaskVue from '@/components/perceptionTraining/createArameterAdjustmentTask.vue';
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};
export default {
  components:{
    createArameterAdjustmentTaskVue
  },
  data() {
    return {
      currentPage: 1,
      pageSize: 50,
      total: 0,
      createTask: {
        dialogVisible: false
      },
      keyIndicatorsProps:{
        dialogVisible: false
      },
      objListProps:{
        dialogVisible: false
      },
      multipleSelection:[],
      tableData: [
      ]
    }
  },
  created() {
    // 获取算法注册表
    this.getList()
  },
  methods: {
    downloadJson(path,id){
      let jsonPath;
      if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
        jsonPath = process.env.VUE_APP_BASE_API+'/'+path
      }else{
        jsonPath = '/'+path
      }
      
      const a = document.createElement('a')
      fetch(jsonPath).then(res => res.blob()).then(blob => {
        a.href = URL.createObjectURL(blob)
        a.download = `computing_task_id_${id}_config.json`
        document.body.appendChild(a)
        a.click()
      })
    },
    onCopy(e) {  // 复制成功
      this.$message({
        message: this.$t('KPI_management.Copysucceeded'),
        type: 'success'
      })
    },
    onError(e) { // 复制失败
      this.$message({
        message: this.$t('KPI_management.copyfailed'),
        type: 'error'
      })
    },
    // 剪切板
    copyToClip(value) {
      let _this = this
      // 等待数据写入label
      setTimeout(() => {
        _this.$copyText(value).then(function (e) {
          // alert('Copied')
          _this.$message({
            message: this.$t('KPI_management.Copysucceeded'),
            type: 'success'
          });
          console.log(e)
        }, function (e) {
          // alert('Can not copy')
          console.log(e)
        })
      }, 0);
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    //打开结果对比界面
    openResultComparison(type){
      if(this.multipleSelection.length!==0){
        let ids = [],isNull=[]

        this.multipleSelection.forEach(item => {
          if(item.kpi_id == null){
            isNull.push(item.computing_task_id)
          }
          ids.push(item.kpi_id)
        });
        if( isNull.length!== 0){
          this.$confirm(`${this.$t('KPI_management.taskID')} ${isNull} ${this.$t('KPI_management.The_execution_is_not_completed_and_the_results_cannot_be_compared_temporarily')}`, this.$t('KPI_management.Tips'), {
            confirmButtonText: this.$t('KPI_management.confirm'),
            showCancelButton:true,
            type: 'warning'
          })
        }else{
          if(type == 'keyIndicators'){
            this.keyIndicatorsProps.ids = ids
            this.keyIndicatorsProps.dialogVisible = true
          }else{
            obj_List({
              size:50,
              page:1,
              kpi_task_id:ids
            }).then(res=>{
              this.objListProps.ids = ids
              this.objListProps.dut_attrs = res.dut_attrs
              this.objListProps.res = res
              this.objListProps.dialogVisible = true
            }).catch((err=>{
              this.$message({
                message:this.$store.getters.language == 'zh' ?err.error_message_cn||err.error_message:err.error_message,
                type: 'warning'
              });
            }))
          }
        }
      }else{
        this.$confirm(this.$t('KPI_management.No_task_to_compare_is_selected'), this.$t('KPI_management.Tips'), {
          confirmButtonText: this.$t('KPI_management.confirm'),
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    // 创建任务 dialog
    openCreateBox() {
      this.createTask.dialogVisible = true
    },
    // getlist
    getList() {
      let offset = (this.currentPage - 1) * this.pageSize;
      let data={
        offset:offset, //改成offset
        limit:this.pageSize     //改成  limit
      }
      perception_training_tasks(data).then(res => {
        this.total = res.count
        res.results.forEach((item,index)=>{
          if (!item.algorithm_execute_task) {

            item.algorithm_execute_task = {
              unstart:'unstart'
            }
          }
          if (!item.algorithm_training_task) {

            item.algorithm_training_task = {
              unstart:'unstart'
            }
          }
          if (!item.kpi_task) {
            item.kpi_task = {
              unstart:'unstart'
            }
          }
        })
        this.tableData = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getList()
    },

    resetForm(formName) {
      this.$refs[formName].resetFields();
    },

    //打开pdf
    openPdf(row) {
      let report_add = process.env.VUE_APP_BASE_API+'/'+row.report_add
      window.open(report_add, '_blank');
      return
    },
    // bag文件下载
    DownloadFile(row) {
      // pdf文件名
      let name = row.computing_task_id+'.bag'
      let report_add
      if(process.env.VUE_APP_BASE_API == "/site1" || process.env.VUE_APP_BASE_API == "/site2"){
        report_add = process.env.VUE_APP_BASE_API+'/ld_kpi_algorithm_statics' +row.algorithm_result_path
      }else{
        report_add = process.env.VUE_APP_BASE_API+'/ld_kpi_algorithm_statics' +row.algorithm_result_path
      }
      
      const a = document.createElement('a')
      // 这里是将url转成blob地址，
      fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
        a.href = URL.createObjectURL(blob)
        a.download = name || '' // 下载文件的名字
        document.body.appendChild(a)
        a.click()
      })
    },
    // 下载log
    DownloadLog2(row) {
      // log文件名
      let name = row.computing_task_id+'.log'
      let log_url;
      if(process.env.VUE_APP_BASE_API == "/site1" || process.env.VUE_APP_BASE_API == "/site2"){
        log_url = process.env.VUE_APP_BASE_API+'/'+row.log_path
      }else{
        log_url = process.env.VUE_APP_BASE_API+'/'+row.log_path
      }
      
      const a = document.createElement('a')
      // 这里是将url转成blob地址，
      fetch(log_url).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
        a.href = URL.createObjectURL(blob)
        a.download = name || '' // 下载文件的名字
        document.body.appendChild(a)
        a.click()
      })
    },
    // 强制终止
    Forced(row){
      kill_task(row.computing_task_id).then(res => {
        this.$message({
          message: this.$t('KPI_management.Task_exit_successfully'),
          type: 'success'
        });
        this.getList()
      }).catch(err => {
        this.$message({
          message:this.$store.getters.language === 'en'? err.error_message:err.error_message||err.error_message_cn,
          type: 'error'
        });
      })
    },
    time(value, formater = "YYYY-MM-DD HH:mm:ss") {
      if ((new Date(value).getTime())) {
      }else{
        return this.$t('KPI_management.NoData')
        value = new Date()
      }
      return moment(value).format(formater);
    }
  }
}
</script>

<style lang="scss">
#Perception_training {
  width: 100%;
  box-sizing: border-box;
  padding: 5px;
  overflow: auto;
}
.Exception{
  color: red;
}
.Finished{
  color: green;
}
.Processing{
  color: orange;
}

.nodata{
  color:rgb(106, 155, 200)
}
</style>
