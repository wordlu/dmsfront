<template>
  <div id="versionManage">
    <!--搜索 -->
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        <!-- {{pipeline_name}}前处理任务检索：  -->
        查询
        <!-- {{$t('sceanrioBank.presearch')}}: -->
        <!-- <el-button @click="xxx">xxx</el-button> -->
      </div>
      <div class="demo-input-suffix">
        项目名称：
        <el-input placeholder="请输入项目名" prefix-icon="el-icon-search" v-model="formInline.project_name">
        </el-input>
      </div>
      <el-button type="primary" size="mini" @click="getList()" style="margin-bottom:10px">
        查询
      </el-button>
    </el-card>
    <!-- 项目版本列表table -->
    <el-card class="box-card">
      <div slot="header">
        项目版本列表
      </div>
      <el-row style="padding:10px">
        <el-button size="mini" type="success" @click="createTask.dialogVisible=true">新增</el-button>
      </el-row>
      <!-- 表格 -->
      <el-table v-if="table_show" ref="multipleTable" :data="tableData" tooltip-effect="dark" border  style="width: 100%" :cell-class-name="delLine"
        @selection-change="handleSelectionChange"  :load="load" row-key="rander_id"  lazy :tree-props="{children: 'children', hasChildren: 'hasChildren'}" >
        <!-- 是否选中 -->
        <!-- <el-table-column type="selection" width="55">
        </el-table-column> -->

        <!-- <el-table-column label="项目编号" width="120">
          <template slot-scope="scope">{{ scope.row.project_number }}</template>
        </el-table-column> -->
        <el-table-column prop="project_number" label="项目编号" width="120">
        </el-table-column>
        <el-table-column  label="项目名称">
          <template slot-scope="scope">
            <span v-if=" scope.row.project_name">{{ scope.row.project_name }}</span>
            <span v-if=" scope.row.full_name">{{ scope.row.full_name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="project_version" label="版本号" width="120">
          <template slot-scope="scope">
            <span v-if=" scope.row.project_version">{{ scope.row.project_version }}</span>
            <span v-if=" scope.row.module_version">{{ scope.row.module_version }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="tech_handover" label="研发交接人" >
          <template slot-scope="scope">
            <span v-if=" scope.row.tech_handover">{{ scope.row.tech_handover }}</span>
            <span v-if=" scope.row.tech_leader">{{ scope.row.tech_leader }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="business_handover" label="业务交接人" >
        </el-table-column>
        <el-table-column prop="publish_time" label="发布时间" >
        </el-table-column>


        <el-table-column label="操作"  width="220">
          <template slot-scope="scope">
            <el-button  v-if="!scope.row.is_deleted&&scope.row.hasChildren" size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
            <el-button  v-if="!scope.row.is_deleted&&scope.row.hasChildren" size="mini" @click="handleCopy(scope.row)">复制</el-button>
            <el-button  v-if="!scope.row.is_deleted&&scope.row.hasChildren" size="mini" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button  v-if="scope.row.is_deleted&&scope.row.hasChildren" size="mini" @click="handleRecover(scope.row)">恢复</el-button>

            <!-- 模块移除 full_name -->
            <el-button  v-if="!scope.row.hasChildren" size="mini" type="danger" @click="handleDeleteM(scope.row)">移除</el-button>
          </template>
        </el-table-column>

      </el-table>
      <!-- 翻页 -->
      <el-pagination
				@size-change="handleSizeChange"
				@current-change="handleCurrentChange"
				:current-page="currentPage"
				:page-size="10"
				layout="total, sizes, prev, pager, next, jumper"
				:total="total">
			</el-pagination>
    </el-card>
    <!-- dialog -->
    <el-dialog :title="editName" :visible.sync="createTask.dialogVisible" width="650px" :before-close="handleClose">
      <!-- <span></span> -->
      <!-- 表单 -->
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        style="width: 600px">
        <el-form-item label="项目编号" prop="project_number">
          <el-input v-model="ruleForm.project_number"></el-input>
        </el-form-item>
        <el-form-item label="项目名称" prop="project_name">
          <el-input v-model="ruleForm.project_name"></el-input>
        </el-form-item>
        <el-form-item label="版本号" prop="project_version">
          <el-input v-model="ruleForm.project_version"></el-input>
        </el-form-item>
        <el-form-item label="研发交接人" prop="tech_handover">
          <el-input v-model="ruleForm.tech_handover"></el-input>
        </el-form-item>
        <el-form-item label="发布时间" prop="publish_time">
          <el-date-picker v-model="ruleForm.publish_time" type="datetime" placeholder="选择日期时间" align="right"
            :picker-options="pickerOptions" format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="业务交接人" prop="business_handover">
          <el-input v-model="ruleForm.business_handover"></el-input>
        </el-form-item>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeDialog()">取 消</el-button>
        <el-button type="primary" @click="editOrAdd()">确 定</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { getProjectList,delProjects , recoverProjects, addProjects, copyProjects,getProjectsModules,delModulesToProject,editProject} from '@/api/version_api'
// import createdPretreatmentTask from './createdPretreatmentTask/index'
export default {
  // components:{ createdPretreatmentTask },
  data(){
    return{
      table_show:true,
      tableData:[],
      maps: new Map(),  // 用来记录每个层级懒加载函数的参数
			pagesize:[10, 20, 30, 40],
      total:0,
			tableHeight: window.innerHeight * 0.85,
			currentPage:1,
			size:10,
      formInline:{
        limit:10,
        offset:0,
      },
      // 新增模块
      createTask:{
        dialogVisible:false
      },
      isEdit:false,//编辑  使用新建的弹框
      editData:undefined,
      editName:'新建项目', // 新建项目、编辑项目
      ruleForm:{
        project_number:'',
        project_name:'',
        project_version:'',
        tech_handover:'',
        publish_time:'',
        // business_handover:'',

      },
      rules: {
        project_number: [
          { required: true, message: '请输入项目编号', trigger: 'blur' },
          // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        project_name: [
          { required: true, message: '请输入项目名称', trigger: 'blur' },
          // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        project_version: [
          { required: true, message: '请输入版本号', trigger: 'blur' }
        ],
        tech_handover:[
          { required: true, message: '请输入研发交接人', trigger: 'blur' }
        ],
        publish_time: [
          { required: true, message: '请选择发布时间', trigger: 'change' }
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

    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{

  },
  mounted(){

  },
  methods:{
    editOrAdd(){
      if (this.isEdit) {
        let data = this.editData
            console.log(data,'编辑');
      }
      this.submitForm('ruleForm')
    },
    handleEdit(row){

      this.createTask.dialogVisible = true
      this.isEdit = true
      this.editName='编辑项目'
      // this.editData = row
      this.ruleForm = row
      // this.editOrAdd()
    },
    // 懒加载 针对打开子任务
    load(tree, treeNode, resolve) {
      this.maps.set(tree.id, { tree, treeNode, resolve }) //存储
      getProjectsModules({project_id:tree.id}).then(res=>{
        console.log(res.result);
        res.result.forEach(item => {
          item.rander_id = tree.id+''+item.id
          // item.hasChildren = true
          // item.children = []
          // item.node = 1
          item.project_id = tree.id
        });
        resolve(res.result)
      }).catch(err=>{
        console.log(err)
      })
    },
    // 提交
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          if (this.isEdit) {
            // 编辑
            editProject(this.ruleForm)
              .then(res => {
                // 刷新列表页
                this.createTask.dialogVisible = false;
                this.getList()
                this.closeDialog()
                this.isEdit = false
                this.editName='新建项目'
                this.$message({
                  message: res.message_cn,
                  type: 'success'
                });
              })
              .catch(err => {
                this.isEdit = false
                this.editName='新建项目'
                console.log(err);
              });
          }else{
            //
            addProjects(this.ruleForm)
              .then(res => {
                // 刷新列表页
                this.createTask.dialogVisible = false;
                this.getList()
                this.closeDialog()
              })
              .catch(err => {
                console.log(err);
              });
          }

        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 删除模块
    handleDelete(row){
      // let checkList =[]
      // this.multipleSelection.forEach(item => {
      //   checkList.push(item.id)
      // });
      // 删除
      delProjects({ project_id:row.id }).then(res => {
        // 刷新列表页
        this.$message({
          // message: res.message,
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
    // 删除项目模块
    handleDeleteM(row){
      // let checkList =[]
      // this.multipleSelection.forEach(item => {
      //   checkList.push(item.id)
      // });
      // 删除
      delModulesToProject({ project_id:row.project_id,module_id:row.id}).then(res => {
        // 刷新列表页
        this.$message({
          // message: res.message,
          message:'删除成功',
          type: 'success'
        });
        let _this = this
        // this.createTask.dialogVisible = false;
        // 获取load
        getProjectsModules({project_id:row.project_id}).then(res=>{
          if(!res.result.length){
            //  this.table_show=false
            this.$nextTick(() => {
              this.tableData=[]
              _this.getList()
            })
          }

      }).catch(err=>{
        console.log(err)
      })
        //

        this.$nextTick(() => {
          this.table_show=true
          const { tree, treeNode, resolve } = _this.maps.get(row.project_id) //取出对应的节点数据
          this.$set(this.$refs.multipleTable.store.states.lazyTreeNodeMap, row.project_id, []); //将对应节点下的数据清空，从而实现数据的重新加载
          this.load( tree, treeNode, resolve )
        })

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
    // 复制项目
    handleCopy(row){
      // let checkList =[]
      // this.multipleSelection.forEach(item => {
      //   checkList.push(item.id)
      // });
      copyProjects({ project_id:row.id   }).then(res => {
        // 刷新列表页
        this.$message({
          message: res.message_cn,
          type: 'success'
        });
        // this.createTask.dialogVisible = false;
        this.getList()
      }).catch(err => {
        let tips
        if (this.$store.getters.language == 'en') {
                tips = err.message

              } else {
                tips = err.message_cn
              }
              // console.log(this.$store.getters.language,'111');

              // this.$message({
              //   message: tips,
              //   type: 'error'
              // });

        // 刷新列表页
        this.$message({
          message: tips,
          type: 'error'
        });
        console.log(err);
        this.getList()
      });
    },
    closeDialog(){
      this.createTask.dialogVisible = false
      this.resetForm('ruleForm')
      this.ruleForm = {}
      this.editName='新建项目'

    },
    handleClose(done) {
      this.closeDialog()
      // this.createTask.dialogVisible = false
      // this.resetForm('ruleForm')
      // this.editName='新建项目'
    },
    // 列表
    getList() {
      getProjectList(this.formInline).then(res => {
        console.log(res.result, 'rrr');

        res.result.forEach(item => {
          item.rander_id = item.id
          item.hasChildren = true
          item.children = []
          item.node = 1
        })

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
		selectList(el){
			let self = this
			// let params = {
			// 	params:el+'?page='+self.currentPage+'&size='+self.pagesize
			// }
			// self.getparent_task_param(params)
		},

    formatter(thistime, fmt) {
      if(thistime == null){
        return ''
      }else{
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
    difference(beginTime, endTime){
        var dateBegin = new Date(beginTime);
        var dateEnd = new Date(endTime);
        var dateDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数
        var dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000));//计算出相差天数
        var leave1 = dateDiff % (24 * 3600 * 1000);    //计算天数后剩余的毫秒数
        var hours = Math.floor(leave1 / (3600 * 1000));//计算出小时数
        if(hours < 10){
          hours = '0'+hours
        }
        //计算相差分钟数
        var leave2 = leave1 % (3600 * 1000);   //计算小时数后剩余的毫秒数
        var minutes = Math.floor(leave2 / (60 * 1000)); //计算相差分钟数
        if(minutes < 10){
          minutes = '0'+minutes
        }
        //计算相差秒数
        var leave3 = leave2 % (60 * 1000);     //计算分钟数后剩余的毫秒数
        var seconds = Math.round(leave3 / 1000);
        if(seconds < 10){
          seconds = '0'+seconds
        }
        let diff
        if (dayDiff>=1) {
          diff =dayDiff +'day'+  hours +':'+ minutes +':'+ seconds //兼容超过24小时情况
        }else{
          diff = hours +':'+ minutes +':'+ seconds
        }
        return diff;
        // document.getElementById("show").innerHTML = "<h1>" + "相差" + dayDiff + "天" + hours + "小时" + minutes + "分钟" + seconds + "秒" + "</h1>";
    },
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 3) {
        if(row.hasChildren){
          return [1, 8];
        }
      }

    },
    openCreatedtask(){
      this.propsCreatedComputingTask.dialogVisible = true
    },


    // // 选中 取消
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
    // 删除线
    delLine ({ row, column, rowIndex, columnIndex }) {
      if (columnIndex < 6&&columnIndex>=0&&row.is_deleted) {
        return 'del_line'
      }
      // if (!row.comment_status && column.id !== 'el-table_1_column_5')  return 'del_line'
    },
    handleRecover(row){
      console.log('恢复');
      recoverProjects({ project_id:row.id }).then(res => {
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
    // 清空表单
    resetForm(formName) {
        this.$refs[formName].resetFields();
    }
  },
  created() {
    this.getList()
  },
}
</script>
<style>
.cell{
  font-size: 13px;
}
.el-table th, .el-table td{
  padding: 9px 0;
}
.el-card__header{
  padding: 10px 20px;
}
.el-card__body{
  padding: 10px 20px;
}
body .el-table th.gutter{
  display: table-cell!important;
}
</style>
<style lang="scss">

// html body   .el-table__body-wrapper.is-scrolling-none {
//     min-height: 100% !important;
// }
html body .el-table__body-wrapper {
    height: 100%!important;   //具体百分比可以根据自身情况调整
  }
#versionManage{
  width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .taskVal{
    .el-input__inner{
      width: 70px;
    }
  }
  .file_val{
    .el-input__inner{
      width: 250px;
    }
  }
  .el-tooltip{
    width:100%!important
  }


  .date_val{
    display: flex;
    .date_val_title{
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
    .el-input__inner{
      border-radius: 0px 4px 4px 0px!important;
    }
  }
}
.margin{
  margin-right: 10px;
}
.cell{
  font-size: 13px;
  .el-table__indent{
    padding-left:0!important
  }
}
.el-table th, .el-table td{
  padding: 9px 0;
}
.el-card__header{
  padding: 10px 20px;
}
body .el-table th.gutter{
  display: table-cell!important;
}
// .el-icon-circle-close::before{
//   color:red!important;
//   background: red!important;
// }
#copy:hover{
  color:blue;
}

// 删除线
.del_line::after {
    content: no-open-quote;
    position: absolute;
    top: 51%;
    left: 0;
    width: 100%;
    border-bottom: 1px solid #909399;
    color: #909399;
}
</style>

