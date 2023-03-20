<template>
  <div id="moduledtail">
    <!-- 详情 -->
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        应用模块详情
      </div>
      <!-- 应用模块详情 -->
      <table id="customers">
        <tr>
          <td>应用名</td>
          <td>{{ mDetail.app_name ? mDetail.app_name : '暂无数据' }}</td>
          <td>安装类型</td>
          <td>{{ mDetail.setup_type ? mDetail.setup_type : '暂无数据' }}</td>
        </tr>
        <tr>
          <td>适用场合</td>
          <td>{{ mDetail.occasions ? mDetail.occasions : '暂无数据' }}</td>
          <td>依赖数量</td>
          <td>{{ tableData2.length ? tableData2.length : '暂无数据' }}</td>
        </tr>
        <tr>
          <td>模块名</td>
          <td>{{ mDetail.module_name ? mDetail.module_name : '暂无数据' }}</td>
          <td>版本根目录</td>
          <td>{{ mDetail.root_dir ? mDetail.root_dir : '暂无数据' }}</td>
        </tr>
        <tr>
          <td>版本</td>
          <td>{{ mDetail.module_version ? mDetail.module_version : '暂无数据' }}</td>
          <td>版本录入者</td>
          <td>{{ mDetail.publish_name ? mDetail.publish_name : '暂无数据' }}</td>
        </tr>
        <tr>
          <td>文件数</td>
          <td>{{ mDetail.files_count ? mDetail.files_count : '暂无数据' }}</td>
          <td>开发负责人</td>
          <td>{{ mDetail.tech_leader ? mDetail.tech_leader : '暂无数据' }}</td>
        </tr>

        <tr>
          <td>安装包大小</td>
          <td>{{ mDetail.package_size_byte ? filesize(mDetail.package_size_byte) : '暂无数据' }}</td>
          <td>发布日期</td>
          <td>{{ mDetail.publish_time ? mDetail.publish_time : '暂无数据' }}</td>
        </tr>
        <tr>
          <td>版本描述</td>
          <td>{{ mDetail.description ? mDetail.description : '暂无数据' }}</td>
          <td></td>
          <td></td>
        </tr>

      </table>
      <el-button type="primary" size="mini" :disabled="mDetail.is_deleted" @click="edit">编辑</el-button>
      <el-button size="mini" type="danger"  :disabled="mDetail.is_deleted" @click="open()">删除</el-button>
    </el-card>
    <!-- 依赖 -->
    <el-card class="box-card">
      <div slot="header">
        依赖列表
      </div>
      <!-- 依赖 表格 -->
      <el-table :data="tableData2" border>
        <el-table-column prop="program_name" label="依赖名" width="180">
        </el-table-column>
        <el-table-column prop="program_version" label="版本" width="180">
        </el-table-column>
      </el-table>
    </el-card>
    <!-- 编辑模块 -->
    <el-dialog title="编辑" :visible.sync="createTask.dialogVisible" width="650px" :before-close="handleClose">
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
          <!-- <el-input  v-model="ruleForm.PerceptionCollection"></el-input> -->
        </el-form-item>
        <!-- <el-table-column prop="publish_time" label="发布时间">

            </el-table-column> -->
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
        <el-button @click="cancelsub">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">确 定</el-button>
      </span>
    </el-dialog>
  </div>

</template>

<script>
import { modulesRequirements, editModules, delModules } from '@/api/version_api'
export default {
  // components:{ createdPretreatmentTask },
  data() {
    return {
      isdeleted:false,//已经删除
      tableData2: [],
      mDetail: {},
      // 编辑模块
      createTask: {
        dialogVisible: false,//新建
      },
      ruleForm: {
        app_name: '',
        occasions: '通用',
        module_name: '',
        module_version: '',

        setup_type: '',
        tech_leader: '',
        publish_time: '',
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
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  watch: {

  },
  mounted() {

  },
  methods: {
    cancelsub(){
      this.createTask.dialogVisible = false
      this.getList()

    },
    // 删除确认
    open() {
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
    del() {
      // 删除
      delModules({ module_ids: this.$route.params.id }).then(res => {
        // 刷新列表页
        this.$message({
          // 接口未返回message
          message: this.$store.getters.language === 'zh'?'删除成功':'Delete successfully',
          type: 'success'
        });
        // this.createTask.dialogVisible = false;
        // this.getList()
        this.$router.push({
          path: `/versionManage/moduleList`,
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
    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleForm = this.mDetail

    },
    // 编辑模块
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          editModules(this.ruleForm)
            .then(res => {
              this.$message({
                message: '更新成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;
              this.getList()
              // this.closeDialog('ruleForm')
            })
            .catch(err => {
              this.$message({
                message: err.message_cn,
                type: 'error'
              });

              console.log(err);
              this.getList()
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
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
    handleClose(done) {
      this.createTask.dialogVisible = false
      // this.resetForm('ruleForm')
    },
    getList() {
      modulesRequirements({ module_id: this.$route.params.id })
      .then(res => {
        this.tableData2 = res.requirements;
        if (res&&res.result&&res.result[0]&&res.result[0].package_size_byte) {
          let num = res.result[0].package_size_byte

          // res.result[0].package_size_byte = this.filesize(res.result[0].package_size_byte)

        }

        //res.result[0].package_size_byte  =  filesize(res.result[0].package_size_byte, {base: 2, standard: "jedec"}); // "259.1 KB"
        // console.log(11,a);
        this.mDetail = res.result[0]
        // this.isdeleted = mDetail.is_deleted
        console.log(this.tableData2);
      }).catch(() => {
        this.isdeleted = true
      });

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

  created() {
    if (this.$route.params.id) {
      this.getList()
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

#moduledtail {
  .el-table {
    width: 360px !important;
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
</style>
<style scoped>
.st-table {
  padding: 10px;
}

table {
  border-collapse: collapse;
}

table,
th,
td {
  border: 0.5px solid rgba(204, 204, 204, 0.6)
}

td {
  height: 40px;
  min-width: 180px;
}

.bg {
  background: rgba(204, 204, 204, 0.6);
}

td {
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-all;
  line-height: 23px;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 13px;
}

td:nth-child(odd) {
  background: rgba(204, 204, 204, 0.6);
  text-align: center;

}

#customers {
  margin-bottom: 10px;
}

#moduledtail button {
  margin-right: 20px;
}
</style>

