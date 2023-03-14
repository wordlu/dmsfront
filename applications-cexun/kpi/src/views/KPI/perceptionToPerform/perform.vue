
              <!-- 子任务显示 -->
              <div>
                <span v-if="scope.row.perception_scene_id">
                  id:{{scope.row.perception_scene_id}}<br />
                </span>
                <span v-if="scope.row.data_file_tags">
                  id:{{scope.row.data_file_tags}}
                </span>
              </div>


              <!-- 父任务显示 使用 kpi_task_count判定为父任务-->
              <div v-if="scope.row.kpi_task_count">
                <el-row>
                  <!-- 算法 集合-->
                  <el-col :span="8">
                    <span>
                      算法:{{scope.row.algorithm_name}}<br />
                      集合:{{scope.row.perception_set_name}}
                    </span>
                  </el-col>
                  <!--2、算法执行 kpi评测  -->
                  <el-col :span="4">
                    <span>
                      <!-- 算法执行 -->
                      算法执行:<span class="red">{{scope.row.algorithm_task_count.exception_count}}</span>/<span
                        class="green">{{scope.row.algorithm_task_count.finished_count}}</span>/<span
                        class="Processing">{{scope.row.algorithm_task_count.processing_count}}</span>/<span
                        class="blue">{{scope.row.algorithm_task_count.created_count}}</span><br />
                      <!-- kpi测评 -->
                      KPI测评:<span class="red">{{scope.row.kpi_task_count.exception_count}}</span>/<span
                        class="green">{{scope.row.kpi_task_count.finished_count}}</span>/<span
                        class="Processing">{{scope.row.kpi_task_count.processing_count}}</span>/<span
                        class="blue">{{scope.row.kpi_task_count.created_count}}</span>
                    </span>
                  </el-col>
                  <!--3 开始时间耗时 -->
                  <el-col :span="8">
                    <div
                      :class="{Exception:(scope.row.task_status=='Exception'),Finished:(scope.row.task_status=='Finished'),Processing:(scope.row.task_status=='Processing')}">
                      {{ ($store.getters.language == 'en')? scope.row.task_status:scope.row.task_status_cn}} 耗时
                      {{(scope.row.computing_time_s)?(scope.row.computing_time_s):'暂无数据' }}<span
                        v-if="scope.row.computing_time_s">s</span>
                    </div>
                    开始时间：{{ time(new Date(scope.row.start_time)) }}
                  </el-col>
                  <!-- 4、强制终止 -->
                  <el-col :span="4">
                    <el-button v-if="(scope.row.task_status=='Created'||scope.row.task_status=='Processing')"
                      @click="Forced(scope.row)" type="danger" size="mini">强制终止</el-button>
                  </el-col>
                </el-row>
              </div>

            </template>
          </el-table-column>
          <!-- 容量 帧数 时长 -->
          <el-table-column label="容量" width="180" align="center">
            <template slot-scope="scope" v-if="scope.row.algorithm_status">
              <span v-if="scope.row.perception_scene_id">
                帧数:{{scope.row.data_file_frame_count}}<br />
              </span>
              <span v-if="scope.row.data_file_tags">
                tags:{{scope.row.data_file_duration_s}}
              </span>
            </template>
          </el-table-column>

          <el-table-column label="文件" align="center">
            <template slot-scope="scope" v-if="scope.row.algorithm_status">
              <span v-if="scope.row.data_file_path">
                GT:{{scope.row.data_file_path}}<br />
              </span>
              <span v-if="scope.row.true_value_file_path">
                DUT:{{scope.row.true_value_file_path}}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="算法执行状态" width="170" align="center">
            <template slot-scope="scope" v-if="scope.row.algorithm_status">
              <div v-if="scope.row.algorithm_status_cn">
                <div
                  :class="{Exception:(scope.row.task_status=='Exception'),Finished:(scope.row.task_status=='Finished'),Processing:(scope.row.task_status=='Processing')}">
                  {{ ($store.getters.language == 'zh')?scope.row.task_status_cn:scope.row.task_status }} 耗时
                  {{scope.row.algorithm_computing_time_s }}s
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
              </div>
            </template>
          </el-table-column>
          <el-table-column label="KPI测评状态" width="170" align="center">
            <template slot-scope="scope" v-if="scope.row.kpi_info">
              <div
                :class="{Exception:(scope.row.kpi_info.status=='Exception'),Finished:(scope.row.kpi_info.status=='Finished'),Processing:(scope.row.kpi_info.status=='Processing')}">
                {{ ($store.getters.language == 'en')? scope.row.kpi_info.task_status
                : (scope.row.kpi_info.status=='Exception' ? "异常"
                : (scope.row.kpi_info.status=='Processing'? "进行中"
                : (scope.row.kpi_info.status=='Finished' ? "完成"
                : scope.row.kpi_info.status))) }} 耗时
                {{(scope.row.kpi_info.computing_time_s)?(scope.row.kpi_info.computing_time_s):'暂无数据' }}<span
                  v-if="scope.row.kpi_info.computing_time_s">s</span>
              </div>
              开始时间：{{ time(new Date(scope.row.kpi_info.start_time)) }}
              <!-- 下载算法结果  已完成 v-if="scope.row.kpi_info.report_add=='Finished'"-->
              <div>
                <el-button v-if="scope.row.kpi_info.report_add&&scope.row.kpi_info.status == 'Finished'"
                  @click="openPdf(scope.row.kpi_info)" type="text" size="small">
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

            </template>
          </el-table-column>
        </el-table>
        <!-- 页码 -->
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[10, 20, 30, 40]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>

      </div>
      <!-- 列表 -->
      <div>
        <el-dialog
          title="创建任务"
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
              </el-select>
            </el-form-item>
            <!--  -->
            <el-form-item label="感知集合" prop="PerceptionCollection">
              <el-select v-model="ruleForm.perception_set_id" style="width:480px">
                <el-option v-for="item in PerceptionCollection_list_Data" :key="item.id" :label="item.set_name" :value="item.id">  </el-option>
              </el-select>
              <!-- <el-input  v-model="ruleForm.PerceptionCollection"></el-input> -->
            </el-form-item>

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
import {  algorithms_list , algorithm_exec_tasks_create , obj_List } from '@/api/kpi.js'
import { perception_set_tasks_list ,perception_set_tasks_sub_tasks,perception_simple_list,perception_set_tasks_create,perception_set_tasks_kill_task} from '@/api/kpi_perception.js' //kpi感知
import moment from "moment"; //引入moment时间处理方法
// moment.locale("zh-cn");
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};

//结果对比-主要指标
import keyIndicatorsVue from '../components/keyIndicators.vue'
//结果对比-物体列表
import objListVue from '../components/objList.vue'

export default {
  components: { keyIndicatorsVue , objListVue },
  data() {
    return {
      PerceptionCollection_list_Data:[],//选中的感知集合
      tableHeight: (window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86) < 400 ? 400 : window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86,
      // tableHeight: window.innerHeight - 195, //表格高度
      currentPage: 1,
      pageSize: 10,
      total: 0,
      createTask: {
        dialogVisible: false
        // dialogVisible: true,
      },
      keyIndicatorsProps: {
        dialogVisible: false
      },
      objListProps: {
        dialogVisible: false
      },
      multipleSelection: [],
      tableData: [

      ],
      Algorithms_list_Data: [],//算法列表
      // 新建任务表单
      ruleForm: {
        algorithm_id: '',//算法id
        PerceptionCollection: '',//感知集合

      },
      //新建任务 规则 1、算法 2、感知集合
      rules: {
        algorithm_id: [
          { required: true, message: '请选择算法名称', trigger: 'change' }
        ],
        perception_set_id: [
          { required: true, message: '请输入感知集合', trigger: 'blur' },
          // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
      }
    }
  },
  created() {
   // 查询所有感知集合KPI算法执行任务
    this.get_perception_set_tasks_list()
  },
  mounted(){
    this.$nextTick(() => {
      this.$refs.singleTable.doLayout();// 解决表格错位
    });
  },
  methods: {
    tableRowClassName({row, rowIndex}) {
      if (row.hasChildren) {
        return 'isparents';
      }else{
        return 'ischildren';
      }
    },
     // 懒加载 针对打开子任务
    load(tree, treeNode, resolve) {
      console.log(tree,'获取kpi算法集合');
      perception_set_tasks_sub_tasks(tree.computing_task_id).then(res=>{
        console.log(res.sub_tasks,'子任务')
        resolve(res.sub_tasks)
      }).catch(err=>{
        console.log(err)
      })
    },
     // 查询所有感知集合KPI算法执行任务
    get_perception_set_tasks_list(){
      // 计算页码
      let data={
        offset:(this.currentPage-1)*(this.pageSize),
        limit:this.pageSize
      }
      // 请求list
      perception_set_tasks_list(data).then(res=>{
        // 查询所有感知集合KPI算法执行任务
        console.log(res,'查询所有感知集合KPI算法执行任务');
        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1
        });
        this.total = res.count
        this.tableData = res.results


      })
    },
    //感知集合列表
    get_perception_simple_list(){
      perception_simple_list().then(res=>{
        // console.log(res);
        // return
        this.PerceptionCollection_list_Data = res.results
      })
    },


    // 合并单元格
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      // console.log('合并单元格');
      if (columnIndex === 3) {
        if(row.hasChildren){
          return [1,5];
        }
      }

    },
    handleSelectionChange(val) {
      if(val.hasChildren){
        return
      }
      this.multipleSelection = val;
    },
    //打开结果对比界面
    openResultComparison(type){
      if(this.multipleSelection.length!==0){
        let ids = [],isNull=[]

        this.multipleSelection.forEach(item => {
          if(item.kpi_info == null||item.kpi_info.kpi_task_id == null){
            isNull.push(item.computing_task_id)
            // isNull.push(item.kpi_info.kpi_task_idkpi_task_id)
          }
          // ids.push(item.kpi_id)
          ids.push(item.kpi_info.kpi_task_id)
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
      this.get_perception_simple_list() //感知集合列表
    },
    // getlist
    getList() {
      this.get_perception_set_tasks_list()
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
    //
    // 新建kpi集合算法
    get_perception_set_tasks_create(){
      perception_set_tasks_create(this.ruleForm).then(res => {
        // console.log(res,'创建');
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
    addAlgorithm_exec_tasks(){

      algorithm_exec_tasks_create(this.ruleForm).then(res => {
        // console.log(res,'创建');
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
      console.log( this.currentPage);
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
          this.get_perception_set_tasks_create()
          // alert('创建')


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
      perception_set_tasks_kill_task(row.computing_task_id).then(res => {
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
.red{
  color: red;
  // background: red;
}
.green{
  color: green;
}
.blue{
  color:rgb(0, 174, 255);
}
html body .isparents .el-table-column--selection label{
    display: none;
}
html body .el-table_1_column_1  .el-checkbox__input {
  // visibility: hidden;
}
</style>
