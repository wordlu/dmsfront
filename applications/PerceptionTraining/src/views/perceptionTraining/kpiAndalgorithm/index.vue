<template>
  <div id="Perception_training">
    <!--感知训练 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('Perception_training.One_key_training')}}</span>
      </div>
      <!-- 新增任务 -->
      <el-button type="primary" @click="openCreateBox" size="mini" style="margin-bottom:10px">
          <!-- {{ $t('KPI_management.CreateTask')}} -->
          {{$store.getters.language === 'zh'?'新建任务':'Add task'}}
      </el-button>
      <!-- <el-button type="primary" size="mini" @click="openResultComparison('keyIndicators')" plain>{{ $t('KPI_management.IndexComparison')}}</el-button>
      <el-button type="primary" size="mini" @click="openResultComparison('objList')" plain>{{ $t('KPI_management.objectsComparison')}}</el-button> -->

      <!-- 列表 -->
      <div>
        <el-table :data="tableData" border style="width: 100%" @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column prop="task_id" :label="$store.getters.language === 'zh'?'任务ID':'Task ID'" width="80" align="center">
          </el-table-column>

          <el-table-column  :label="$store.getters.language === 'zh'?'任务描述':'Task details'" width="180" align="center">
            <template slot-scope="scope">
              <span> {{$store.getters.language === 'zh'?'算法名称：':'Algorithm name:'}}{{scope.row.raw_algorithm_name}}</span><br>
              <span> {{$store.getters.language === 'zh'?'训练集':'Training set'}}：{{scope.row.training_set_name}}</span><br>
              <span> {{$store.getters.language === 'zh'?'参数':'parameter'}}：{{scope.row.args_file_path}}</span><br>
              <span> {{$store.getters.language === 'zh'?'提交人：':'Submit by:'}}{{scope.row.creator_name}}</span><br>
              <span> {{$store.getters.language === 'zh'?'优先级：':'Priority:'}}{{scope.row.priority_cn}}</span><br>

            </template>
          </el-table-column>
          <el-table-column  :label="$store.getters.language === 'zh'?'算法训练':'Algorithm training'"  align="center">
            <template slot-scope="scope" >
              <div class="data" v-if="scope.row.algorithm_training_task.task_id">
                <div
                  :class="{Exception:(scope.row.algorithm_training_task.task_status=='Exception'),Finished:(scope.row.algorithm_training_task.task_status=='Finished'),Processing:(scope.row.algorithm_training_task.task_status=='Processing')}">
                  {{ ($store.getters.language ==
                  'zh')?scope.row.algorithm_training_task.task_status_cn:scope.row.algorithm_training_task.task_status }}
                  {{$t('KPI_management.Takes')}}
                  {{(scope.row.algorithm_training_task)?scope.row.algorithm_training_task.computing_time_s:'' }}s
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.algorithm_training_task.create_time)) }}


                <!-- 算法执行 下载log 异常  -->
                <div v-if="(scope.row.algorithm_training_task.task_status=='Exception')||!(scope.row.data_file_path)">
                  <el-button @click="DownloadLog2(scope.row.algorithm_training_task)" type="text" size="small">
                    <!-- 在线查看 -->
                    <!-- {{ $t('KPI_management.ReadOnline')}} -->
                    {{$t('KPI_management.download')}} log
                  </el-button>
                </div>
              </div>
              <div class="nodata"  v-if="scope.row.algorithm_training_task.unstart">
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>
            </template>
          </el-table-column>
          <!-- 算法执行 -->
          <el-table-column :label="$t('KPI_management.Algorithm_execution_status')" align="center">
            <template slot-scope="scope">
              <div class="data"  v-if="scope.row.algorithm_execute_task.task_id">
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
                    <!-- {{ $t('KPI_management.ReadOnline')}} -->
                    {{$t('KPI_management.download')}} log
                  </el-button>
                </div>
              </div>
              <div class="nodata" v-if="scope.row.algorithm_execute_task.unstart">
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>

            </template>
          </el-table-column>
          <!-- kpi -->
          <el-table-column :label="$store.getters.language === 'zh'?'KPI测评状态':'KPI evaluation status'"  align="center">
            <template slot-scope="scope" >
              <div class="data" v-if="scope.row.kpi_task.task_id">
                <div
                  :class="{Exception:(scope.row.kpi_task.task_status=='Exception'),Finished:(scope.row.kpi_task.task_status=='Finished'),Processing:(scope.row.kpi_task.task_status=='Processing')}">

                  {{ ($store.getters.language == 'en')? scope.row.kpi_task.task_status:scope.row.kpi_task.task_status_cn}} {{ $t('KPI_management.Takes')}}
                  {{((scope.row.kpi_task)&&(scope.row.kpi_task.computing_time_s))?(scope.row.kpi_task.computing_time_s):$t('KPI_management.NoData')
                  }}<span v-if="(scope.row.kpi_task)&&scope.row.kpi_task.computing_time_s">s</span>
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.kpi_task.start_time)) }}
                <!-- kpi测评 下载log 异常  -->
                <div v-if="(scope.row.kpi_task.log_file_address)">
                  <el-button @click="DownloadLog2(scope.row.kpi_task)" type="text" size="small">
                    {{$t('KPI_management.download')}} Log
                  </el-button>
                </div>
              </div>
              <div class="nodata" v-else>
                {{$store.getters.language === 'zh'?'未开始':'Not started'}}
              </div>
            </template>
            <!-- <template v-else>
              {{$t('KPI_management.NoData')}}
            </template> -->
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
          :page-sizes="[10, 20, 30, 40]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
        <!-- @getListRefresh='getList' -->
        <!-- <createTaskPage :createTask="createTask"
        v-if="createTask.dialogVisible" /> -->

        <!-- :before-close="handleClose" -->
        <el-dialog
          :title="$t('KPI_management.CreateTask')"
          :visible.sync="createTask.dialogVisible"
          width="650px"
          :before-close="handleClose"
          >
          <!-- <span></span> -->
          <!-- 表单 -->
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm" style="width: 600px">
            <el-form-item :label="$store.getters.language === 'zh'?'初始算法名称':'Initial algorithm name'" prop="raw_algorithm_id" >
              <el-select v-model="ruleForm.raw_algorithm_id" style="width:480px">
                <el-option v-for="item in Algorithms_list_Data" :key="item.id" :label="item.name_version" :value="item.id">  </el-option>
              </el-select>
            </el-form-item>


            <el-form-item :label="$store.getters.language === 'zh'?'训练集':'Training Set'" prop="training_set_name">
              <el-select v-model="ruleForm.training_set_name" style="width:480px">
                <el-option v-for="item in perception_simple_list_Data" :key="item.id" :label="item.set_name" :value="item.id+'-'+item.set_name">  </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$store.getters.language === 'zh'? '参数地址':'Parameter address'" prop="args_file_path">
              <el-input  v-model="ruleForm.args_file_path"></el-input>
            </el-form-item>
            <el-form-item :label="$store.getters.language === 'zh'?'显卡数量':'Number of graphics cards'" prop="gpu_nums">
              <el-select v-model="ruleForm.gpu_nums" style="width:480px">
                <el-option v-for="item in 20" :key="item" :label="item" :value="item">  </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$store.getters.language === 'zh'?'优先级':'Priority'" prop="priority">
              <el-select v-model="ruleForm.priority" style="width:480px">
                <el-option  :label="$store.getters.language === 'zh'?'低':'Low'" value="Low"></el-option>
                <el-option  :label="$store.getters.language === 'zh'?'中':'Medium'" value="Medium"></el-option>
                <el-option  :label="$store.getters.language === 'zh'?'高':'High'" value="High">  </el-option>
              </el-select>
            </el-form-item>


          </el-form>
          <!-- 表单结束 -->
          <span slot="footer" class="dialog-footer">
            <el-button @click="closeDialog()">{{$t('table.cancel')}}</el-button>
            <el-button type="primary"  @click="submitForm('ruleForm')">{{$t('table.confirm')}}</el-button>
          </span>
        </el-dialog>

      </div>
    </el-card>
    <!-- <keyIndicatorsVue :keyIndicatorsProps="keyIndicatorsProps" v-if="keyIndicatorsProps.dialogVisible"/> -->
    <!-- <objListVue :objListProps="objListProps"  v-if="objListProps.dialogVisible"/> -->
  </div>
</template>

<script>
import { algorithm_exec_tasks , algorithms_list , algorithm_exec_tasks_create  , obj_List } from '@/api/kpi.js'
import { perception_training_tasks ,kill_task ,addperception_training_tasks} from '@/api/perception_training.js'
import { perception_simple_list} from '@/api/kpi_perception.js' //kpi感知
import moment from "moment"; //引入moment时间处理方法
// moment.locale("zh-cn");
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};

//结果对比-主要指标
// import keyIndicatorsVue from '../components/keyIndicators.vue'
// import objListVue from '../components/objList.vue'

export default {
  // components: { keyIndicatorsVue , objListVue },
  data() {
    return {
      // tableHeight: window.innerHeight - 195, //表格高度
      currentPage: 1,
      pageSize: 10,
      total: 0,
      createTask: {
        dialogVisible: false
        // dialogVisible: true,
      },
      keyIndicatorsProps:{
        dialogVisible: false
      },
      objListProps:{
        dialogVisible: false
      },
      multipleSelection:[],
      tableData: [
      ],
      Algorithms_list_Data:[],//算法列表
      perception_simple_list_Data:[],//算法名称列表
      // 新建任务表单
      ruleForm: {
      },
      //新建任务 规则
      rules: {
          raw_algorithm_id: [
            { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
          ],
          training_set_name: [
            { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
          ],
          args_file_path: [
            { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
          ],
          gpu_nums: [
            { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
          ],
          priority: [
            { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
          ],
        }
    }
  },
  created() {
    // 获取算法注册表
    this.getList()
  },
  methods: {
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
              size:10,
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
      this.getAlgorithms_list()//获取算法列表
      this.getPerception_simple_list() //训练集名称
    },
    // getlist
    getList() {

      let offset = (this.currentPage - 1) * this.pageSize;
      let data={
        offset:offset, //改成offset
        limit:this.pageSize     //改成  limit
      }

      perception_training_tasks(data).then(res => {
        // console.log(res,'执行算法');
        // return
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
        console.log(this.tableData,'table');
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取算法列表
    getAlgorithms_list() {
      algorithms_list({limit:0}).then(res => {
        // return
        // this.total = res.count
        this.Algorithms_list_Data = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    getPerception_simple_list(){
      perception_simple_list().then(res => {
        this.perception_simple_list_Data = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    addAlgorithm_exec_tasks(){
      addperception_training_tasks(this.ruleForm).then(res => {
        this.$message({
          message: this.$t('KPI_management.createdSuccessfully'),
          type: 'success'
        });
        this.closeDialog()
        this.getList()
      }).catch(err => {
        let tips =''
        console.log(err,'err');
          if (this.$store.getters.language =='en') {
            tips = err.error_message
          }else{
            tips = err.error_message_cn
          }
        this.$message({
          message: tips,
          type: 'error'
        });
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
    handleClose(done) {
        this.$confirm(this.$t('Labelling.Confirmclosing'))
          .then(_ => {
            done();
            this.closeDialog()

          })
          .catch(_ => {});
    },
    // 提交表单
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 新建任务
          this.addAlgorithm_exec_tasks()
        } else {
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    closeDialog(){
      this.createTask.dialogVisible = false
      this.resetForm('ruleForm')
    },
    //打开pdf
    openPdf(row) {
      let report_add = process.env.VUE_APP_BASE_API+'/'+row.report_add
      window.open(report_add, '_blank');
      return
    },
    // bag文件下载
    DownloadFile(row) {
      // algorithm_result_path
      // pdf文件名
      let name = row.computing_task_id+'.bag'
      // console.log(row);
      // arr = row.algorithm_result_path.split('/');
      //
      let report_add = process.env.VUE_APP_BASE_API+'/ld_kpi_algorithm_statics' +row.algorithm_result_path
      // console.log(process.env.VUE_APP_BASE_API,'process.env.VUE_APP_BASE_API')
      console.log(report_add);
      // window.open(report_add)
      // return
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
      let name = row.task_id+'.log'

      let log_url = process.env.VUE_APP_BASE_API+'/'+row.log_file_address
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
      kill_task(row.task_id).then(res => {
        // console.log(res,'执行算法');
        // return
        // console.log(res);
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
    // // moment将秒转换为时分秒，使用return返回结果，就可以直接在插值表达式中使用这个方法
    // convertSecToHHmmss(sec) {
    //   let currentTime = moment.duration(sec, "seconds");
    //   // 将获取到的下轮间隔秒数转换成时分秒
    //   return moment({
    //     h: currentTime.hours(),
    //     m: currentTime.minutes(),
    //     s: currentTime.seconds(),
    //   }).format("HH:mm:ss");
    // },
    time(value, formater = "YYYY-MM-DD HH:mm:ss") {
      if ((new Date(value).getTime())) {
        // value = new Date()
      }else{
        return this.$t('KPI_management.NoData')
        value = new Date()
      }
      return moment(value).format(formater);
    },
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
