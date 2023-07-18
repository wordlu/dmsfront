<template>
  <div id="myTaskList">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        我的任务
      </div>

      <!-- <el-divider class="custom-divider"></el-divider> -->
      <table class="customers">

        <tr>
          <td>批次</td>
          <td>
            <el-select filterable v-model="parameterData.data_batches_id" style="width:160px"
              @change="parameterData.step_key = ''; parameterData.child_step_key = ''; parameterData.status = ''">
              <el-option label="全部" value=""></el-option>
              <el-option v-for="item in databatchesData_batches" :label="item.name" :value="item.id"
                :key="item.id"></el-option>
            </el-select>
          </td>
          <td>大步骤</td>
          <td>
            <el-select filterable v-model="parameterData.step_key" style="width:160px"
              @change="parameterData.child_step_key = ''; parameterData.status = ''">
              <el-option label="全部" value=""></el-option>
              <el-option v-for="item in databStepList" :label="item.display" :value="item.value"
                :key="item.value"></el-option>
            </el-select>
          </td>
        </tr>

        <tr>
          <td>小步骤</td>
          <td>
            <el-select filterable v-model="parameterData.child_step_key" style="width:160px"
              @change="parameterData.status = ''">
              <el-option label="全部" value=""></el-option>
              <el-option v-for="item in databSubStepList" :label="item.display" :value="item.value"
                :key="item.value"></el-option>
            </el-select>
          </td>
          <td>小步骤状态</td>
          <td>
            <el-select filterable v-model="parameterData.status" style="width:160px">
              <el-option label="全部" value=""></el-option>
              <el-option v-for="item in databSubStepListStatus" :label="item.display" :value="item.value"
                :key="item.value"></el-option>
            </el-select>
          </td>
        </tr>

        <tr>
          <td>认领日期范围</td>
          <td>
            <el-date-picker style="width:160px" v-model="parameterData.claim_time_after" type="date"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </td>
          <td>至</td>
          <td>
            <el-date-picker style="width:160px" v-model="parameterData.claim_time_before" type="date"
              value-format="yyyy-MM-dd">
            </el-date-picker>
          </td>
        </tr>
        <tr>
          <td>状态性质</td>
          <td colspan="3">
            <el-checkbox-group v-model="checkList">
              <el-checkbox v-for="item in databatches_enumsData" :label="item.value">{{ item.display }}</el-checkbox>
            </el-checkbox-group>
          </td>


        </tr>
      </table>
      <table>

      </table>
    </el-card>

    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        统计
      </div>
      <table class="customers">

        <tr>
          <td>文件数</td>
          <td>
            {{ statistics_infoData.field_count }}
          </td>
          <td>总时长-小时</td>
          <td>
            <span v-if="statistics_infoData.total_seconds">{{ (statistics_infoData.total_seconds / 3600).toFixed(1) }}</span>

          </td>
          <td>总帧数</td>
          <td>
            {{ statistics_infoData.total_frames }}
          </td>
        </tr>




      </table>
      <el-button type="success" size="mini" @click="claimTask()">认领新任务</el-button>
      <el-button type="success" size="mini" @click="edit()">批量修改状态</el-button>
      排序：
      <el-select filterable v-model="sort_sort" style="width:160px"
        @change="parameterData.child_step_key = ''; parameterData.status = ''">
        <el-option label="认领时间" value="start_time"></el-option>
        <el-option label="结束时间" value="end_time"></el-option>
        <el-option label="大步骤顺序" value="step"></el-option>
        <el-option label="小步骤顺序" value="child_step"></el-option>
        <el-option label="原始文件名" value="raw_file_name"></el-option>
        <el-option label="小步骤状态" value="child_step_status"></el-option>
      </el-select>

      <el-select filterable v-model="sort_pre" style="width:160px"
        @change="parameterData.child_step_key = ''; parameterData.status = ''">
        <el-option label="从大到小" value="-"></el-option>
        <el-option label="从小到大" value=""></el-option>

      </el-select>
      <!-- table -->
      <el-table ref="tableData" :data="tableData" tooltip-effect="dark" border style="width: 100%;margin-top:10px"
        @selection-change="handleSelectionChange">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="id" label="小步骤ID" width="120" align="center">
          <template slot-scope="scope">
            <span @click="goDetail_substepDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="raw_file_short_name" label="批次" width="120" header-align="center">
          <template slot-scope="scope">

            <span v-for="(item, index) in scope.row.data_batches_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="raw_file_short_name" label="原始文件短名" width="120" align="center">
          <template slot-scope="scope">

            <span v-for="(item, index) in scope.row.raw_file_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>

            <a v-clipboard:copy="this" v-clipboard:success="onCopy" v-clipboard:error="onError" >
              <i id="copy" ></i>
              <!-- class="el-icon-document-copy" -->
            </a> <br />
            <!-- <button @click="getDataAndCopy">复制</button> -->
            <i  @click="getDataAndCopy(scope.row)" id="copy" class="el-icon-document-copy"></i>
          </template>
        </el-table-column>
        <el-table-column prop="step_name_display" label="步骤" width="120" align="center">
          <template slot-scope="scope">
            {{ scope.row.step_name_display }}
            <br>
            {{ scope.row.child_step_name_display }}

          </template>
        </el-table-column>
        <el-table-column prop="status_display" label="小步骤状态" width="120" align="center">
          <template slot-scope="scope">
            <!-- 背景颜色 -->
            <!-- <span  @click="goDetail_substepDetail(scope.row)" :style="{ color: scope.row.status_backgroud_color }" > {{scope.row.status_display}}</span> -->
            <!-- 字体颜色 -->
            <span @click="goDetail_substepDetail(scope.row)" :style="{ color: scope.row.status_font_color }">
              {{ scope.row.status_display }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="小步骤错误" width="120" align="center">
          <template slot-scope="scope">
            <span v-for="(item, index) in scope.row.label_errors">

              <el-link @click="goDetail_ErrorDetai(item)">{{ item.error_type_display ? item.error_type_display : '无'
              }}</el-link>
              <br>
            </span>
            <el-link @click="addErr(scope.row.id)">
              <i class="el-icon-plus"></i>
            </el-link>

          </template>
        </el-table-column>
        <el-table-column prop="manager_name" label="负责人" width="120" align="center">
          <template slot-scope="scope">
            {{ scope.row.manager_name }}
            <br>
            {{ scope.row.claim_time.split(' ')[0] }}

          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="前后小步骤" width="240" align="center">
          <template slot-scope="scope">
            <span style="color:rgb(100,206,249);margin-right:10px">{{ scope.row.previous_child_step_file ?
              scope.row.previous_child_step_file.child_step_name_display : '无' }}</span>{{
    scope.row.previous_child_step_file ? scope.row.previous_child_step_file.manager_name : '' }}

            <br>
            <span style="color:rgb(100,206,249);margin-right:10px">
              {{ scope.row.next_child_step_file ? scope.row.next_child_step_file.child_step_name_display : '无' }}
            </span>
            {{ scope.row.next_child_step_file ? scope.row.next_child_step_file.manager_name : '' }}
          </template>
        </el-table-column>


      </el-table>
    </el-card>
    <!-- 认领 dialog -->
    <el-dialog title="认领新任务" :visible.sync="createTask.dialogVisible" width="650px">
      <el-form :model="ruleForm" ref="ruleForm" label-width="140px" class="demo-ruleForm" style="width: 600px">
        <el-form-item label="批次"  :rules="[{ required: true, message: '请选择分包公司', trigger: 'change' }]">
          <el-select style="width:400px" filterable v-model="ruleForm.data_batches"
            @change="ruleForm.step_key = ''; ruleForm.child_step_key = ''; claimable_stepslist()">
            <el-option v-for="item in claimableData.batchesList" :label="item.name ? item.id + '-' + item.name : item.id"
              :key="item.id" :value="item.id"> </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="大步骤"  :rules="[{ required: true, message: '请选择分包公司', trigger: 'change' }]">
          <el-select filterable v-model="ruleForm.step_key"
            @change="ruleForm.child_step_key = ''; claimable_substepList()">
            <el-option v-for="item in claimableData.stepList" :label="item.display" :value="item.value"
              :key="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="小步骤"  :rules="[{ required: true, message: '请选择分包公司', trigger: 'change' }]">
          <el-select filterable v-model="ruleForm.child_step_key" @change="claimable_TaskDetail()">
            <el-option v-for="item in claimableData.subStepList" :label="item.display" :value="item.value"
              :key="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="认领类型" >
          <el-select filterable v-model="ruleForm.claim_type">
            <el-option label="文件" value="file"></el-option>
            <el-option label="trip" value="trip"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="认领人">
          <el-input style="width:200px" disabled v-model="user"></el-input>
        </el-form-item>

        <el-form-item label="认领数量">
          <el-input :disabled="ruleForm.claim_method == 'handover'" style="width:200px"
            v-model="ruleForm.claim_number"></el-input>

          <el-radio id="rlsl" v-model="ruleForm.claim_method" label="number">
            <span class="hidden-text">number</span>
          </el-radio>

          <span id="sy">
            剩余：<span v-if="ruleForm.claim_type == 'file'"> {{ pageData.file_nums }}</span>
            <span v-if="ruleForm.claim_type == 'trip'"> {{ pageData.trip_nums }}</span>

          </span>
        </el-form-item>

        <el-form-item label="交接人">
          <el-select :disabled="ruleForm.claim_method == 'number'" v-model="ruleForm.handover_id" filterable remote
            placeholder="请输入邮箱" :remote-method="searchUser">
            <el-option v-for="  item   in   user_options  " :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
          <el-radio id="jjr" v-model="ruleForm.claim_method" label="handover">
            <span class="hidden-text">handover</span>
          </el-radio>
        </el-form-item>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click=" cancelsub()">取 消</el-button>
        <el-button type="primary" @click=" submitForm('ruleForm')">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 批量编辑dialog -->
    <el-dialog title="批量修改状态" :visible.sync="createTask.edit" width="650px">
      <el-form :model="batchEditing" ref="batchEditing" label-width="140px" class="demo-ruleForm" style="width: 600px">
        <el-form-item label="任务数:">
          {{ batchEditing.ids.length }}
          <!-- <el-input style="width:200px" disabled v-model="batchEditing.num"></el-input> -->
        </el-form-item>
        <el-form-item label="大步骤:">
          {{ batchEditData.step_key.length > 0 ? batchEditData.step_key[0] : '' }}
          <!-- <el-select filterable  v-model="batchEditData.step_key"  @change="ruleForm.child_step_key = '';claimable_substepList()">
                <el-option v-for="item in claimableData.stepList" :label="item.display" :value="item.value" :key="item.value"></el-option>
              </el-select> -->
        </el-form-item>
        <el-form-item label="小步骤:">
          {{ batchEditData.child_step_key.length > 0 ? batchEditData.child_step_key[0] : '' }}
          <!-- <el-select filterable  v-model="batchEditData.child_step_key" @change="claimable_TaskDetail()">
                <el-option v-for="item in claimableData.subStepList" :label="item.display" :value="item.value" :key="item.value"></el-option>
              </el-select> -->
        </el-form-item>

        <el-form-item label="状态:"  :rules="[{ required: true, message: '请选择状态', trigger: 'change' }]">
          <el-select filterable v-model="batchEditing.status">
            <el-option v-for="item in batchEditData.child_step_key_status" :label="item.display"
              :value="item.value"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click=" cancel_edit()">取 消</el-button>
        <el-button type="primary" @click=" submitFormEdit('batchEditing')">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>


import {
  my_tasks,
  databatches,
  add_label_error,
  databatches_enums,
  patchGetStep,
  patchGetSubStep,
  patchGetSubStepStatus,
  // statistics_info,
  get_user,

  claimable_steps,
  claimable_child_steps,
  claimable_tasks,
  claim_task,
  child_step_statuses,
  my_tasks_child_step_statuses,
  child_step_file

} from "@/api/labeling_ldp.js";

import VueClipboard from 'vue-clipboard2';
export default {
  components: {
    // videoConent,
  },
  data() {
    const currentDate = new Date();
    // 格式化当前时间为 'yyyy-MM-dd' 的字符串
    const currentDateString = currentDate.toISOString().split('T')[0];
    // 获取 31 天前的日期
    const thirtyOneDaysAgo = new Date();
    thirtyOneDaysAgo.setDate(currentDate.getDate() - 31);
    const thirtyOneDaysAgoString = thirtyOneDaysAgo.toISOString().split('T')[0];
    return {
      debounce:false,//认领请求中
      //
      createTask: {
        dialogVisible: false,//认领新任务
        edit: false,//批量修改
      },
      ruleForm: { //认领选中
        // data_batches:'',//批次ID
        // step_key:"",//大步骤
        // child_step_key:"",//小步骤
        claim_type: "file",
        claim_method: "number",
        // claim_number:"",
        // handover_id:"",
      },

      batchEditing: {
        ids: [],
        status: ''
      },
      batchEditData: {
        step_key: [],
        child_step_key: [],
        child_step_key_status: []
      },

      user: '',
      claimableData: {//认领数据
        batchesList: [],
        stepList: [],
        subStepList: [],

      },
      pageData: {
        file_nums: '',
        trip_nums: ''
      },
      option: 'num',
      user_options: [],
      errData: {},
      tableData: [],
      parameterData: {
        data_batches_id: '',//批次ID
        step_key: "",//大步骤
        child_step_key: "",//小步骤
        status: "",//小步骤状态
        claim_time_after: thirtyOneDaysAgoString,//认领时间范围
        claim_time_before: currentDateString,//认领时间范围
        status_type: "",//状态性质
        sort: '-start_time'
      },

      sort_sort: 'start_time',
      sort_pre: '-',
      checkList: [],
      databatchesData_batches: [],//页面显示批次
      databStepList: [],
      databSubStepList: [],
      databSubStepStatusList: [],
      databSubStepListStatus: [],
      multipleSelection: [],
      // table_list:[],
      databatches_enumsData: [],
      statistics_infoData: {},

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
    },

    'parameterData.claim_time_after': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // this.get_databatches()
        this.getList()

      }
    },
    'parameterData.claim_time_before': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // this.get_databatches()
        this.getList()

      }
    },

    'parameterData.data_batches_id': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // this.get_databatches()
        this.get_stepList()
        this.getList()
      }
    },
    //大步骤
    'parameterData.step_key': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.get_substepList()
        this.getList()
      }
    },
    'parameterData.child_step_key': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.get_substepListStatus()
        this.getList()
      }
    },
    'parameterData.status': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.getList()
        console.log(this.checkList, 'list');
      }
    },
    'checkList': {
      handler(new_val, old_val) {
        console.log(new_val);
        this.parameterData.status_type = this.checkList.join(',');
        this.getList()
      }
    },
    'sort_sort': {
      handler(new_val, old_val) {
        this.parameterData.sort = this.sort_pre + this.sort_sort
        this.getList()
      }
    },
    'sort_pre': {
      handler(new_val, old_val) {
        this.parameterData.sort = this.sort_pre + this.sort_sort
        this.getList()
      }
    },

  },
  created() {
    this.get_databatches()


    this.get_status_type()
    // this.setTime()
    // this.get_statistics_info()

    this.user = this.getCookie('account')



  },
  mounted() {

    // this.getList()  // checkList change会自动触发getList

    this.searchUser()
    // this.ruleForm.claim_method = 'number'

  },
  directives: {
    clipboard: VueClipboard
  },
  methods: {
    fallbackCopyTextToClipboard(text) {

      try {

        var textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      console.log('文件路径已经复制');
      this.$message({
        message: '文件路径已经复制到剪贴板',
        type: 'success'
      })
      document.body.removeChild(textArea);

      } catch (exceptionVar) {
        this.$message({
              message: '复制失败',
              type: 'error'
            })
      } finally {

      }




    },
    getcopy(){


    },
    getDataAndCopy(row) {
      let id = row.id
      let raw_file_short_name = row.raw_file_short_name
      let step_name_display = row.step_name_display
      let child_step_name_display = row.child_step_name_display



      if(!id){
        this.$message({
          message: '复制失败',
          type: 'error'
        })
        return
      }
      let file_short_name = ''

      // 在这里发起请求获取数据
      // 假设使用 axios 进行异步请求
      let params = {
        'id':id
      }
      child_step_file(params)
      .then(res => {

        for (var element of raw_file_short_name) {

          // console.log(element);
          file_short_name+=element.word
        }


        let data =
        `【${step_name_display}】-【${child_step_name_display}】
        \n原始文件短名：${file_short_name}
        `

        for (var [index, element] of res.input_files_list.entries()) {
          data+=` \n输入${index+1}：${element.path}`
          console.log('Index:', index);
          console.log('Element:', element);
        }
        console.log(data);
        // return

        // this.handleData(val)
        //   this.$copyText(this.message).then(function (e) {
        //     alert('Copied')
        //   }, function (e) {
        //     alert('Can not copy')
        //   })



        // if (!navigator.clipboard.writeText) {
        //   console.log('非HTTPS情况下复制');
        // }

        //
        try {

          navigator.clipboard.writeText(data)
          .then(() => {
            console.log('数据已成功写入剪贴板');
            this.$message({
              message: '文件路径已经复制到剪贴板',
              type: 'success'
            })
          })
          .catch((error) => {
            this.$message({
              message: '复制失败',
              type: 'error'
            })
            console.error('写入剪贴板时发生错误:', error);
          });
        } catch (exceptionVar) {
          // this.$message({
          //     message: '非HTTPS情况下复制',
          //     type: 'info'
          //   })
          console.log('复制失败,可能非HTTPS情况下复制');
          this.fallbackCopyTextToClipboard(data); //输入框复制模式
        } finally {

        }
        //


          return



        this.$clipboard(data)
          .then(() => {
            console.log('复制成功');
            this.$message({
              message: '复制成功',
              type: 'success'
            })
          })
          .catch(() => {
            console.log('复制失败');
            this.$message({
              message: '复制失败',
              type: 'error'
            })
          });
      });
    },
    onCopy(e) {  // 复制成功
      this.$message({
        message: '复制成功',
        type: 'success'
      })
    },
    onError(e) { // 复制失败
      this.$message({
        message: '复制失败',
        type: 'error'
      })
    },

    // 批量修改状态
    edit() {
      if (!(this.multipleSelection.length > 0)) {
        this.$message({
          message: '请选择任务',
          type: 'error'
        });
        return
      }


      const step_key = this.batchEditData.step_key.every((value, index, arr) => {

        return value === this.batchEditData.step_key[0];
      });
      const child_step_key = this.batchEditData.child_step_key.every((value, index, arr) => {
        return value === this.batchEditData.child_step_key[0];
      });
      if (!step_key) {
        this.$message({
          message: '大步骤不一致',
          type: 'error'
        });
        return
      }
      if (!child_step_key) {
        this.$message({
          message: '小步骤不一致',
          type: 'error'
        });
        return
      }
      // this.batchEditData.status = '';
      this.batchEditing.status = '';

      this.createTask.edit = true

      child_step_statuses({
        'ids': this.batchEditing.ids.join(','),
      }).then(res => {
        this.batchEditData.child_step_key_status = res.results

        console.log(res.results, 'child_step_key_status')

      }).catch(err => {
        console.log(err)
      })
    },
    cancel_edit() {
      this.createTask.edit = false
    },
    //批量编辑
    submitFormEdit(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          //认领任务
          my_tasks_child_step_statuses(this.batchEditing)
            .then(res => {
              this.$message({
                message: '成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.edit = false;
              this.getList()
              // this.closeDialog('ruleForm')
              // this.getpreject()
            })
            .catch(err => {
              if (!err.hasError) {
                this.createTask.edit = false;
                this.getList()
              }
              // console.log(err);
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },


    // 认领
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          //认领任务
          if (this.debounce) {
            this.$message({
                message: '认领执行中',
                type: 'info'
              });
            return
          }
          this.debounce = true
          claim_task(this.ruleForm)
            .then(res => {
              this.debounce = false
              this.$message({
                message: '成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;
              this.getList()
              // this.closeDialog('ruleForm')
              // this.getpreject()
            })
            .catch(err => {
              this.debounce = false
              // this.$message({
              //   message: err.error_message,
              //   type: 'error'
              // });

              console.log(err);
              // this.getList()
            })
            .finally(() => {
              this.debounce = false
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    searchUser(email) {
      get_user({ 'email': email }).then(res => {
        console.log(res, 'user');
        this.user_options = res.data

      }).catch(err => {
        console.log(err)
      })
    },
    cancelsub() {
      this.createTask.dialogVisible = false
    },
    claimTask() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true

      this.ruleForm={ //认领选中
        // data_batches:'',//批次ID
        // step_key:"",//大步骤
        // child_step_key:"",//小步骤
        claim_type: "file",
        claim_method: "number",
        // claim_number:this.pageData.file_nums?"1":"",
        claim_number:"1",
        // handover_id:"",
      },


      this.claimable_databatches()
    },

    // patchGetSubStepStatus

    // 认领
    // /api/ld_labeling/my_tasks/claimable_child_steps/
    //  可认领批次
    claimable_databatches() {
      databatches({ 'sort': '-id', 'status': 'Created,Processing,Refuse' }).then(res => {
        this.claimableData.batchesList = res.results

      }).catch(err => {
        console.log(err)
      })
    },
    claimable_stepslist() {
      if (!this.ruleForm.data_batches) {
        return
      }
      claimable_steps({ 'data_batches_id': this.ruleForm.data_batches }).then(res => {
        this.claimableData.stepList = res.results
        // this.ruleForm.step_key = ''
      }).catch(err => {
        console.log(err)
      })
    },
    claimable_substepList() {
      if (!this.ruleForm.data_batches || !this.ruleForm.step_key) {
        console.log('claimable_substepList');
        return
      }
      claimable_child_steps({
        'data_batches_id': this.ruleForm.data_batches,
        'step_key': this.ruleForm.step_key
      }).then(res => {
        this.claimableData.subStepList = res.results
        console.log(this.claimableData.subStepList, 'substep')

      }).catch(err => {
        console.log(err)
      })
    },
    claimable_TaskDetail() {
      if (!this.ruleForm.data_batches || !this.ruleForm.step_key || !this.ruleForm.child_step_key) {
        console.log('claimable_TaskDetail');
        return
      }
      claimable_tasks({
        'data_batches_id': this.ruleForm.data_batches,
        'step_key': this.ruleForm.step_key,
        'child_step_key': this.ruleForm.child_step_key,

      }).then(res => {
        this.pageData = res


      }).catch(err => {
        console.log(err)
      })
    },

    // 认领结束

    get_stepList() {
      patchGetStep({
        'id': this.parameterData.data_batches_id
      }).then(res => {
        this.databStepList = res.results

        console.log(this.databStepList, 'step')

      }).catch(err => {
        console.log(err)
      })
    },
    get_substepList() {
      patchGetSubStep({
        'id': this.parameterData.data_batches_id,
        'step_key': this.parameterData.step_key,
        'claimable': true
      }).then(res => {
        this.databSubStepList = res.results

        console.log(this.databStepList, 'substep')

      }).catch(err => {
        console.log(err)
      })
    },
    get_substepListStatus() {
      patchGetSubStepStatus({
        'id': this.parameterData.data_batches_id,
        'step_key': this.parameterData.step_key,
        'child_step_key': this.parameterData.child_step_key,
      }).then(res => {
        this.databSubStepListStatus = res.results

        console.log(this.databStepList, 'substep')

      }).catch(err => {
        console.log(err)
      })
    },

    get_status_type() {
      databatches_enums().then(res => {
        this.databatches_enumsData = res.status.choices.filter((item) => {
          return item.value != 'Created'
        })
        console.log(res, '性质状态')
        this.checkList = this.databatches_enumsData.map(obj => obj.value);

      }).catch(err => {
        console.log(err)
      })
    },
    addErr(id) {
      add_label_error({ 'child_step_file': id }).then(res => {
        this.goDetail_ErrorDetai(res)

      }).catch(err => {
        console.log(err)
      })
    },
    getStatusStyle(status) {
      // 根据状态返回对应的样式对象 to do
      // if (status === 'Active') {
      //   return { color: 'green' };
      // } else if (status === 'Inactive') {
      //   return { color: 'red' };
      // }
      // 默认样式
      return {};
    },
    handleSelectionChange(val) {

      console.log(val)

      // step_name_display
      // child_step_name_display

      this.batchEditing.ids = []
      this.batchEditData.step_key = []
      this.batchEditData.child_step_key = []
      this.multipleSelection = val;
      // this.table_list = [];
      this.multipleSelection.forEach(item => {
        if (item.id) {
          this.batchEditing.ids.push(item.id)
          this.batchEditData.step_key.push(item.step_name_display)
          this.batchEditData.child_step_key.push(item.child_step_name_display)
        }
      });
      // console.log(this.multipleSelection);
    },

    // 获取批次
    get_databatches() {
      databatches({ 'sort': '-id' }).then(res => {
        this.databatchesData_batches = res.results

      }).catch(err => {
        console.log(err)
      })
    },



    getList() {
      my_tasks(this.parameterData).then(res => {
        console.log(this.tableData, 'my_tasks');

        this.tableData = JSON.parse(JSON.stringify(res.results ? res.results.task_list : []));
        this.statistics_infoData = res.results.statistics_info



      })
    },
    // setTime() {
    //   // 获取当前时间
    //   const currentDate = new Date();

    //   // 格式化当前时间为 'yyyy-MM-dd' 的字符串
    //   const currentDateString = currentDate.toISOString().split('T')[0];

    //   // 获取 31 天前的日期
    //   const thirtyOneDaysAgo = new Date();
    //   thirtyOneDaysAgo.setDate(currentDate.getDate() - 31);
    //   const thirtyOneDaysAgoString = thirtyOneDaysAgo.toISOString().split('T')[0];

    //   // 将 31 天前的日期作为认领日期范围的开始时间，当前日期作为结束时间
    //   this.parameterData.claim_time_after = thirtyOneDaysAgoString;
    //   this.parameterData.claim_time_before = currentDateString;
    // },
    // http://localhost:1024/labelingPlatform/substepDetail/13
    goDetail_ErrorDetai(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/errorDetail/' + row.id });

      } else {
        this.$message('id不存在无法进入详情页');
      }

    },
    goDetail_substepDetail(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/substepDetail/' + row.id,query: { form: 'myList' } });

      } else {
        this.$message('id不存在无法进入详情页');
      }

    },

    getCookie(name) {
      // const myCookie = getCookie('account');

      // 将 Cookie 字符串拆分为键值对数组
      const cookies = document.cookie.split(';');

      // 遍历数组查找指定名称的 Cookie
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();

        // 判断 Cookie 名称是否匹配
        if (cookie.startsWith(name + '=')) {
          // 返回 Cookie 值
          return cookie.substring(name.length + 1);
        }
      }

      // 如果未找到匹配的 Cookie，则返回空字符串
      return '';
    }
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


#erg {
  position: relative;
  top: 25px;
  left: 30px
}

#rlsl,
#jjr {
  position: relative;
  /* top:-28px; */
  left: -300px
}

.hidden-text {
  display: none;
}

#sy {
  position: relative;
  top: 0px;
  left: -45px;
}
</style>





