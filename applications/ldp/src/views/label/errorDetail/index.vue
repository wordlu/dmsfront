

<template>
  <div id="errorList">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        错误详情
      </div>

      <!-- <el-divider class="custom-divider"></el-divider> -->
      <table class="customers">

        <tr>
          <td>批次</td>
          <td class="gray-cell">
            {{ errData.data_batches_name }}
          </td>
          <td>错误ID</td>
          <td class="gray-cell">
            {{ errData.id }}
          </td>
        </tr>

        <tr>
          <td>trip</td>
          <td class="gray-cell">
            <span v-for="(item, index) in errData.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>

          </td>
          <td>错误类型</td>
          <td>
            {{ errData.error_type_display }}
          </td>
        </tr>

        <tr>
          <td>大步骤</td>
          <td class="gray-cell">
            {{ errData.step_name_display }}
          </td>
          <td>编辑人</td>
          <td>
            {{ errData.updater_name }}
          </td>
        </tr>
        <tr>
          <td>小步骤</td>
          <td>
            {{ errData.child_step_name_display }}
          </td>
          <td>错误状态</td>
          <td :style="'color: ' + status_color[errData.status]">
            {{ errData.status_display }}
          </td>
        </tr>
        <tr>
          <td>报错人</td>
          <td class="gray-cell">
            {{ errData.creater_name }}
          </td>
          <td>完成日期</td>
          <td>
            {{ errData.end_time }}
          </td>
        </tr>

        <tr>
          <td>报错日期</td>
          <td class="gray-cell">
            {{ errData.create_time }}
          </td>
          <td>起始帧ID</td>
          <td>
            {{ errData.start_frame_id }}
          </td>
        </tr>

        <tr>
          <td>修改次数</td>
          <td class="gray-cell">
            {{ errData.modify_count }}
          </td>
          <td>结束帧ID</td>
          <td>
            {{ errData.end_frame_id }}
          </td>
        </tr>
        <tr>
          <td>错误帧数</td>
          <td class="gray-cell">
            {{ errData.error_frames }}
          </td>
          <td>物体ID</td>
          <td>
            {{ errData.object_id }}
          </td>
        </tr>

        <tr>
          <td>错误文件</td>
          <td class="gray-cell" colspan="3">
            {{ errData.file_path }}
          </td>

        </tr>

        <tr>
          <td>图片</td>
          <td class="gray-cell">
            {{ errData.access_url }}
          </td>
          <td>

            <el-upload class="upload-demo" drag :headers="headerObj" :on-success="handleUploadSuccess"
              :action='`/upload/ld_labeling/img/${this.$route.params.id}/label_error/`' :show-file-list="false">
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">
                将图片拖到此处，或<em>点击上传</em>
                <br>
                在页面任意位置粘贴可上传剪切板图片
              </div>
              <!-- <div class="el-upload__tip" slot="tip">只能上传jpg/png文件，且不超过500kb</div> -->
            </el-upload>
          </td>
          <!-- <td>
            <span>在页面任意位置粘贴可上传剪切板图片</span>
          </td> -->
        </tr>

        <tr>
          <td>备注</td>
          <td colspan="3">
            {{ errData.remark }}
          </td>

        </tr>



      </table>



      <el-button type="success" size="mini" @click="edit">编辑</el-button>
    </el-card>
    <!-- error_img_url -->
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        图片展示
      </div>
      <img :src="(islocalhost + errData.access_url)" alt="">
    </el-card>

    <!-- 编辑 -->
    <el-dialog title="编辑" :visible.sync="createTask.dialogVisible" width="650px">
      <el-form :model="ruleForm" ref="ruleForm" label-width="140px" class="demo-ruleForm" style="width: 600px">

        <el-form-item label="小步骤">
          <el-select v-model="ruleForm.child_step_file" placeholder="请选择小步骤">
            <el-option v-for="  item   in   ruleForm.child_step_list  " :key="item.child_step_file"
              :label="item.child_step_name_display" :value="item.child_step_file">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="错误类型">
          <!-- <el-input v-model="ruleForm.error_type"></el-input> -->
          <el-select v-model="ruleForm.error_type" placeholder="请选择错误类型">
            <el-option v-for="  item   in   ruleForm.error_type_list  " :key="item.value" :label="item.display"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="编辑人">
          <el-select v-model="ruleForm.updater_id" filterable remote placeholder="请输入邮箱" :remote-method="searchUser">
            <el-option v-for="  item   in   user_options  " :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="错误状态">
            <el-select v-model="ruleForm.status">
              <el-option v-for="item in error_status_list_data" :key="item.value" :label="item.display" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>


        <el-form-item label="完成日期">
          <el-date-picker v-model="ruleForm.end_time" type="date" placeholder="完成日期" value-format="yyyy-MM-dd">
          </el-date-picker>
        </el-form-item>


        <el-form-item label="起始帧ID">
          <el-input v-model="ruleForm.start_frame_id"></el-input>
        </el-form-item>
        <el-form-item label="结束帧ID">
          <el-input v-model="ruleForm.end_frame_id"></el-input>
        </el-form-item>
        <el-form-item label="物体ID">
          <el-input v-model="ruleForm.object_id"></el-input>
        </el-form-item>
        <el-form-item label="备注">
          <el-input type="textarea" :rows="2" v-model="ruleForm.remark"></el-input>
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

import Cookies from "js-cookie";
import {
  error_detail,
  get_user,
  edit_error_detail,
  error_status_list,
  upload_error_image
} from "@/api/labeling_ldp.js";
export default {
  components: {
    // videoConent,
  },
  data() {

    return {
      // 状态颜色
      status_color: {
        Created: 'blue',
        Processing: 'orange',
        Finished: 'green',
        Error: 'red',
        Canceled: 'gray',
        Refuse: 'gray',
      },
      headerObj: {
        Authorization: Cookies.get("Token")
      },
      errData: {},
      file: {},
      // upurlId:''
      // 编辑模块
      createTask: {
        dialogVisible: false,//新建
      },
      ruleForm: {
        customer: ''
      },
      user_options: [],
      islocalhost: false,
      error_status_list_data: []

    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },

  },
  watch: {
    lang(val) {
      console.log(val, 'val')
      // if(val !== 'zh'){
      //   this.setting.data.key.name = 'code_name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }else{
      //   this.setting.data.key.name = 'name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }
    }
  },
  created() {
    this.searchUser()
    // 获取错误状态可选列表
    error_status_list().then(res => {
      this.error_status_list_data = res.status.choices;
    })

  },
  mounted() {
    const id = this.$route.params.id;
    this.getErrorData(id)

    // 使用 id 进行相应的操作
    this.islocal()
    document.addEventListener('paste', this.handlePaste);
  },
  beforeDestroy() {
    document.removeEventListener('paste', this.handlePaste);
  },
  methods: {
    // 处理粘贴事件
    handlePaste(event) {
      var items = (event.clipboardData || event.originalEvent.clipboardData).items;
      if (!items || items.length === 0) {
        this.$message({
          message: '当前浏览器不支持此操作',
          type: 'error'
        });
        return;
      }
      let file = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          file = items[i].getAsFile();
          break
        }
      }
      console.log(file);
      if (this.createTask.dialogVisible) {
        return;
      }
      if (!file) {
        this.$message({
          message: '正在粘贴非图片内容',
          type: 'info'
        });
        return;
      }

      this.$confirm('此操作将上传剪切板图片, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {

        upload_error_image(this.$route.params.id, file)
        .then(res => {
          console.log('上传成功', res)
          this.handleUploadSuccess();
          this.$message({
            message: '上传成功',
            type: 'success'
          });
        })

      }).catch(() => {
        this.$message({
          type: 'info',
          message: '上传已取消'
        });

        return
      });

    },
    islocal() {
      this.islocalhost = window.location.hostname == 'localhost' ? 'http://zhulu.dms.liangdao.ai.10.86.14.200.nip.io' : window.location.origin
      // this.islocalhost =window.location.origin

    },
    handleUploadSuccess() {
      this.getErrorData(this.$route.params.id)
    },


    getErrorData(id) {
      error_detail({ 'id': id }).then(res => {
        console.log(res);
        this.errData = res


      })
    },
    searchUser(email) {
      get_user({ 'email': email }).then(res => {
        console.log(res, 'user');
        this.user_options = res.data

      }).catch(err => {
        console.log(err)
      })
    },
    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleForm = JSON.parse(JSON.stringify(this.errData));
    },
    cancelsub() {
      this.createTask.dialogVisible = false
      // this.init_handle(this.ruleForm.id)

    },
    //
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // todo
          edit_error_detail(this.ruleForm)
            .then(res => {
              this.$message({
                message: '编辑成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;

              // this.init_handle(this.ruleForm.id)
              this.getErrorData(this.$route.params.id)

            })
            .catch(err => {
              // this.$message({
              //   message: err.error_message,
              //   type: 'error'
              // });

              console.log(err);
              // this.getList()
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },

  }
}
</script>
<style>
body {
  padding-right: 0 !important
}
</style>

<style lang="scss">
body {
  padding-right: 0 !important
}
</style>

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
    padding-left: 0 !important;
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
  border: 0.5px solid rgba(204, 204, 204, 0.6);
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
  background: rgba(137, 207, 240, 0.6);
  text-align: center;
}

.customers {
  margin-bottom: 10px;
}

#moduledtail button {
  margin-right: 20px;
}

/* 分隔样式 */
.custom-divider {
  border-top: 2px solid blue;
}

.gray-cell {
  background-color: #ccc;
  /* 灰色背景颜色 */
}

.align-left {
  text-align: left;
  /* 左对齐 */
}
</style>
