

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
          <td>
            {{ errData.data_batches_name }}
          </td>
          <td>错误ID</td>
          <td>
            {{ errData.id }}
          </td>
        </tr>

        <tr>
          <td>trip</td>
          <td>
            {{ errData.mask_short_name }}
          </td>
          <td>错误类型</td>
          <td>
            {{ errData.error_type }}
          </td>
        </tr>

        <tr>
          <td>大步骤</td>
          <td>
            {{ errData.step_name_display }}
          </td>
          <td>编辑人</td>
          <td>
            {{ errData.creater_name }}
          </td>
        </tr>
        <tr>
          <td>小步骤</td>
          <td>
            {{ errData.child_step_name_display }}
          </td>
          <td>完成日期</td>
          <td>
            {{ errData.end_time }}
          </td>
        </tr>

        <tr>
          <td>报错日期</td>
          <td>
            {{ errData.create_time }}
          </td>
          <td>起始帧ID</td>
          <td>
            {{ errData.start_frame_id }}
          </td>
        </tr>

        <tr>
          <td>修改次数</td>
          <td>
            {{ errData.modify_count }}
          </td>
          <td>结束帧id</td>
          <td>
            {{ errData.end_frame_id }}
          </td>
        </tr>
        <tr>
          <td>错误帧数</td>
          <td>
            {{ errData.error_frames }}
          </td>
          <td>物体id</td>
          <td>
            {{ errData.object_id }}
          </td>
        </tr>

        <tr>
          <td>错误文件</td>
          <td>
            {{ errData.file_path }}
          </td>

        </tr>

        <tr>
          <td>图片</td>
          <td>
            {{ errData.error_img_url }}
          </td>
          <td>
            <!-- <input type="file" ref="fileInput" @change="handleFileChange">
            <button @click="uploadFile">上传</button> -->


            <!--  -->
            <el-upload
              class="upload-demo"
              drag
              :headers="headerObj"
              :action='`/api/ld_labeling/label_error/${this.$route.params.id}/upload_file/`'
              multiple>
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
              <div class="el-upload__tip" slot="tip">只能上传jpg/png文件，且不超过500kb</div>
            </el-upload>
          </td>
          <td>
            copy
          </td>
        </tr>

        <tr>
          <td>备注</td>
          <td>
            {{ errData.remark }}
          </td>

        </tr>



      </table>



      <el-button type="success" size="mini" @click="">编辑</el-button>
    </el-card>
    <!-- error_img_url -->
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        图片展示
      </div>
      <img src="./../../../assets/images/1111.png" alt="" srcset="">
    </el-card>



  </div>
</template>

<script>

import Cookies from "js-cookie";
import {
  error_detail,
  upload_file,
  get_user,
} from "@/api/labeling_ldp.js";
export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {

    return {
      headerObj: {
        Authorization: Cookies.get("Token")
      },
      errData: {},
      file: {},
      // upurlId:''
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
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
    return

  },
  mounted() {
    const id = this.$route.params.id;
    this.getErrorData(id)

    // 使用 id 进行相应的操作
  },
  methods: {
    handleFileChange(event) {
      // 将选择的文件存储到 data 中，以备上传时使用
      this.file = event.target.files[0];
      console.log(this.file);
    },
    uploadFile() {
      const formData = new FormData();
      formData.append('file', this.file);
      formData.append('child_step_file', this.$route.params.id);
      // 将文件添加到 FormData 对象中
      let data = {
        id: this.$route.params.id
      }
      console.log(formData.file, 'formData');
      upload_file(formData, data.id)
        .then(response => {
          // 处理上传成功的逻辑
          console.log('上传成功:', response);
        })
        .catch(error => {
          // 处理上传失败的逻辑
          console.error('上传失败:', error);
        });
    },
    getErrorData(id) {
      error_detail({ 'id': id }).then(res => {
        console.log(res);
        this.errData = res


      })
    },
    searchUser(email){
      get_user({'email':email}).then(res => {
        console.log(res,'user');
        this.user_options = res.data

      }).catch(err => {
        console.log(err)
      })
    },
    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleForm = this.subData;
    },
    cancelsub(){
      this.createTask.dialogVisible = false
      // this.init_handle(this.ruleForm.id)

    },
    //
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // todo
          put_child_step(this.ruleForm)
            .then(res => {
              this.$message({
                message: '编辑成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;

              // this.init_handle(this.ruleForm.id)
              this.getChildStepFile()
            })
            .catch(err => {
              this.$message({
                message: err.error_message,
                type: 'error'
              });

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
