<template>
  <div id="tripDetail">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        Trip详情页
      </div>
      <table class="customers" >

        <tr>
          <td>客户</td>
          <td>
              <el-select filterable v-model="ruleForm.customer" style="width:160px"  @change="ruleForm.batches = '';ruleForm.trip = ''" >
                <el-option v-for="item in customersData" :label="item.name" :key="item.id" :value="item.id"> </el-option>
              </el-select>
          </td>
          <td>批次</td>
          <td>
            <el-select filterable v-model="ruleForm.batches"  style="width:160px" @change="ruleForm.trip = ''">
            <el-option v-for="item in databatchesData_batches" :label="item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>
          <td>Trip名称</td>
          <td>
            <el-select filterable v-model="ruleForm.trip" style="width:160px" >
            <el-option v-for="item in databatchesData_trip" :label="item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>
        </tr>
        <tr>



        </tr>
      </table>
      <el-divider class="custom-divider"></el-divider>

      <table class="customers">
        <tr>
          <td>客户</td>
          <td class="gray-cell">{{ tripDetail_data.customer_name }}</td>
          <td>文件数</td>
          <td class="gray-cell">{{ tripDetail_data.file_count }}</td>

        </tr>


        <tr>
          <td>批次</td>
          <td class="gray-cell">{{ tripDetail_data.data_batches_name }}</td>
          <td>总时长-分钟</td>
          <td class="gray-cell">{{ tripDetail_data.total_seconds?(tripDetail_data.total_seconds/60).toFixed(1): tripDetail_data.total_seconds }}</td>
        </tr>

        <tr>
          <td>TripID</td>
          <td class="gray-cell">{{ tripDetail_data.id }}</td>
          <td>总帧数</td>
          <td class="gray-cell">{{ tripDetail_data.total_frames }}</td>

        </tr>

        <tr>
          <td>Trip名称</td>
          <td>{{ tripDetail_data.name }}</td>
          <td>总人数</td>
          <td class="gray-cell">{{ tripDetail_data.total_work_count }}</td>
        </tr>

        <tr>
          <td>下发公司</td>
          <td>{{ tripDetail_data.issued_company_name }}</td>
          <td>总工时</td>
          <td class="gray-cell">{{ tripDetail_data.total_work_seconds?(tripDetail_data.total_work_seconds/3600).toFixed(1): tripDetail_data.total_work_seconds }}</td>

        </tr>

        <tr>
          <td>下发日期</td>
          <td>{{ tripDetail_data.issued_date }}
            {{ getWeekNumber(tripDetail_data.issued_date) }}
          </td>
          <td>统计执行时间</td>
          <td class="gray-cell">{{ tripDetail_data.statistics_update_time }}</td>
        </tr>

        <tr>
          <td>组长</td>
          <td>{{ tripDetail_data.manager_name }}</td>
        </tr>
        <tr>
            <td>当前状态</td>
            <td>
              <span v-if="tripDetail_data.status == 'Created'" style="color: blue;"> {{ tripDetail_data.status_display }}</span>
              <span v-if="tripDetail_data.status == 'Processing'" style="color: orange;"> {{ tripDetail_data.status_display }}</span>
              <span v-if="tripDetail_data.status == 'Finished'" style="color: green"> {{ tripDetail_data.status_display }}</span>
              <span v-if="tripDetail_data.status == 'Error'" style="color: red;"> {{ tripDetail_data.status_display }}</span>
              <span v-if="tripDetail_data.status == 'Canceled'" style="color: gray;"> {{ tripDetail_data.status_display }}</span>
              <span v-if="tripDetail_data.status == 'Refuse'" style="color: gray;"> {{ tripDetail_data.status_display }}</span>
            </td>
          </tr>

        <tr>
          <td>期待结束时间</td>
          <td>{{ tripDetail_data.expect_delivery_date }}
            {{ getWeekNumber(tripDetail_data.expect_delivery_date) }}
          </td>

        </tr>

        <tr>
          <td>实际结束时间</td>
          <td>{{ tripDetail_data.actual_delivery_date }}
            {{ getWeekNumber(tripDetail_data.actual_delivery_date) }}
          </td>


        </tr>
        <tr>
          <td>目录英文名</td>
          <td>{{ tripDetail_data.dir_name_en }}</td>
        </tr>
      </table>
      <table class="customers path-info">
        <thead>
          <tr>
            <td></td>
            <td>区域</td>
            <td>地址</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>源数据根目录</td>
            <td class="gray-cell">{{ tripDetail_data.raw_data_init_zone_name }}</td>
            <td class="gray-cell align-left">{{ tripDetail_data.raw_data_init_dir }}</td>

          </tr>
          <tr>
            <td>下载后根目录</td>
            <td class="gray-cell">{{ tripDetail_data.raw_data_download_zone_name }}</td>
            <td class="gray-cell align-left">{{ tripDetail_data.raw_data_download_dir }}</td>
          </tr>
          <tr>
            <td>下发根目录</td>
            <td>{{ tripDetail_data.issued_zone_name }}</td>
            <td class="align-left">{{ tripDetail_data.issued_dir }}</td>
          </tr>
          <tr>
            <td>交付根目录</td>
            <td>{{ tripDetail_data.delivery_data_zone_name }}</td>
            <td class="align-left">{{ tripDetail_data.delivery_data_dir }}</td>
          </tr>
        </tbody>


      </table>


      <el-button type="success" size="mini"   @click="edit();istop= true">编辑</el-button>
      <el-button type="success" size="mini" @click="statistics()">重新统计</el-button>
    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      步骤页签：<div style="margin-top: 20px">
      <el-radio-group v-model="tripStepKey" @change="handleRadioChange()" size="small">

        <el-radio-button v-for="item in getStepConfigData" :label="item.key"  :key="item.id" >{{item.name}}</el-radio-button>
      </el-radio-group>
    </div>
    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        大步骤信息
      </div>

      <table class="customers">
        <tr>
          <td>分包公司</td>
          <td>{{ step_data.issued_company_name }}</td>
          <td>下发日期</td>
          <td>{{ step_data.issued_date }}
            {{ getWeekNumber(step_data.issued_date) }}
          </td>
          <td>总人数</td>
          <td class="gray-cell">{{ step_data.total_work_count }}
          </td>
        </tr>
        <tr>
          <td>分包负责人</td>
          <td>{{ step_data.manager_name }}</td>
          <td>期待完成日期</td>
          <td>{{ step_data.expect_delivery_date }}
            {{ getWeekNumber(step_data.expect_delivery_date) }}
          </td>
          <td>总工时</td>
          <td class="gray-cell">{{ formattedTime(step_data.total_work_seconds) }}
          </td>
        </tr>
        <tr>
          <td>状态</td>
          <td :style="`color:${step_data.status_font_color};`">{{ step_data.status_display }}</td>
          <td>实际完成日期</td>
          <td>{{ step_data.actual_delivery_date }}
            {{ getWeekNumber(step_data.actual_delivery_date) }}
          </td>
          <td>统计执行时间</td>
          <td class="gray-cell">{{ step_data.statistics_update_time }}
            {{ getWeekNumber(step_data.statistics_update_time) }}
          </td>
        </tr>
      </table>
      <table class="customers">
        <tr>
          <td>下发根目录</td>
          <td>{{ step_data.issued_dir }}</td>
        </tr>
      </table>

      <el-button type="success" size="mini" style="margin-bottom:8px"  @click="edit();istop= false">编辑</el-button>
      <!-- 内容显示 -->
      <table class="customers">
        <tr>
          <td>内容显示：</td>
          <td>
                <el-checkbox v-model="content_fiftter.status" >状态</el-checkbox>
                <el-checkbox v-model="content_fiftter.err" >错误</el-checkbox>
                <el-checkbox v-model="content_fiftter.other" >其它</el-checkbox>
              </td>
        </tr>
        <tr>
          <td>列显示：</td>
          <td>
            <el-checkbox v-model="column_filter[item.key+'_'+item.id]" v-for="item in subStepConfigData" :key="item.id" :label="item.name_display"></el-checkbox>
          </td>
        </tr>

      </table>

      <el-button type="info" disabled  size="mini" @click="">创建文件</el-button>
      <el-button type="success" size="mini" @click="cxzc()">重新注册文件</el-button>
      <el-button type="danger" size="mini" @click="deleteFile()">删除文件</el-button>
      <el-button type="success" size="mini" @click="recheck_files()">重新检查文件</el-button>
      <el-button type="success" size="mini" @click="edit_jira()">重读JIRA结果</el-button>
      <el-button type="success" size="mini" @click="patch_edit()">批量改状态</el-button>

      <!-- table -->
      <el-table ref="stepTable_data" :data="fileListData" tooltip-effect="dark" border style="margin-top:10px" @selection-change="handleSelectionChange" :row-class-name="getRowClassName" :cell-style="getCellStyle">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55" align="center">
        </el-table-column>
        <el-table-column prop="project_number" label="文件短名" width="120" align="center">
          <template slot-scope="scope">
            <!-- <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span> -->
            <!-- customer_short_name -->
            <!-- {{ scope.row.name }} -->
            <!-- <div style="text-align: center;"> -->
              <span v-for="(item, index) in scope.row.name">
                <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
                <span v-else>{{ item.word }}</span>
              </span>
              <div><span v-if="!scope.row.is_exists" style="color: red;">丢失</span></div>
              <div><span v-if="scope.row.delete_time" style="color: red;">已删除</span></div>
            <!-- </div> -->
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="信息汇总" width="130" header-align="center">
          <template slot-scope="scope">

            时长：{{ scope.row.duration_seconds === null ? '' : formattedTime(scope.row.duration_seconds) }}
            <br />
            帧数：{{ scope.row.frames }}
            <br />
            下发：{{ step_data.issued_date }}


          </template>
        </el-table-column>


        <el-table-column :label="tripStepName" header-align="center">
            <el-table-column v-for="item in subStepConfigData" v-if="column_filter[item.key+'_'+item.id]" :label="item.name_display" :key="item.id" :column-key="item.key" width="150" header-align="center">
              <template slot-scope="scope" v-if="(scope.row.child_step[item.key] || {}).id">
                姓名：{{ (scope.row.child_step[item.key] || {}).manager_name }} {{ formattedTime((scope.row.child_step[item.key] || {}).total_work_seconds) }}<br>
                <span v-if="content_fiftter.status">状态：{{ (scope.row.child_step[item.key] || {}).status_display}}<br></span>
                <span v-if="content_fiftter.err">错误：
                  <span v-for="(item, index) in (scope.row.child_step[item.key] || {}).label_error">
                    <el-link  style="text-decoration: underline; color: blue;"   @click="goDetail_ErrorDetai(item)">{{ item.error_type_display ? item.error_type_display : '无' }}</el-link>&nbsp;
                  </span>
                  <br/>
                </span>
                <span v-if="content_fiftter.other">

                  Jira：<span v-if="(scope.row.child_step[item.key] || {}).jira_link">
                      <el-link style="text-decoration: underline; color: blue;"  :href="scope.row.child_step[item.key].jira_link" target="_blank">
                        <span >
                          {{ scope.row.child_step[item.key].jira_name }}
                        </span>

                      </el-link>
                    </span><br/>

                  输出：{{ (scope.row.child_step[item.key] || {}).output_file }}<br>
                </span>
                <el-button type="text" icon="el-icon-edit" @click="goDetail((scope.row.child_step[item.key] || {}).id)"></el-button>
              </template>
            </el-table-column>
        </el-table-column>
      </el-table>

    </el-card>

      <!-- 编辑 -->
      <el-dialog title="编辑" :visible.sync=" createTask.dialogVisible " width="650px">
        <el-form :model=" ruleFormEdit "  ref="ruleFormEdit" label-width="140px" class="demo-ruleForm"
            style="width: 600px">
          <!-- trip详情 编辑 -->
          <span v-if="istop">
            <el-form-item label="Trip名称" >
              <el-input v-model=" ruleFormEdit.name "></el-input>
            </el-form-item>
            <el-form-item label="下发公司" >
              <el-select filterable multiple v-model="ruleFormEdit.issued_company">
                <el-option v-for="item in companyListData" :label="item.short_name" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="下发日期" prop="issued_date">
              <el-date-picker
                v-model="ruleFormEdit.issued_date"
                type="date"
                placeholder="下发日期"
                value-format="yyyy-MM-dd">
              </el-date-picker>
              {{ getWeekNumber(ruleFormEdit.issued_date) }}
            </el-form-item>
            <el-form-item label="组长">
              <el-select
                v-model=" ruleFormEdit.manager_id "
                filterable
                remote
                placeholder="请输入邮箱"
                :remote-method=" searchUser ">
                <el-option
                  v-for="  item   in   user_options  "
                  :key=" item.id "
                  :label=" item.name "
                  :value=" item.id ">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="当前状态" prop="status">
              <el-select v-model="ruleFormEdit.status" style="width:480px">
                <el-option v-for="item in trip_status_list" :key="item.value" :label="item.display" :value="item.value" > </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="期待结束时间" prop="start_date">
              <el-date-picker
                v-model="ruleFormEdit.expect_delivery_date"
                type="date"
                placeholder="期待结束时间"
                value-format="yyyy-MM-dd">
              </el-date-picker>
              {{ getWeekNumber(ruleFormEdit.expect_delivery_date) }}
            </el-form-item>

            <el-form-item label="实际结束时间" prop="start_date">
              <el-date-picker
                v-model="ruleFormEdit.actual_delivery_date"
                type="date"
                placeholder="实际结束时间"
                value-format="yyyy-MM-dd">
              </el-date-picker>
              {{ getWeekNumber(ruleFormEdit.actual_delivery_date) }}
            </el-form-item>
            <el-form-item label="目录英文名" >
              <el-input v-model="ruleFormEdit.dir_name_en"></el-input>
            </el-form-item>
            <el-form-item label="下发根目录" required>
              <el-col :span="8">
                <el-form-item >
                  <el-select v-model="ruleFormEdit.issued_zone" placeholder="请选择域">
                    <el-option
                      v-for="item in agent_zones"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="16">
                <el-form-item prop="issued_dir" :rules="[{ required: true, message: '请输入下发根目录', trigger: 'blur' }]">
                  <el-input v-model="ruleFormEdit.issued_dir" placeholder="请输入文件路径"></el-input>
                </el-form-item>

              </el-col>
            </el-form-item>

            <el-form-item label="交付根目录" >
              <el-col :span="8">
                <el-select v-model="ruleFormEdit.delivery_data_zone" placeholder="请选择域">
                  <el-option
                    v-for="item in agent_zones"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
              </el-col>
              <el-col :span="16"><el-input v-model="ruleFormEdit.delivery_data_dir" placeholder="请输入文件路径"></el-input></el-col>
            </el-form-item>
          </span>
          <!-- 大步骤信息 编辑 -->
          <span v-if="!istop">
              <el-form-item label="分包公司" >
                <el-select filterable multiple v-model="step_data.issued_company">
                  <el-option v-for="item in companyListData" :label="item.short_name" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="分包负责人">
                <el-select
                  v-model=" step_data.manager_id "
                  filterable
                  remote
                  placeholder="请输入邮箱"
                  :remote-method=" searchUser ">
                  <el-option
                    v-for="  item   in   user_options  "
                    :key=" item.id "
                    :label=" item.name "
                    :value=" item.id ">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="状态" prop="status">
                <el-select v-model="step_data.status" style="width:480px">
                  <el-option v-for="(value,key,index) in step_data.status_list" :key="key" :label="value.name" :value="key" > </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="下发时间" prop="start_date">
              <el-date-picker
                v-model="step_data.issued_date"
                type="date"
                placeholder="下发时间"
                value-format="yyyy-MM-dd">
              </el-date-picker>
              {{ getWeekNumber(step_data.issued_date) }}
            </el-form-item>
            <el-form-item label="期待完成日期" prop="start_date">
              <el-date-picker
                v-model="step_data.expect_delivery_date"
                type="date"
                placeholder="期待完成日期"
                value-format="yyyy-MM-dd">
              </el-date-picker>
              {{ getWeekNumber(step_data.expect_delivery_date) }}
            </el-form-item>
            <el-form-item label="实际结束时间" prop="start_date">
              <el-date-picker
                v-model="step_data.actual_delivery_date"
                type="date"
                placeholder="实际结束时间"
                value-format="yyyy-MM-dd">
              </el-date-picker>
              {{ getWeekNumber(step_data.actual_delivery_date) }}
            </el-form-item>
            <el-form-item label="下发根目录" prop="issued_dir"  :rules="[{ required: true, message: '请选择下发根目录', trigger: 'change' }]">
              <el-input v-model="step_data.issued_dir"></el-input>
            </el-form-item>



          </span>

        </el-form>
        <!-- 表单结束 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click=" cancelsub ">取 消</el-button>
          <el-button type="primary" @click=" submitForm('ruleFormEdit') ">确 定</el-button>
        </span>
      </el-dialog>
      <!-- 重读jira -->
      <el-dialog title="重读jira" :visible.sync=" createTask.jira " width="650px">
        <el-form :model=" ruleFormJira "  ref="ruleFormJira" label-width="140px" class="demo-ruleForm"
            style="width: 600px">
            <el-form-item label="子任务" prop="id" :rules="[{ required: true, message: '请选择子任务', trigger: 'change' }]">
              <el-select filterable  v-model="ruleFormJira.id">
                <el-option v-for="item in ruleFormJiraSubstepDetail" :label="item.name_display" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="Trip总任务URL" prop="jira_link" :rules="[{ required: true, message: '请输入Trip总任务UR', trigger: 'change' }]">
              <el-input v-model=" ruleFormJira.jira_link "></el-input>
            </el-form-item>


        </el-form>
        <!-- 表单结束 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click=" cancelsubJira ">取 消</el-button>
          <el-button type="primary" @click=" submitFormJira('ruleFormJira') ">确 定</el-button>
        </span>
      </el-dialog>

    <!-- 批量改状态 -->
    <el-dialog title="批量修改" :visible.sync="createTask.patchEditVisible" width="650px">
      <el-form :model="patchEdit" v-if="createTask.patchEditVisible" ref="patchEdit" label-width="140px" class="demo-ruleForm" style="width: 600px">
        <el-form-item label="文件数:">
          {{ patchEdit.ids.length }}
        </el-form-item>
        <el-form-item label="子任务:" prop="child_step" :rules="[{ required: true, message: '请选择子任务', trigger: 'change' }]">
          <el-select filterable v-model="patchEdit.child_step" @change="get_child_step_status();patchEdit.status = ''">
            <el-option v-for="item in subStepConfigData" :label="item.name_display"
              :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="新状态:"  prop="status" :rules="[{ required: true, message: '请选择状态', trigger: 'change' }]">
          <el-select filterable v-model="patchEdit.status">
            <el-option v-for="(value, key) in get_child_step_status_list" :label="value.name"
              :value="key"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click=" cancel_edit()">取 消</el-button>
        <el-button type="primary" @click=" submitFormEdit('patchEdit')">确 定</el-button>
      </span>
    </el-dialog>
    <!--  -->

  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import {
  customers,
  databatches,
  tripList,
  tripDetail,
  tripDetail_get_step_config,
  substepDetail,
  trip_page_fileList,
  get_user,
  edit_tripDetail,
  register_file,
  delete_file,
  statistics_trip,
  check_files,
  getCompanys,
  get_trip_status_list,
  read_jira,
  substepDetailForOne,
  trip_patch_statuses,
  trip_step_edit,
  agent_zone_list,
} from '@/api/labeling_ldp.js'

import moment from 'moment';

export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {
    return {
      istop:true,//上半部分编辑
      //
      createTask: {
        dialogVisible: false,//新建
        jira:false,//重读jira
        patchEditVisible:false,//批量
      },
      ruleFormJiraSubstepDetail:[],
      ruleFormEdit: {
        customer: '',
        issued_company: []
      },
      ruleFormJira:{
        id:'',
        jira_link:'',
        // "jira_link": "https://liangdao.atlassian.net/jira/software/projects/DLMC/boards/45?selectedIssue=DLMC-12906&text=LJ19537_20230421_013555_76-85"
      },
      patchEdit:{//批量编辑参数
        ids: [
        ],
        status: '',
        child_step: '',
        trip: ''
      },
      user_options:[],


      // timer: null,
      // counter: 0,
      // set_trip_id: '',
      data: [],
      databatches_detail: {},
      customersData:[],
      databatchesData_batches:[],
      databatchesData_trip:[],
      tripDetail_data:{},

      ruleForm:{
        customer:'',
        batches:'',
        trip:''

      },
      step_data:{},
      stepTable_data:{},
      content_fiftter:{
        status:true,
        err:true,
        other:true,
        // pre:true,
        // label:true,
        // qa:true,
        // last:true,
      },
      column_filter: {},
      tripStepKey:'',
      tripStepName:'',//大步骤名
      tripStepId:'',//大步骤ID
      getStepConfigData:[],//大步骤配置
      subStepConfigData:[],//小步骤配置
      fileListData: [],
      multipleSelection: [],
      companyListData: [],
      trip_status_list: [],
      get_child_step_status_list: [],
      agent_zones: [],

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
    'ruleForm.customer': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // console.log('下拉ruleForm.customer', new_val, old_val)
        this.get_databatches()
      }
    },
    'ruleForm.batches': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // console.log('下拉ruleForm.batches', new_val, old_val)
        this.get_tripList()
      }
    },
    'ruleForm.trip': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // console.log('下拉ruleForm.trip', new_val, old_val)
        this.changeTrip(new_val)
      }
    }
  },
  created() {
    this.get_agent_zone_list()
    this.getCompanyList()
    this.init_trip_id()//处理初始化值
    this.getTripStatusList()
    this.searchUser()


  },
  // mounted() {

  //   this.timer = setInterval(() => {

  //     this.setStep()

  //     clearInterval(this.timer);
  //   }, 1000);
  // },
  methods: {
    // 获取所有空间域下拉列表
    get_agent_zone_list() {
      agent_zone_list().then(res => {
        console.log(res, 'agent_zone_list');
        this.agent_zones = res.results;
      }).catch(err => {
        console.log(err)
      })
    },
    //批量改状态
    submitFormEdit(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          trip_patch_statuses(this.patchEdit)
            .then(res => {
              this.$message({
                message: '成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.patchEditVisible = false;
              this.getList()
              // this.changeTrip(this.ruleForm.trip)//获取trip详情
              // this.closeDialog('ruleForm')
              // this.getpreject()
            }).catch(err => {
              if (!err.hasError) {
                this.createTask.patchEditVisible = false;
                this.getList();
              }
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    //重读jira 获取小步骤
    jira_sub(){
      //清空原有数据
      this.ruleFormJira.id = ''
      this.ruleFormJiraSubstepDetail=[]


      // this.tripStepId  1549
      substepDetail({'step_id':this.tripStepId,'categories':'background'}).then(res => {


        this.ruleFormJiraSubstepDetail =JSON.parse(JSON.stringify(res.results));
        this.ruleFormJira.id= this.ruleFormJiraSubstepDetail[0].id||'';
        // console.log( this.ruleFormJira.id,' this.ruleFormJira.id');
        console.log(res,'jira_sub');
      }).catch(err => {
        // console.log(err)
      })

    },
    getRowClassName({ row }) {
      return row.delete_time ? 'deleted-row' : '';
    },
    getCellStyle({ row, column, rowIndex, columnIndex }) {
      // console.log('row,column', row, column, rowIndex, columnIndex);
      return row.child_step[column.columnKey]? `color: ${row.child_step[column.columnKey].status_font_color};` : ''
    },
    // 秒转化时间
    formattedTime(seconds) {
      if (!seconds) {
        return seconds
      }
      seconds = Math.floor(seconds)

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
    // 星期
    getWeekNumber(dateString) {
      if (dateString) {
        const date = moment(dateString, 'YYYY-MM-DD');
        const weekNumber = date.isoWeek();
        return ` CW${weekNumber}`;
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
      // this.filtersData[0].value = this.multipleSelection
      console.log(this.multipleSelection);
    },
    // 获取公司信息列表
    getCompanyList() {
      getCompanys().then(res => {
        console.log(res, '获取公司信息列表')
        this.companyListData = res.data
      }).catch(err => {
        console.log(err)
      })
    },
    //获取trip状态列表
    getTripStatusList() {
      get_trip_status_list().then(res => {
        console.log(res, '获取trip状态列表')
        this.trip_status_list = res.status.choices
      }).catch(err => {
        console.log(err)
      })
    },
    // 重新统计
    statistics() {
      statistics_trip(this.ruleForm.trip).then(res => {
        this.$message({
          message: '后台正在重新统计,大约5分钟后刷新查看',
          type: 'success'
        });
      }).catch(err => {
        // console.log(err)
      })
    },
    cxzc(){
      register_file(this.tripStepId).then(res => {
        // 重新注册文件是异步任务不用自动刷新文件列表
        // this.getFileList();
        this.$message({
          message: '重新注册已执行',
          type: 'success'
        });

      }).catch(err => {
        console.log(err)
      })
    },
    deleteFile(){
      if (this.multipleSelection.length < 1) {
        this.$message({
          message: '请选中文件',
          type: 'warning'
        });
        return
      }
      let idList = []
      this.multipleSelection.forEach(item => {
        if (item.id) {
          idList.push(item.id)
        }
      });
      delete_file(idList.join(',')).then(res => {
        this.getFileList();
        this.$message({
                message: '已经删除',
                type: 'success'
              });

      }).catch(err => {
        console.log(err)
      })
    },
    // 重新检查文件
    recheck_files() {
      check_files(this.tripStepId).then(res => {
        this.$message({
          message: '后台正在重新检查',
          type: 'success'
        });
      }).catch(err => {
        console.log(err)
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
    //批量改状态
    cancel_edit(){
        this.createTask.patchEditVisible = false
    },
    cancelsub(){
        this.createTask.dialogVisible = false

        this.step_data= this.ruleFormEdit[this.tripStepKey]; //大步骤信息

    },

    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleFormEdit =JSON.parse(JSON.stringify(this.tripDetail_data));

    },
    //批量改状态
    patch_edit() {
      if (this.multipleSelection.length < 1) {
        this.$message({
          message: '请选中文件',
          type: 'warning'
        });
        return
      }
      let idList = []
      this.multipleSelection.forEach(item => {
        if (item.id) {
          idList.push(item.id)
        }
      });
      this.patchEdit.ids = idList

      this.patchEdit.trip = this.$route.query.id ? this.$route.query.id : ''
      this.patchEdit.child_step = '';
      this.patchEdit.status = '';

      this.createTask.patchEditVisible = true

      // this.ruleFormEdit =JSON.parse(JSON.stringify(this.tripDetail_data));
    },

    // 编辑模块
    submitForm(formName) {



      // this.step_data= this.tripDetail_data[this.tripStepKey]; //大步骤信息

      this.$refs[formName].validate(valid => {
        if (valid) {


          //大步骤编辑
          if (!this.istop) {
            // this.ruleFormEdit[this.tripStepKey] =  this.step_data
            let tripStepKeyNow =  this.tripStepKey

            trip_step_edit(this.step_data)
            .then(res => {
              this.$message({
                message: '编辑成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;
              // this.changeTrip(this.ruleForm.trip)

              tripDetail({'id':this.ruleForm.trip}).then(res => {
                console.log(res, '111');
                this.tripDetail_data = res
                this.step_data=  JSON.parse(JSON.stringify(this.tripDetail_data[this.tripStepKey])); ; //大步骤信息
              }).catch(err => {
                console.log(err)
              })



              // setTimeout(() => {
              //   this.tripStepKey =  tripStepKeyNow
              //   this.setStep(tripStepKeyNow)// 恢复当前大步骤
              //   console.log(tripStepKeyNow,'后续');
              // }, 1100)

            })
            .catch(err => {
              if (!err.hasError) {
                this.createTask.dialogVisible = false;
                this.changeTrip(this.ruleForm.trip)
              }
              // console.log(err);
              // this.getList()
            });

          }else{
            edit_tripDetail(this.ruleFormEdit)
            .then(res => {
              this.$message({
                message: '编辑成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;
              this.changeTrip(this.ruleForm.trip)//获取trip详情

            })
              .catch(err => {
                if (!err.hasError) {
                  // 刷新列表页
                  this.createTask.dialogVisible = false;
                  this.changeTrip(this.ruleForm.trip)//获取trip详情
                }
                // console.log(err);
                // this.getList()
            });
          }
          //


        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    edit_jira() {
      // 重读jira
      this.createTask.jira = true
      this.jira_sub()

      if (this.step_data.jira_link) {
        this.ruleFormJira.jira_link = this.step_data.jira_link
      }

    },
    cancelsubJira(){
      this.createTask.jira = false
    },
    // 重读jira
    submitFormJira(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          read_jira(this.ruleFormJira)
            .then(res => {
              this.$message({
                message: '正在重读jira，请稍后刷新查看',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.jira = false;
              this.getFileList();
              // this.changeTrip(this.ruleForm.trip)//获取trip详情

            })
            .catch(err => {
              if (!err.hasError) {
                this.createTask.jira = false;
                this.getFileList();
              }
              // this.$message({
              //   message: err.message,
              //   type: 'error'
              // });

              // console.log(err);
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    get_child_step_status(){
      console.log(this.subStepConfigData,this.patchEdit,'this.patchEdit');

      // substepDetailForOne

      substepDetailForOne(this.patchEdit.child_step).then(res => {
        console.log(res,'substepDetailForOne');
        this.get_child_step_status_list = res.status_list


      }).catch(err => {
        console.log(err)
      })
    },
    // 跳转到详情页
    goDetail(id) {
      if (id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/substepDetail/' + id });

      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },
    handleRadioChange() {
      console.log('handleRadioChange');


      this.step_data = {};
      this.fileListData = [];
      // this.$refs.stepTable_data.data = [];
      this.tripStepName = '';
      this.subStepConfigData = [];
      // console.log('页签变化', this.tripStepKey, val)
      if (!this.tripStepKey) {
        return
      }
      this.setStep()
      this.getSubStepConfig()
    },

    setStep(isEdited) {
      console.log('setStep',isEdited);
      if (isEdited) {
        this.tripStepKey = isEdited
      }
      if (!this.tripStepKey) {
        return
      }
      this.step_data= this.tripDetail_data[this.tripStepKey]; //大步骤信息

      console.log('大步骤页签改变了，当前选中的值为：', this.tripStepKey,this.tripDetail_data[this.tripStepKey]);
      // 修改步骤名字
      this.getKeyObject()
      // this.tripStepName = obj.name
      // console.log(obj,'obj');
      // this.tripStepId = obj.id

       // 获取小步骤列表
      // this.getSubStepConfig()
      this.getFileList()

    },


    getKeyObject(){
      let value = this.tripStepKey;
      const targetObj = this.getStepConfigData.find(obj => obj.key === value);

      if (targetObj) {
        const { name, id } = targetObj;
        // console.log(`Name: ${name}, Age: ${id}`);
        this.tripStepId = id
        this.tripStepName = name
      }
      // return targetObj
    },
    getList(){
      this. getFileList()
    },

    getFileList(){

      let param = {
        'step_id':this.tripStepId,
        'trip_id':this.ruleForm.trip
      }
      trip_page_fileList(param).then(res => {
        this.fileListData = res.results || []
        // this.fileListData = res
        // const clonedData = JSON.parse(JSON.stringify(res.results));
        // // let data = res.results
        // this.subStepConfigData = []
        // this.subStepConfigData= [...res.results];
        console.log(res,'getSubStepConfig///');
      }).catch(err => {
        console.log(err)
      })
    },
    getSubStepConfig() {
      this.column_filter = {};
      substepDetail({'step_id':this.tripStepId}).then(res => {
        this.subStepConfigData = res.results
        this.subStepConfigData.forEach(item => {
          this.$set(this.column_filter,item.key+'_'+item.id,true)
        })
        // console.log('this.column_filter', this.column_filter)
        // const clonedData = JSON.parse(JSON.stringify(res.results));
        // // let data = res.results
        // this.subStepConfigData = []
        // this.subStepConfigData= [...res.results];
        // console.log(this.subStepConfigData,'getSubStepConfigthis');
      }).catch(err => {
        console.log(err)
      })
    },
    changeTrip(trip_id) {
      if (!trip_id) {
        return
      }
      this.$router.push(`${this.$route.path}?id=${trip_id}`)
      // console.log('changeTrip', trip_id)
      tripDetail({'id':trip_id}).then(res => {
        console.log(res, '111');
        this.ruleForm.customer = res.customer * 1
        this.ruleForm.batches = res.data_batches * 1
        this.ruleForm.trip = res.id * 1
        this.tripDetail_data = res

        this.getStepConfig(trip_id)

      }).catch(err => {
        console.log(err)
      })

    },


    // trip列表
    get_tripList() {
      if (!this.ruleForm.batches) {
        return
      }
      this.databatchesData_trip = []
      // this.ruleForm.trip = ''
      tripList({'data_batches':this.ruleForm.batches}).then(res => {
        this.databatchesData_trip = res.results
        console.log(res, 'get_tripList');

      }).catch(err => {
        console.log(err)
      })
    },


    // 获取批次
    get_databatches() {
      if (!this.ruleForm.customer) {
        return
      }
      this.databatchesData_batches = []
      this.databatchesData_trip = []
      databatches({'sort':'-id','customer':this.ruleForm.customer}).then(res => {
        this.databatchesData_batches = res.results

      }).catch(err => {
        console.log(err)
      })
    },

    // 获取客户
    get_customers() {
      this.customersData = []
      this.databatchesData_batches = []
      this.databatchesData_trip = []
      customers().then(res => {
        console.log(res,'customers');
        this.customersData = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    getStepConfig(id = this.ruleForm.trip){
      this.tripStepKey = '';
      this.tripStepName = '';
      this.getStepConfigData = [];
      this.step_data = {};
      this.subStepConfigData = [];
      this.fileListData = [];
      console.log('this.tripStepKey-stepConfig', this.tripStepKey)
      tripDetail_get_step_config({'id':id}).then(res => {
        console.log(res,'tripDetail_get_step_config');
        this.getStepConfigData = res.results
        if (res.results.length) {
          this.tripStepKey = res.results[0].key
          this.handleRadioChange()
        }
        // console.log('this.tripStepKey', this.tripStepKey)
      }).catch(err => {
        console.log(err)
      })
    },
    // 跳转到错误详情页
    goDetail_ErrorDetai(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/errorDetail/' + row.id });
      } else {
        this.$message('id不存在无法进入详情页');
      }

    },
    // 接收id后初始化
    init_trip_id() {
      this.get_customers();
      console.log('this.$route.query.id', this.$route.query.id)
      if (!this.$route.query.id) {
        // 直接点击导航标签进到此页默认不加载数据
        // http://jira.liangdao.ai/browse/LDP-128
        return
      }
      const id = this.$route.query.id;
      this.ruleForm.trip = id
      console.log(id); // 输出路由传递的 id 值
    },
    // 初始化条件
    // init_trip_ihandle(){

    //   this.get_customers()
    //   this.get_databatches()
    //   this.get_tripList()

    // }

  },
  // beforeDestroy() {
  //   clearInterval(this.timer);
  // }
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

.path-info thead td:nth-child(n+1) {
	background: rgba(137, 207, 240, 0.6);
	text-align: center;
}

.path-info tr td:nth-child(1) {
	background: rgba(137, 207, 240, 0.6);
	text-align: center;
}
.path-info tbody tr td:nth-child(n+2) {
	background: #FFF;
	text-align: center;
}

#moduledtail button {
  margin-right: 20px;
}

/* 分隔样式 */
.custom-divider {
  border-top: 2px solid blue;
}
.gray-cell {
  background-color: #ccc !important; /* 灰色背景颜色 */
}

.align-left {
  text-align: left !important; /* 左对齐 */
}
html #tripDetail .el-table >>> .deleted-row {
  background-color: #ccc;
}
</style>
