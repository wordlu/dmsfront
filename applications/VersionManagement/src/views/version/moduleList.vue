<template>
  <!-- 模块列表页 -->
  <div id="sceneMining">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        <el-row>
          <!-- 应用名 -->
          <el-col :span="12">
            <div class="demo-input-suffix">
              应用名：
              <el-input  size="mini"
                placeholder="请输入应用名"
                prefix-icon="el-icon-search"
                v-model="formInline.app_name">
              </el-input>
            </div>
          </el-col>
          <!-- 模块名 -->
          <el-col :span="12">
            <div class="demo-input-suffix">
              模块名：
              <el-input size="mini"
                placeholder="请输入应模块名"
                prefix-icon="el-icon-search"
                v-model="formInline.module_name">
              </el-input>
            </div>
          </el-col>
        </el-row>
      <el-button type="primary" size="mini" @click="getList()" style="margin-bottom:10px">
          查询
      </el-button>
        <!-- {{$t('sceanrioBank.presearch')}}: -->
        <!-- <el-button @click="xxx">xxx</el-button> -->
      </div>
    </el-card>
    <el-card class="box-card">
      <div slot="header">
        应用模块列表
      </div>
      <el-row style="padding:10px">
        <el-button size="mini" type="success" @click="createTask.dialogVisible=true">新增</el-button>
        <el-button size="mini" type="danger"  @click="open()">删除</el-button>
        <el-button size="mini" type="primary" @click="copy()" plain>复制</el-button>
        <el-button size="mini" type="primary" @click="handAddModulesToProject()" plain>添加到项目</el-button>
      </el-row>

      <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" border  style="width: 100%" :cell-class-name="delLine"
        @selection-change="handleSelectionChange">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55" :selectable="isDisabled">
        </el-table-column>

        <el-table-column label="应用名" width="120">
          <template slot-scope="scope">{{ scope.row.app_name }}</template>
        </el-table-column>

        <el-table-column prop="occasions" label="适用场所" width="120">
        </el-table-column>

        <el-table-column  label="模块名">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.module_name }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="module_version" label="版本号" width="120">
        </el-table-column>
        <el-table-column prop="package_size_byte" label="安装包大小" width="120">
          <template slot-scope="scope">
            {{filesize(scope.row.package_size_byte)}}
          </template>
        </el-table-column>
        <el-table-column prop="setup_type" label="安装类型" width="120">
        </el-table-column>
        <el-table-column prop="tech_leader" label="开发负责人" width="120">
        </el-table-column>
        <el-table-column prop="root_dir" label="版本根目录" >
        </el-table-column>
        <el-table-column prop="description" label="描述">
        </el-table-column>
        <el-table-column label="操作"  width="80">
          <template slot-scope="scope">
            <el-button  v-if="scope.row.is_deleted" size="mini" @click="handleRecover(scope.row)">恢复</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
				@size-change="handleSizeChange"
				@current-change="handleCurrentChange"
				:current-page="currentPage"
				:page-size="10"
				layout="total, sizes, prev, pager, next, jumper"
				:total="total">
			</el-pagination>
    </el-card>
    <!-- 新建模块dialog -->
    <el-dialog title="新建模块" :visible.sync="createTask.dialogVisible" width="650px" :before-close="handleClose">
      <!-- <span></span> -->
      <!-- 表单 -->
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        style="width: 600px">
        <el-form-item label="应用名" prop="app_name">
          <el-select v-model="ruleForm.app_name" style="width:480px">
            <el-option label="DMS" value="DMS"> </el-option>
            <el-option label="Editor" value="Editor"> </el-option>
            <el-option label="Recorder" value="Recorder"> </el-option>
            <el-option label="ALT" value="ALT"> </el-option>
            <el-option label="Calibrator" value="Calibrator"> </el-option>
            <el-option label="TaggingTool" value="TaggingTool"> </el-option>

          </el-select>
        </el-form-item>
        <!--  -->
        <el-form-item label="适合场合" prop="occasions">
          <el-select v-model="ruleForm.occasions" style="width:480px">
            <el-option label="通用" value="通用"> </el-option>
            <el-option label="亮道场端" value="亮道场端"> </el-option>
            <el-option label="亮道路端" value="亮道路端"> </el-option>
            <el-option label="客户定制" value="客户定制"> </el-option>
          </el-select>
          <!-- <el-input  v-model="ruleForm.PerceptionCollection"></el-input> -->
        </el-form-item>

        <el-form-item label="模块名" prop="module_name">
          <el-input v-model="ruleForm.module_name"></el-input>
        </el-form-item>
        <el-form-item label="版本号" prop="module_version">
          <el-input v-model="ruleForm.module_version"></el-input>
        </el-form-item>
        <el-form-item label="开发负责人" prop="tech_leader">
          <el-input v-model="ruleForm.tech_leader"></el-input>
        </el-form-item>
        <el-form-item label="安装类型" prop="setup_type">
          <el-select v-model="ruleForm.setup_type" style="width:480px">
            <el-option label="Docker" value="Docker"> </el-option>
            <el-option label="自动安装" value="自动安装"> </el-option>
            <el-option label="手动拷贝" value="手动拷贝"> </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="发布时间" prop="publish_time">
          <el-date-picker v-model="ruleForm.publish_time" type="datetime" placeholder="选择日期时间" align="right"
            :picker-options="pickerOptions" format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="版本根目录" prop="root_dir">
          <el-input v-model="ruleForm.root_dir"></el-input>
        </el-form-item>
        <el-form-item label="版本描述" prop="description">
          <el-input v-model="ruleForm.description"></el-input>
        </el-form-item>

      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeDialog('ruleForm')">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 添加模块到项目 -->
    <el-dialog title="添加到项目" :visible.sync="createTask.addVisible" width="650px" :before-close="handleClose">
      <!-- <span></span> -->
      <!-- 表单 -->
      <el-form :model="ruleForm" :rules="rules2" ref="ruleForm2" label-width="120px" class="demo-ruleForm"
        style="width: 600px">
        <el-form-item label="项目名称" prop="project_id">
          <el-select v-model="ruleForm2.project_id" style="width:480px">
            <el-option v-for="item in projectList" :label="(item.project_name+item.project_version)" :value="item.id" :key="item.id">{{item.project_name}}<span v-if="item.project_version">-</span>{{item.project_version?item.project_version:''}}</el-option>
          </el-select>
        </el-form-item>
        <span>注：程序会自动去除重复添加的模块</span>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeDialog('ruleForm2')">取 消</el-button>
        <el-button type="primary" @click="submitForm2('ruleForm2')">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 复制模块版本输入 -->
    <el-dialog title="输入模块版本" :visible.sync="createTask.copyModuleVersionVisible" width="650px" :before-close="handleClose">
      <!-- 表单 -->
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        style="width: 600px">
        <el-form-item label="新版本号" prop="description">
          <el-input v-model="copyModulesVersionValue"></el-input>
        </el-form-item>
        <span>注 1：复制后，所有新模块的“版本号”和“根目录的版本字段”都将被设置为您新录入的版本。<br />
          注 2：版本号不能和已经存在的模块版本号重复。
        </span>

      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="handCloseCopyvValueInpt()">取 消</el-button>
        <el-button type="primary" @click="copyModule()">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { moduleslist,addModules,delModules , copyModules ,getProjectList_simple,addModulesToProject,recoverModules} from '@/api/version_api'
// import createdPretreatmentTask from './createdPretreatmentTask/index'
export default {
  // components:{ createdPretreatmentTask },
  data() {
    return {
      tableData:[],
			pagesize:[50],
      total:0,
			tableHeight: window.innerHeight * 0.85,
			currentPage:1,
			size:10,
      formInline:{
        limit:50,
        offset:0,
      },
      multipleSelection: [],
      projectList:[],//项目列表
      // 新增模块
      createTask:{
        dialogVisible:false,//新建
        addVisible:false,//模块添加到项目
        copyModuleVersionVisible:false,//模块复制添加版本

      },
      ruleForm:{
        app_name:'',
        occasions:'通用',
        module_name:'',
        module_version:'',

        setup_type:'',
        tech_leader:'',
        publish_time:'',
      },
      rules: {
        app_name: [
          { required: true, message: '请选择应用', trigger: 'change' }
        ],
        occasions: [
          { required: true, message: '请选择使用场合', trigger: 'blur' },
          // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        module_name: [
          { required: true, message: this.$store.getters.language === 'zh'?'请输入文件地址':'Please enter the file address', trigger: 'blur' },
          // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        module_version: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        setup_type: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        tech_leader: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        publish_time: [
          { required: true, message: '请选择', trigger: 'change' }
        ],

      },
      ruleForm2:{
        project_id:'',//项目id
        // module_id:''
      },
      rules2: {
        project_name: [
          { required: true, message: '请选择应用', trigger: 'change' }
        ],
      },
      pickerOptions: {
        shortcuts: [{
          text: '今天',
          onClick(picker) {
            picker.$emit('pick', new Date());
          }
        }, {
          text: '昨天',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24);
            picker.$emit('pick', date);
          }
        }, {
          text: '一周前',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', date);
          }
        }]
      },
      copyModulesVersionValue:''//复制模块输入版本
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  watch: {

  },
  created() {
    this.getList()
  },
  mounted() {

  },
  methods: {
    isDisabled(row){
      if(row.is_deleted){
        return 0;
      }
      return 1;
    },
    // 删除线
    delLine ({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 10&&columnIndex>=1&&row.is_deleted) {
        return 'del_line'
      }
      // if (!row.comment_status && column.id !== 'el-table_1_column_5')  return 'del_line'
    },
    handleRecover(row){
      console.log('恢复');
      recoverModules({ id:row.id }).then(res => {
        // 刷新列表页
        this.$message({
          // message: res.message,
          message: '恢复成功',
          type: 'success'
        });
        // this.createTask.dialogVisible = false;
        this.getList()
      }).catch(err => {
        // 刷新列表页
        this.$message({
          message: err.message,
          type: 'error'
        });
        console.log(err);
        this.getList()
      });
    },
    // 跳转到详情页
    goDetail(row){
      this.$router.push({name:'detail',params: {id:row.id}})
    },
     // 添加模块
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          addModules(this.ruleForm)
            .then(res => {
              this.$message({
                message: res.message_cn,
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;
              this.getList()
              this.closeDialog('ruleForm')
            })
            .catch(err => {
              this.$message({
                message: err.message_cn,
                type: 'error'
              });
              console.log(err);
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 模块添加到项目
    submitForm2(formName) {
      if (this.multipleSelection.length<1) {
        this.$message('请选择模块');
        return
      }
      if (!this.ruleForm2.project_id) {
        this.$message('项目id不存在，请选择项目');
        return
      }
      let module_id_list = []
      this.multipleSelection.forEach(item => {
        module_id_list.push(item.id)
      });
      // this.ruleForm2.module_id =  JSON.stringify(module_id_list)
      this.ruleForm2.module_id =  module_id_list
      this.$refs[formName].validate(valid => {
        if (valid) {
          addModulesToProject(this.ruleForm2)
            .then(res => {
              this.$message({
                message: '添加成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.addVisible = false;
              this.getList()
              this.closeDialog('ruleForm2')
            })
            .catch(err => {
              console.log(err);
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 删除确认
    open() {
      if (!this.multipleSelection.length) {
        this.$message('必须选中模块才能继续');
        return
      }
      this.$confirm('是否确认继删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        //删除
        this.del()
      }).catch(() => {
        this.$message({
          type: 'info',
           message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
        });
      });
    },
    // 删除模块
    del(){

      let checkList =[]
      this.multipleSelection.forEach(item => {
        checkList.push(item.id)
      });
      // 删除
      delModules({ module_ids: checkList.join(',') }).then(res => {
        // 刷新列表页
        this.$message({
          // 接口未返回message
          message:'删除成功',
          type: 'success'
        });
        // this.createTask.dialogVisible = false;
        this.getList()
      }).catch(err => {
        // 刷新列表页
        this.$message({
          message: err.message,
          type: 'error'
        });
        console.log(err);
        this.getList()
      });
    },
    // 复制模块
    copy(){
      if (!this.multipleSelection.length) {
        this.$message('必须选中模块才能继续');
        return
      }
      // 弹出输入框 输入框确认进行复制
      this.createTask.copyModuleVersionVisible = true


    },
    // 复制模块
    copyModule(){
      let checkList =[]
      this.multipleSelection.forEach(item => {
        checkList.push(item.id)
      });

      copyModules({ module_ids: checkList.map(String), version:this.copyModulesVersionValue}).then(res => {
        // 刷新列表页
        this.$message({
          message: res.message_cn,
          type: 'success'
        });

        // this.createTask.dialogVisible = false;
        this.getList()
        this.handCloseCopyvValueInpt()
      }).catch(err => {
        // 刷新列表页
        this.$message({
          message: err.message,
          type: 'error'
        });
        console.log(err);
        this.getList()
      });
    },
    handCloseCopyvValueInpt(){
      this.createTask.copyModuleVersionVisible = false
      this.copyModulesVersionValue = ''

    },
    // 添加模块到项目
    handAddModulesToProject(){
      if (!this.multipleSelection.length) {
        this.$message('必须选中模块才能继续');
        return
      }
      this.createTask.addVisible = true;
      // 1.获取列表 用于显示添加的列表
      getProjectList_simple().then(res=>{
        console.log(res.result,'列表');
        this.projectList = []
        res.result.forEach((item,index)=>{


          if (!item.is_deleted) {

            if (!item.project_version) {
              item.project_version = ''
            }
            this.projectList.push(item)
          }

        })
        // this.projectList = res.result
      })

    },
    closeDialog(ruleForm){
      this.createTask.dialogVisible = false

      this.createTask.addVisible = false

      this.resetForm(ruleForm)


    },
    handleClose(done) {
      this.createTask.dialogVisible = false
      this.createTask.addVisible = false
      this.resetForm('ruleForm')
    },
    handleClose2(done) {
      this.createTask.dialogVisible = false
      this.createTask.addVisible = false
      this.resetForm('ruleForm2')
    },
    // 列表
    getList() {
      moduleslist(this.formInline).then(res => {
        console.log(res, 'moduleslist');
        this.total=res.total
        this.tableData = res.result
      })
    },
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
    // 初始化
    handleSizeChange(val) {
      this.formInline.limit = val
      // this.getPlanList()
      this.getList()
    },
    handleCurrentChange(val) {
      this.formInline.offset = (val - 1) * this.formInline.limit
      // this.getPlanList()
      this.getList()
    },
    selectList(el) {
      let self = this
      // let params = {
      // 	params:el+'?page='+self.currentPage+'&size='+self.pagesize
      // }
      // self.getparent_task_param(params)
    },

    formatter(thistime, fmt) {
      if (thistime == null) {
        return ''
      } else {
        let test = new Date()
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
      }
    },
    difference(beginTime, endTime) {
      var dateBegin = new Date(beginTime);
      var dateEnd = new Date(endTime);
      var dateDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数
      var dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000));//计算出相差天数
      var leave1 = dateDiff % (24 * 3600 * 1000);    //计算天数后剩余的毫秒数
      var hours = Math.floor(leave1 / (3600 * 1000));//计算出小时数
      if (hours < 10) {
        hours = '0' + hours
      }
      //计算相差分钟数
      var leave2 = leave1 % (3600 * 1000);   //计算小时数后剩余的毫秒数
      var minutes = Math.floor(leave2 / (60 * 1000)); //计算相差分钟数
      if (minutes < 10) {
        minutes = '0' + minutes
      }
      //计算相差秒数
      var leave3 = leave2 % (60 * 1000);     //计算分钟数后剩余的毫秒数
      var seconds = Math.round(leave3 / 1000);
      if (seconds < 10) {
        seconds = '0' + seconds
      }
      let diff
      if (dayDiff >= 1) {
        diff = dayDiff + 'day' + hours + ':' + minutes + ':' + seconds //兼容超过24小时情况
      } else {
        diff = hours + ':' + minutes + ':' + seconds
      }
      return diff;
      // document.getElementById("show").innerHTML = "<h1>" + "相差" + dayDiff + "天" + hours + "小时" + minutes + "分钟" + seconds + "秒" + "</h1>";
    },
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 3) {
        if (row.hasChildren) {
          return [1, 8];
        }
      }

    },
    // 选中 取消
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    // 选中改变
    handleSelectionChange(val) {
      console.log(val,'选中');
      this.multipleSelection = val;
    },
    resetForm(formName) {
        this.$refs[formName].resetFields();
    },
     // 计算文件大小
    filesize(num) {
      if (!num) {
        return num
      }
      // num*=1000
      let KB = 1024
      let MB = 1024 * 1024
      let GB = 1024 * 1024 * 1024

      if (num > GB) {//gb
        num = num / GB
        Math.trunc(num * 100) / 100
        num = num.toFixed(2);
        num = num + 'GB'
      } else if (num > MB && num < GB) {//mb
        num = num / MB
        Math.trunc(num * 100) / 100
        num = num.toFixed(2);
        num = num + 'MB'

      } else if (num > KB && num < MB) {//kb
        num = num / KB
        Math.trunc(num * 100) / 100
        num = num.toFixed(2);
        num = num + 'KB'

      } else if(num < MB){ //b
        num = num + 'B'
      }
      return num
    }


  },
}
</script>
<style>
  .cell {
    font-size: 13px;
  }

  .el-table th,
  .el-table td {
    padding: 9px 0;
  }

  .el-card__header {
    padding: 10px 20px;
  }

  .el-card__body {
    padding: 10px 20px;
  }

  body .el-table th.gutter {
    display: table-cell !important;
  }
</style>
<style lang="scss">
  // html body   .el-table__body-wrapper.is-scrolling-none {
    //     min-height: 100% !important;
    // }
    html body .el-table__body-wrapper {
      height: 100% !important; //具体百分比可以根据自身情况调整
    }

    #sceneMining {
      width: 100%;
      overflow: hidden;
      padding: 10px;
      background-color: rgb(240, 242, 245);

      .taskVal {
        .el-input__inner {
          width: 70px;
        }
      }

      .file_val {
        .el-input__inner {
          width: 250px;
        }
      }

      .el-tooltip {
        width: 100% !important
      }


      .date_val {
        display: flex;

        .date_val_title {
          width: 100px;
          font-size: 13px;
          color: #909399;
          background-color: #F5F7FA;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid #DCDFE6;
          border-right: none;
          border-radius: 4px 0 0 4px;
        }

        .el-input__inner {
          border-radius: 0px 4px 4px 0px !important;
        }
      }
    }

    .margin {
      margin-right: 10px;
    }

    .cell {
      font-size: 13px;

      .el-table__indent {
        padding-left: 0 !important
      }
    }

    .el-table th,
    .el-table td {
      padding: 9px 0;
    }

    .el-card__header {
      padding: 10px 20px;
    }

    body .el-table th.gutter {
      display: table-cell !important;
    }

    // .el-icon-circle-close::before{
    //   color:red!important;
    //   background: red!important;
    // }
    #copy:hover {
      color: blue;
    }

    .el-input {
    width: 260px;
    margin-bottom: 10px;
  }
</style>

