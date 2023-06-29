<template>
  <div id="batch">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        项目详情页
      </div>

      <table class="customers">
        <tr>
          <td>客户</td>
          <td>{{ project_detail.customer_name }}</td>
          <td>开始时间</td>
          <td>{{ project_detail.start_date }}</td>
          <td>统计-总时长</td>
          <td class="gray-cell">{{ formattedTime(project_detail.total_seconds) }}</td>
        </tr>

        <tr>
          <td>项目ID</td>
          <td class="gray-cell">{{ project_detail.id }}</td>
          <td>结束时间</td>
          <td>{{ project_detail.end_date }}</td>
          <td>统计-总帧数</td>
          <td class="gray-cell">{{ project_detail.total_frames }}</td>
        </tr>

        <tr>
          <td>项目名称</td>
          <td>{{ project_detail.name }}</td>
          <td>负责人</td>
          <td>{{ project_detail.manager_name }}</td>
          <td>统计-总人时</td>
          <td class="gray-cell">{{ (project_detail.total_work_seconds/3600).toFixed(1) }}</td>
        </tr>

        <tr>
          <td>英文目录名</td>
          <td>{{ project_detail.dir_name_en }}</td>
          <td>项目状态</td>
          <td>{{ project_detail.status_display }}
            <!-- {{project_detail.status}}/ -->
          </td>
          <td>统计-时间</td>
          <td class="gray-cell">{{ project_detail.statistics_update_time }}</td>
        </tr>
      </table>
      <table class="customers">
        <tr>
          <td>批次掩码</td>
          <td style="color: #ccc" v-html="highlight_string(project_detail.mask)"></td>
        </tr>
      </table>
      <el-button type="success" size="mini" @click="edit()">编辑</el-button>
      <el-button type="success" size="mini" @click="statistics()">重新统计</el-button>
    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      <el-button type="primary" size="mini" @click="add_databatches()">新建批次</el-button>
      <el-button type="primary" size="mini" @click="ex_patch()">导出批次csv</el-button>
      <el-button type="primary" size="mini" @click="exportTrip()">导出Trips.csv</el-button>
      <el-button type="primary" size="mini" @click="exportFile()">导出文件csv</el-button>
      <div style="margin-bottom:5px"></div>
      <!-- 表格 -->
      <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" border style="width: 100%" @selection-change="handleSelectionChange">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>

        <!-- <el-table-column label="项目编号" width="120">
          <template slot-scope="scope">{{ scope.row.project_number }}</template>
        </el-table-column> -->
        <el-table-column prop="project_number" label="ID" width="120" align="center">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column label="批次短名" header-align="center">
          <template slot-scope="scope">
            <!-- {{ scope.row.mask_short_name }} -->
            <span v-for="(item, index) in scope.row.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column label="批次状态" align="center">
          <template slot-scope="scope">

            <span v-if="scope.row.status == 'Created'" style="color: blue;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Processing'" style="color: orange;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Finished'" style="color: green"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Error'" style="color: red;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Canceled'" style="color: gray;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Refuse'" style="color: gray;"> {{ scope.row.status_display }}</span>

          </template>
        </el-table-column>
        <el-table-column label="接收日期" align="center">
          <template slot-scope="scope">
            {{ scope.row.contracted_receive_date }}

          </template>
        </el-table-column>
        <el-table-column label="交付日期" align="center">
          <template slot-scope="scope">
            {{ scope.row.contracted_delivery_date }}
          </template>
        </el-table-column>
        <el-table-column label="数据时长" header-align="center" align="right">
          <template slot-scope="scope">
            {{ formattedTime(scope.row.total_seconds) }}
          </template>
        </el-table-column>
        <el-table-column label="数据帧数" align="center">
          <template slot-scope="scope">
            {{ scope.row.total_frames }}
          </template>
        </el-table-column>
        <el-table-column label="总人数" align="center">
          <template slot-scope="scope">
            {{ scope.row.total_work_count }}

          </template>
        </el-table-column>
        <el-table-column label="总人时" align="center">
          <template slot-scope="scope">
            {{ (scope.row.total_work_seconds/3600).toFixed(1) }}
          </template>
        </el-table-column>

      </el-table>
    </el-card>

      <!-- 编辑 -->
      <el-dialog title="编辑" :visible.sync="createTask.dialogVisible" width="650px">
        <el-form :model="ruleForm"  ref="ruleForm" label-width="120px" class="demo-ruleForm"
          style="width: 600px">

          <el-form-item label="客户" prop="customer">
            <el-select v-model="ruleForm.customer" style="width:480px">
              <el-option v-for="item in customersData" :label="item.name" :value="item.id"> </el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="项目名称" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item label="负责人" prop="manager_id">
            <el-select
              v-model="ruleForm.manager_id"
              filterable
              remote
              placeholder="请输入邮箱"
              :remote-method="searchUser">
              <el-option
                v-for="item in user_options"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="开始时间" prop="start_date">
            <!-- <el-input v-model="ruleForm.start_date"></el-input> -->
            <el-date-picker
              v-model="ruleForm.start_date"
              type="date"
              placeholder="选择开始时间"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="结束时间" prop="end_date">
            <!-- <el-input v-model="ruleForm.end_date"></el-input> -->
            <el-date-picker
              v-model="ruleForm.end_date"
              type="date"
              placeholder="选择结束时间"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="项目状态" prop="status">
            <el-select v-model="ruleForm.status" style="width:480px">
              <el-option label="已创建" value="Created"> </el-option>
              <el-option label="进行中" value="Processing"> </el-option>
              <el-option label="已完成" value="Finished"> </el-option>
              <el-option label="错误" value="Error"> </el-option>
              <el-option label="取消" value="Canceled"> </el-option>
              <el-option label="被退回" value="Refuse"> </el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="英文目录名" prop="dir_name_en">
            <el-input v-model="ruleForm.dir_name_en"></el-input>
          </el-form-item>
          <el-form-item label="批次掩码" prop="mask">
            <el-input v-model="ruleForm.mask" placeholder="{}/{}_{}={d}_{d}_{h}_{h}"></el-input>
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
// import labelingTable from './components/labelingTable.vue'
import { customers, projects, databatches, post_databatches,projects_update ,get_user,downLoad_batch,downLoad_Trips, statistics_project,downLoad_Files } from '@/api/labeling_ldp'
import { saveAs } from 'file-saver';

export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {
    return {
      // 编辑模块
      createTask: {
        dialogVisible: false,//新建
      },
      ruleForm: {
        customer:''
      },

      project_detail: {},
      tableData: [],
      customersData:[],
      user_options: [],
      multipleSelection: [],
      data_batches_id_list: []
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

    this.getpreject()

    this.get_databatches()

    this.get_customers()

    this.searchUser()

  },
  methods: {
    // 当前时间
    getTimeValue(){
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1; // 月份从 0 开始，所以要加 1
      const day = currentDate.getDate();
      const hours = currentDate.getHours();
      const minutes = currentDate.getMinutes();
      const seconds = currentDate.getSeconds();

      const formattedTime = `${year}-${month}-${day} ${hours}_${minutes}_${seconds}`;
      console.log(formattedTime);
      return formattedTime
    },
    // 高亮部分字符
    highlight_string(source_text) {
      source_text = source_text.replace(/</g, '&lt;'); // 防止xss攻击
      source_text = source_text.replace(/\{h\}/g, `<span style='color:red;'>{h}</span>`);
      source_text = source_text.replace(/\{d\}/g, `<span style='color:#000;'>{d}</span>`);
      // console.log('source_text', source_text)
      return source_text;
    },
    // 秒转化时间
    formattedTime(seconds) {
      const days = Math.floor(seconds / (24 * 60 * 60));
      const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((seconds % (60 * 60)) / 60);
      const remainingSeconds = seconds % 60;
      if (days >= 1) {
        return `${days}天 ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      } else {
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      }
    },
    //重新统计
    statistics() {
      statistics_project(this.project_detail.id).then(res => {
        this.$message({
          message: '后台正在重新统计,大约10分钟后刷新查看',
          type: 'success'
        });
      }).catch(err => {
        // console.log(err)
        // this.$message({
        //   message: err.error_message,
        //   type: 'error'
        // });
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
      this.data_batches_id_list = [];
      this.multipleSelection.forEach(item => {
        if (item.id) {
          this.data_batches_id_list.push(item.id)
        }
      });
      // console.log(this.multipleSelection);
    },
    // 导出批次
    ex_patch() {
      if (this.data_batches_id_list.length < 1) {
        this.$message({
          message: '请选中批次',
          type: 'warning'
        });
        return
      }

      let params={
        'sort':'-id',
        'format':'xlsx',
        'project': this.project_detail.id,
        'id_in': this.data_batches_id_list.join(',')
      }
      downLoad_batch(params)
      .then((response) => {
        console.log(response,'blob');
        const filename = '批次-'+this.getTimeValue()+'-.xlsx'; // 保存文件的名称
        saveAs(response, filename); // 使用file-saver库保存文件
      })


    },
    //导出trip
    exportTrip() {
      if (this.data_batches_id_list.length < 1) {
        this.$message({
          message: '请选中批次',
          type: 'warning'
        });
        return
      }
      let params={
          'project':this.project_detail.id,
          'data_batches_in': this.data_batches_id_list.join(','),
          'format':'xlsx'
        }

      downLoad_Trips(params)
      .then((response) => {
        console.log(response,'blob');
        const filename = 'trip-'+this.getTimeValue()+'-.xlsx'; // 保存文件的名称
        saveAs(response, filename); // 使用file-saver库保存文件
      })
      .catch((error) => {
        console.error('下载失败', error);
      });
    },
    exportFile() {
      if (this.data_batches_id_list.length < 1) {
        this.$message({
          message: '请选中批次',
          type: 'warning'
        });
        return
      }
      let params={
          // 'project':this.project_detail.id,
          'data_batches_ids': this.data_batches_id_list.join(','),
          // 'format':'xlsx'
        }

        downLoad_Files(params)
      .then((response) => {
        console.log(response,'blob');
        const filename = 'trip-'+this.getTimeValue()+'-.xlsx'; // 保存文件的名称
        saveAs(response, filename); // 使用file-saver库保存文件
      })
      .catch((error) => {
        console.error('下载失败', error);
      });
    },
    searchUser(email){
      get_user({'email':email}).then(res => {
        console.log(res,'user');
        this.user_options = res.data

      }).catch(err => {
        console.log(err)
      })
    },
    get_customers(){
      customers().then(res => {
        console.log(res,'customers');
        this.customersData = res.results

      }).catch(err => {
        console.log(err)
      })
    },
    cancelsub(){
      this.createTask.dialogVisible = false
    },
    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleForm = JSON.parse(JSON.stringify(this.project_detail))
    },
    // 编辑模块
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          projects_update(this.ruleForm)
            .then(res => {
              this.$message({
                message: '编辑成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;
              // this.getList()
              // this.closeDialog('ruleForm')
              this.getpreject()
            })
            .catch(err => {
              this.$message({
                message: err.message_cn,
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
    // 新建批次
    add_databatches() {
      post_databatches({
        project:this.project_detail.id,
        name:null,
      }).then(res => {
        console.log(res, '批次');
        // this.project_detail = res.results[0]
        this.get_databatches()

        this.goDetail(res)

      }).catch(err => {
        console.log(err)
      })
    },
    // 获取项目
    getpreject() {
      projects().then(res => {
        // console.log(res,'ppp');
        this.project_detail = res.results[0]
        this.ruleForm = this.project_detail
        console.log(this.project_detail);
      }).catch(err => {
        console.log(err)
      })
    },

    // 获取批次
    get_databatches() {
      databatches({'sort':'-id'}).then(res => {
        // console.log(res, '111');
        this.tableData = res.results
        console.log(this.tableData, 'ttt');

      }).catch(err => {
        console.log(err)
      })
    },

    // 跳转到详情页
    goDetail(row) {
      if (row.id) {
        this.$router.push({ name: 'batchDetail', params: { id: row.id } })
      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },
  }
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
    background-color: #ccc; /* 灰色背景颜色 */
  }

  .align-left {
    text-align: left; /* 左对齐 */
  }
</style>
