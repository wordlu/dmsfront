<template>
  <div id="kpiAndalgorithm">
    <!-- kpi及算法 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>执行算法和KPI</span>
      </div>
      <!-- 新增任务 -->
      <el-button type="primary" @click="openCreateBox" size="mini" style="margin-bottom:10px">
          <!-- {{ $t('KPI_management.addTask')}} -->
          创建任务
      </el-button>
      <el-button type="primary" size="mini" @click="openResultComparison('keyIndicators')" plain>结果对比-主要指标</el-button>
      <el-button type="primary" size="mini" @click="openResultComparison('objList')" plain>结果对比-物体列表</el-button>

      <!-- 列表 -->
      <div>
        <el-table :data="tableData" border style="width: 100%" @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column prop="computing_task_id" label="任务ID" width="80" align="center">
          </el-table-column>
          <el-table-column prop="algorithm_name" label="算法名称" width="180" align="center">
          </el-table-column>
          <el-table-column prop="data_file_path" label="数据文件地址" width="200" align="center">
            <template slot-scope="scope">
              {{scope.row.data_file_path}} <a v-if='scope.row.data_file_path' v-clipboard:copy="scope.row.data_file_path" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
            </template>
          </el-table-column>
          <el-table-column prop="true_value_file_path" label="真值文件地址" align="center">
            <template slot-scope="scope">
              {{scope.row.true_value_file_path}} <a v-clipboard:copy="scope.row.true_value_file_path" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
            </template>
          </el-table-column>
          <el-table-column label="算法执行状态" width="170" align="center">
            <template slot-scope="scope">
              <div :class="{Exception:(scope.row.algorithm_status=='Exception'),Finished:(scope.row.algorithm_status=='Finished'),Processing:(scope.row.algorithm_status=='Processing')}">
                {{ ($store.getters.language == 'zh')?scope.row.algorithm_status_cn:scope.row.algorithm_status }} 耗时 {{scope.row.algorithm_computing_time_s }}s
              </div>
              开始时间：{{ time(new Date(scope.row.algorithm_start_time)) }}

              <!-- 下载算法结果  已完成-->
              <div v-if="scope.row.algorithm_status=='Finished'">

                <!-- 下载算法文件 -->
                <el-button @click="DownloadFile(scope.row)" type="text" size="small">
                  <!-- 在线查看 -->
                  <!-- {{ $t('KPI_management.ReadOnline')}} -->
                  下载算法结果.bag
                </el-button>
              </div>
              <!-- 算法执行 下载log 异常  -->
              <div v-if="(scope.row.algorithm_status=='Exception')||!(scope.row.data_file_path)">
                <el-button @click="DownloadLog(scope.row)" type="text" size="small">
                  <!-- 在线查看 -->
                  <!-- {{ $t('KPI_management.ReadOnline')}} -->
                  下载log
                </el-button>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="KPI测评状态" width="170" align="center">
            <template slot-scope="scope" v-if="scope.row.kpi_info">
              <div :class="{Exception:(scope.row.kpi_info.status=='Exception'),Finished:(scope.row.kpi_info.status=='Finished'),Processing:(scope.row.kpi_info.status=='Processing')}">
                {{ ($store.getters.language == 'en')? scope.row.kpi_info.task_status
                : (scope.row.kpi_info.status=='Exception' ? "异常"
                : (scope.row.kpi_info.status=='Processing'? "进行中"
                : (scope.row.kpi_info.status=='Finished' ? "完成"
                : scope.row.kpi_info.status))) }} 耗时 {{(scope.row.kpi_info.computing_time_s)?(scope.row.kpi_info.computing_time_s):'暂无数据' }}<span v-if="scope.row.kpi_info.computing_time_s">s</span>
              </div>
              开始时间：{{ time(new Date(scope.row.kpi_info.start_time))   }}
              <!-- 下载算法结果  已完成 v-if="scope.row.kpi_info.report_add=='Finished'"-->
              <div >
                <el-button v-if="scope.row.kpi_info.report_add&&scope.row.kpi_info.status == 'Finished'"  @click="openPdf(scope.row.kpi_info)" type="text" size="small">
                  <!-- 在线查看 -->
                  <!-- {{ $t('KPI_management.ReadOnline')}} -->
                  查看kpi结果.pdf
                </el-button>
              </div>
              <!-- kpi测评 下载log 异常  -->
              <div v-if="(scope.row.kpi_info.status=='Exception')||!(scope.row.kpi_info.report_add)">
                <!-- 下载log -->
                <el-button @click="DownloadLog2(scope.row.kpi_info)" type="text" size="small">
                  <!-- 在线查看 -->
                  <!-- {{ $t('KPI_management.ReadOnline')}} -->
                  下载log
                </el-button>
              </div>
              <div></div>
            </template>
            <template v-else>
              暂无数据
            </template>
          </el-table-column>
          <!-- fixed="right"  -->
          <el-table-column label="操作" width="150" align="center">
            <template slot-scope="scope">
              <el-button v-if="(scope.row.task_status=='Created'||scope.row.task_status=='Processing')" @click="Forced(scope.row)" type="danger" size="mini">强制终止</el-button>
              <span v-else>无</span>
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
          title="新建任务"
          :visible.sync="createTask.dialogVisible"
          width="650px"
          :before-close="handleClose"
          >
          <!-- <span></span> -->
          <!-- 表单 -->
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm" style="width: 600px">
            <el-form-item label="算法名称" prop="algorithm_id" >
              <el-select v-model="ruleForm.algorithm_id" style="width:480px">
                <el-option v-for="item in Algorithms_list_Data" :key="item.id" :label="item.name_version" :value="item.id">  </el-option>

                <!-- <el-option label="区域一" value="shanghai"></el-option>
                <el-option label="区域二" value="beijing"></el-option>  -->
              </el-select>
            </el-form-item>
            <el-form-item label="数据文件地址" prop="data_file_path">
              <el-input  v-model="ruleForm.data_file_path"></el-input>
            </el-form-item>
            <el-form-item label="真值文件地址" prop="true_value_file_path">
              <el-input v-model="ruleForm.true_value_file_path"></el-input>
            </el-form-item>

            <!-- <el-form-item>
              <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item> -->
          </el-form>
          <!-- 表单结束 -->


          <span slot="footer" class="dialog-footer">
            <el-button @click="closeDialog()">取 消</el-button>
            <el-button type="primary"  @click="submitForm('ruleForm')">确 定</el-button>
          </span>
        </el-dialog>

      </div>
    </el-card>
    <keyIndicatorsVue :keyIndicatorsProps="keyIndicatorsProps" v-if="keyIndicatorsProps.dialogVisible"/>
    <objListVue :objListProps="objListProps"  v-if="objListProps.dialogVisible"/>
  </div>
</template>

<script>
import { algorithm_exec_tasks , algorithms_list , algorithm_exec_tasks_create , algorithm_exec_tasks_kill_task , obj_List } from '@/api/kpi.js'
import moment from "moment"; //引入moment时间处理方法
// moment.locale("zh-cn");
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};

//结果对比-主要指标
import keyIndicatorsVue from '../components/keyIndicators.vue'
import objListVue from '../components/objList.vue'

export default {
  components: { keyIndicatorsVue , objListVue },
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
        // {
        // "computing_task_id": '计算任务ID',
        // "algorithm_name": "算法名称",
        // "data_file_path": "数据文件地址",
        // "true_value_file_path": "真值文件地址",
        // "task_status": "算法执行状态英文",
        // "task_status_cn": "算法执行状态中文",
        // "kpi_id":'kpi任务ID' ,
        // "algorithm_status": "算法执行状态en",
        // "algorithm_status_cn": "算法执行状态cn",
        // "algorithm_computing_time_s": '算法执行时长',
        // "algorithm_start_time": "算法开始执行时间",
        // "algorithm_result_path": "算法执行结果文件路径",
        // "algorithm_log_path": "算法执行日志路径"
        // }
      ],
      Algorithms_list_Data:[],//算法列表
      // 新建任务表单
      ruleForm: {
        algorithm_id: '',//算法id
        data_file_path:'',
        true_value_file_path:''
      },
      //新建任务 规则
      rules: {
          algorithm_id: [
            { required: true, message: '请选择算法名称', trigger: 'change' }
          ],
          data_file_path: [
            { required: true, message: '请输入文件地址', trigger: 'blur' },
            // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
          ],
          true_value_file_path: [
            { required: true, message: '请输入文件地址', trigger: 'blur' },
            // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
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
        message: '复制成功！',
        type: 'success'
      })
    },
    onError(e) { // 复制失败
      this.$message({
        message: '复制失败！',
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
            message: '复制成功',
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
          this.$confirm(`任务id ${isNull} 未执行完毕，暂时不能进行结果对比`, '提示', {
            confirmButtonText: '确定',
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
                message: err.error_message,
                type: 'warning'
              });
            }))
          }
        }
      }else{
        this.$confirm('未选择需要对比的任务', '提示', {
          confirmButtonText: '确定',
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    // 创建任务 dialog
    openCreateBox() {
      this.createTask.dialogVisible = true
      this.getAlgorithms_list()//获取算法列表
    },
    // getlist
    getList() {

      let offset = (this.currentPage - 1) * this.pageSize;
      let data={
        offset:offset, //改成offset
        limit:this.pageSize     //改成  limit
      }
      algorithm_exec_tasks(data).then(res => {
        // console.log(res,'执行算法');
        // return
        this.total = res.count
        this.tableData = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取算法列表
    getAlgorithms_list() {
      algorithms_list().then(res => {
        console.log(res,'算法列表');
        // return
        // this.total = res.count
        this.Algorithms_list_Data = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    addAlgorithm_exec_tasks(){

      algorithm_exec_tasks_create(this.ruleForm).then(res => {
        console.log(res,'创建');
        // return
        // this.total = res.count
        // this.Algorithms_list_Data = res.results
        this.$message({
          message: '创建成功',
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
      console.log(`每页 ${val} 条`);
      this.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.currentPage = val
      this.getList()
    },
    handleClose(done) {
        this.$confirm('确认关闭？')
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
          // console.log('error submit!!');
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
    // 算法执行 下载log
    DownloadLog(row) {
      // algorithm_result_path
      // 文件名
      let name = row.computing_task_id+'.log'
      console.log(row);
      // arr = row.algorithm_result_path.split('/');

      let report_add = process.env.VUE_APP_BASE_API+'/ld_kpi_algorithm_statics' +row.algorithm_log_path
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
    // kpi评测 下载log
    DownloadLog2(row) {
      // log文件名
      let name = row.kpi_task_id+'.log'

      let log_url = process.env.VUE_APP_BASE_API+'/'+row.log_add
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
      console.log(row,'强制终止');
      algorithm_exec_tasks_kill_task(row.computing_task_id).then(res => {
        // console.log(res,'执行算法');
        // return
        // console.log(res);
        this.$message({
          message: '任务终止成功',
          type: 'success'
        });
        this.getList()

      }).catch(err => {
        console.log(err)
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
        return '暂无数据'
        value = new Date()
      }
      return moment(value).format(formater);
    },
  }
}
</script>

<style lang="scss">
#kpiAndalgorithm {
  width: 100%;
  height: calc(100vh - 90px);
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


</style>
