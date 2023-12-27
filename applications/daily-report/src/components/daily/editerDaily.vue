<template>
  <div id="editerDaily-content">
    <el-dialog id="editerDaily1"
      :title="editerDailyProps.title+` `+ruleForm.date1"
      :close-on-click-modal="false"
      :visible.sync="editerDailyProps.dialogVisible"
      width="1200px"
      tooltip-effect="dark"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <!-- 表格数据 -->
      <div v-if="!editer.dialogVisible">
        <el-form :model="ruleForm" :inline="true" :rules="rules" ref="ruleForm" class="demo-ruleForm" size="mini"
          v-loading="loading"
          element-loading-text="自动拉取日报"
          element-loading-spinner="el-icon-loading"
          element-loading-background="rgba(0, 0, 0, 0.8)">
          <el-form-item label="用户组名称" prop="region" label-width="100px" v-show="false">
            <el-select v-model="ruleForm.department" placeholder="请选择用户组名称">
              <el-option :label="func_reviewers_info.user_department.department"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="姓名" prop="region" v-show="false">
            <el-select v-model="ruleForm.region" placeholder="请选择姓名">
              <el-option :label="ruleForm.region"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="日期" prop="date1" v-show="false">
            <el-date-picker
              disabled
              v-model="ruleForm.date1"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择日期"
              @change="changeDate"
              :readonly="editerDailyProps.type !== 'writeUp'"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>

          <el-button type="info" size="mini" class="jira-import"
            icon="el-icon-upload2"
            plain
            :disabled="ruleForm.date1 == defaultDate?false:true"
            @click="importJiraTask"
            v-if="!editerDailyProps.row && editerDailyProps.type !== 'writeUp'">自动导入jira任务</el-button>
          <br>

          <div class="table-area">
            <el-table
              size="mini"
              :data="tableData"
              style="width: 100%"
              height="360px"
              :header-cell-class-name="headerCellClassName"
              :default-sort = "{prop: 'date', order: 'descending'}">
              <el-table-column
                type="index"
                label="序号"
                sortable
                fixed
                width="70">
              </el-table-column>
              <el-table-column
                label="项目名称"
                width="180">
                <template slot-scope="scope">
                  <!-- <el-select v-model="scope.row.projectkey" @change="changeProjectkey(scope.row)" placeholder="请选择项目" v-if="scope.row.type == 'add'" size="mini">
                    <el-option
                      v-for="item in filterProjects()"
                      :key="item.projectkey"
                      :label="item.name"
                      :value="item.projectkey">
                    </el-option>
                  </el-select> -->
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <!-- <span v-else>{{ scope.row.projectkey }}</span> -->
                  <span v-else>{{ filterTableValue('project_name','project_key',scope.row.projectkey,filterProjectsAll()) }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="项目缩写"
                width="120">
                <template slot-scope="scope">
                  <!-- <el-select v-model="scope.row.projectkey" readonly @change="changeProjectkey(scope.row)" placeholder="请选择项目" v-if="scope.row.type == 'add'" size="mini">
                    <el-option
                      v-for="item in filterProjects()"
                      :key="item.projectkey"
                      :label="item.projectkey"
                      :value="item.projectkey">
                    </el-option>
                  </el-select> -->
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{  filterTableValue('project_key','project_key',scope.row.projectkey,filterProjectsAll()) }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="售前项目名称"
                show-overflow-tooltip
                width="180">
                <template slot-scope="scope">
                  <!-- <el-select v-model="scope.row.secprojectname" :disabled="!hassecprojectname(scope.row.projectkey)" placeholder="请选择项目" v-if="scope.row.type == 'add'" size="mini">
                    <el-option
                      v-for="item in secprojectList.filter((item)=>{return ((item.status !== '已关闭')&&(item.status !== '暂停')&&(item.level ==2))})"
                      :key="item.name"
                      :label="item.name"
                      :value="item.name">
                    </el-option>
                  </el-select> -->

                  <!-- <el-input size="mini" v-model.trim="scope.row.secprojectname" :disabled="!hassecprojectname(scope.row.projectkey)" v-if="scope.row.type == 'add'" placeholder="请输入内容"></el-input> -->

                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else-if="!hassecprojectname(scope.row.projectkey)"></span>
                  <span v-else>{{ scope.row.secprojectname }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="任务"
                width="180">
                <template slot-scope="scope">
                  <!-- <el-input size="mini" v-model.trim="scope.row.summary" v-if="scope.row.type == 'add'" placeholder="请输入内容"></el-input> -->
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{ scope.row.summary }}</span>

                </template>
              </el-table-column>
              <el-table-column
                prop="timeType"
                label="工时类型"
                width="180">
                <template slot-scope="scope">
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{ scope.row.worktype }}</span>
                  <!-- <el-select v-else v-model="scope.row.worktype" placeholder="请选择工时类型" size="mini">
                    <el-option
                      v-for="item in workTypes"
                      :key="item"
                      :label="item"
                      :value="item">
                    </el-option>
                  </el-select> -->
                </template>
              </el-table-column>
              <el-table-column
                label="正常工时(小时)"
                width="180">
                <template slot-scope="scope">
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{ scope.row.normaltime }}</span>
                  <!-- <el-input-number v-else v-model="scope.row.normaltime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="24"></el-input-number> -->
                </template>
              </el-table-column>
              <el-table-column
                prop="overtime"
                label="加班工时(小时)"
                width="180">
                <template slot-scope="scope">
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{ scope.row.overtime }}</span>
                  <!-- <el-input-number v-else v-model="scope.row.overtime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="24"></el-input-number> -->
                </template>
              </el-table-column>
              <el-table-column
                label="状态"
                width="120">
                <template slot-scope="scope">
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{ scope.row.status }}</span>
                  <!-- <el-select v-else v-model="scope.row.status" placeholder="请选择任务状态" size="mini">
                    <el-option
                      v-for="item in taskStatus"
                      :key="item"
                      :label="item"
                      :value="item">
                    </el-option>
                  </el-select> -->
                </template>
              </el-table-column>
              <el-table-column
                label="进展描述"
                width="350">
                <template slot-scope="scope">
                  <span v-if="scope.row.type == 'add-row'"></span>
                  <span v-else>{{ scope.row.comments }}</span>
                  <!-- <el-input size="mini" v-else v-model="scope.row.comments"  placeholder="请输入内容"></el-input> -->
                </template>
              </el-table-column>
              <el-table-column
                prop="address"
                fixed="right"
                label="操作"
                width="120"
                :formatter="formatter">
                <template slot-scope="scope">
                  <!-- <el-link
                    type="primary"
                    v-if="scope.row.type == 'add-row'"
                    @click="handleAdd(scope.$index, scope.row)"
                  >新增一条</el-link>
                  <span v-else> -->
                  <span v-if="scope.row.type !== 'add-row'">
                    <el-link
                    type="danger"
                    @click="handleDelete(scope.$index, scope.row)"
                  >删除</el-link>
                  <el-link
                    type="primary"
                    @click="handleEdit(scope.$index, scope.row)"
                  >编辑</el-link>
                  </span>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <div class="create-btn-area">
            <div class="create-btn" @click="handleAdd(tableData.length-1, {})">
              <i class="el-icon-circle-plus-outline"></i>
              <span class="title">新增条例</span>
            </div>
          </div>

          <div class="submitForm">
            <span v-if="!notTodayTask && !editerDailyProps.row" style="font-size:10px;color:red;line-height: 28px;margin-right: 10px;">* 所选日期已经提交过日报</span>
            <el-button size="mini" @click="closeDialog">取消</el-button>
            <el-button size="mini" :disabled="!notTodayTask && !editerDailyProps.row" type="primary" @click="submitForm('ruleForm')" :loading="btnloading">{{editerDailyProps.row?"保存":"创建"}}</el-button>
          </div>
        </el-form>
      </div>
      <!-- 编辑/新增一条 -->
      <div v-if="editer.dialogVisible" class="change-table-data">
      <span class="to-back" @click="toBack">返回上一级</span>
        <el-form :model="tableData[editerData.index]"  :disabled="changeDisabled(tableData[editerData.index].projectkey)" ref="ruleForm2" label-width="115px" class="demo-ruleForm" size="mini">
          <div style="display: flex;">
              <el-form-item  style="flex: 1;" label="项目名称"  prop="projectkey" :rules="[{ required: true, message: '请选择项目', trigger: 'blur' }]">
              <el-select v-model="tableData[editerData.index].projectkey" @change="changeProjectkey(tableData[editerData.index])" placeholder="请选择项目"  size="mini">
                <el-option
                  v-for="item in filterProjects()"
                  :key="item.project_key"
                  :label="item.project_name"
                  :value="item.project_key">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item   style="flex: 1;" label="项目缩写" :rules="[{ required: true, message: '请选择项目', trigger: 'blur' }]">
              <el-select v-model="tableData[editerData.index].projectkey" @change="changeProjectkey(tableData[editerData.index])" placeholder="请选择项目"  size="mini">
                <el-option
                  v-for="item in filterProjects()"
                  :key="item.project_key"
                  :label="item.project_key"
                  :value="item.project_key">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item style="flex: 1;" label="售前项目名称" prop="secprojectname" :rules="[{ required: hassecprojectname(tableData[editerData.index].projectkey), message: '请选择项目', trigger: 'blur' }]">
              <el-select v-model="tableData[editerData.index].secprojectname" :disabled="!hassecprojectname(tableData[editerData.index].projectkey)" placeholder="请选择项目"  size="mini">
                <el-option
                  v-for="item in secprojectList.filter((item)=>{return ((item.status !== '已关闭')&&(item.status !== '暂停')&&(item.level ==2))})"
                  :key="item.name"
                  :label="item.name"
                  :value="item.name">
                </el-option>
              </el-select>
            </el-form-item>
          </div>
            <el-form-item label="任务" prop="summary"  :rules="[{ required: true, message: '请输入任务', trigger: 'blur' }]">
              <!-- <el-input size="mini" type="textarea" :rows="5"  v-model="tableData[editerData.index].comments"  placeholder="请输入内容"></el-input> -->
              <el-input size="mini" type="textarea" :rows="5"  v-model="tableData[editerData.index].summary"  placeholder="请输入内容"></el-input>
            </el-form-item>
          <div style="display: flex;">
            <el-form-item  style="flex: 1;" label="工时类型" prop="worktype" :rules="[{ required: true, message: '请选择工时类型', trigger: 'blur' }]">
              <el-select  v-model="tableData[editerData.index].worktype" placeholder="请选择工时类型" size="mini">
                <el-option
                  v-for="item in workTypes"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item  style="flex: 1;" label="正常工时(小时)" prop="normaltime" :rules="[{ required: this.is_workday, message: '正常工时工作日必填', trigger: 'blur' }]">
              <el-input-number :disabled="this.is_workday==0"  v-model="tableData[editerData.index].normaltime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="8"></el-input-number>
            </el-form-item>
            <el-form-item  style="flex: 1;" label="加班工时(小时)" min="0"  prop="overtime" :rules="[{ required: !this.is_workday, message: '加班工时节假日必填', trigger: 'blur' }]">
              <el-input-number v-model="tableData[editerData.index].overtime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="24"></el-input-number>
            </el-form-item>
          </div>
          <el-form-item label="状态" prop="status" :rules="[{ required: true, message: '请选择任务状态', trigger: 'blur' }]">
            <el-select v-model="tableData[editerData.index].status" placeholder="请选择任务状态" size="mini">
              <el-option
                v-for="item in taskStatus"
                :key="item"
                :label="item"
                :value="item">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="进展描述">
            <el-input size="mini" type="textarea" :rows="5"  v-model="tableData[editerData.index].comments"  placeholder="请输入内容"></el-input>
          </el-form-item>
          <div class="submitForm">
            <el-button size="mini" type="primary" :disabled="false" @click="submitFormEdit('ruleForm2')" :loading="btnloading">新增</el-button>
            <!-- <el-button size="mini" @click="editer.dialogVisible=false">取消</el-button> -->
          </div>
        </el-form>
      </div>
    </el-dialog>
    <!-- 弹窗中弹窗 -->
    <!-- <el-dialog id="editerDaily-detail" v-if="editer.dialogVisible"
      title="填写日报详情"
      :visible.sync="editer.dialogVisible"
      width="1000px"
      top="50px"
      v-dialogDrag
      :show-close="true"
      :before-close="handleClose2">
      <div>
        <el-form :model="tableData[editerData.index]"  ref="ruleForm2" label-width="115px" class="demo-ruleForm" size="mini">
          <div style="display: flex;">
              <el-form-item  style="flex: 1;" label="项目名称"  prop="projectkey" :rules="[{ required: true, message: '请选择项目', trigger: 'blur' }]">
              <el-select v-model="tableData[editerData.index].projectkey" @change="changeProjectkey(tableData[editerData.index])" placeholder="请选择项目"  size="mini">
                <el-option
                  v-for="item in filterProjects()"
                  :key="item.projectkey"
                  :label="item.name"
                  :value="item.projectkey">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item   style="flex: 1;" label="项目缩写" :rules="[{ required: true, message: '请选择项目', trigger: 'blur' }]">
              <el-select v-model="tableData[editerData.index].projectkey" @change="changeProjectkey(tableData[editerData.index])" placeholder="请选择项目"  size="mini">
                <el-option
                  v-for="item in filterProjects()"
                  :key="item.projectkey"
                  :label="item.projectkey"
                  :value="item.projectkey">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item style="flex: 1;" label="售前项目名称" prop="secprojectname" :rules="[{ required: hassecprojectname(tableData[editerData.index].projectkey), message: '请选择项目', trigger: 'blur' }]">
              <el-select v-model="tableData[editerData.index].secprojectname" :disabled="!hassecprojectname(tableData[editerData.index].projectkey)" placeholder="请选择项目"  size="mini">
                      <el-option
                        v-for="item in secprojectList.filter((item)=>{return ((item.status !== '已关闭')&&(item.status !== '暂停')&&(item.level ==2))})"
                        :key="item.name"
                        :label="item.name"
                        :value="item.name">
                      </el-option>
                    </el-select>
            </el-form-item>
          </div>
            <el-form-item label="任务" prop="summary"  :rules="[{ required: true, message: '请输入任务', trigger: 'blur' }]">
              <el-input size="mini" type="textarea" :rows="5"  v-model="tableData[editerData.index].summary"  placeholder="请输入内容"></el-input>
            </el-form-item>
          <div style="display: flex;">
            <el-form-item  style="flex: 1;" label="工时类型" prop="worktype" :rules="[{ required: true, message: '请选择工时类型', trigger: 'blur' }]">
              <el-select  v-model="tableData[editerData.index].worktype" placeholder="请选择工时类型" size="mini">
                <el-option
                  v-for="item in workTypes"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item  style="flex: 1;" label="正常工时(小时)" prop="normaltime" :rules="[{ required: this.is_workday, message: '正常工时工作日必填', trigger: 'blur' }]">
              <el-input-number :disabled="this.is_workday==0"  v-model="tableData[editerData.index].normaltime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="8"></el-input-number>
            </el-form-item>
            <el-form-item  style="flex: 1;" label="加班工时(小时)" min="0"  prop="overtime" :rules="[{ required: !this.is_workday, message: '加班工时节假日必填', trigger: 'blur' }]">
              <el-input-number v-model="tableData[editerData.index].overtime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="24"></el-input-number>
            </el-form-item>
          </div>
          <el-form-item label="状态" prop="status" :rules="[{ required: true, message: '请选择任务状态', trigger: 'blur' }]">
                  <el-select v-model="tableData[editerData.index].status" placeholder="请选择任务状态" size="mini">
                    <el-option
                      v-for="item in taskStatus"
                      :key="item"
                      :label="item"
                      :value="item">
                    </el-option>
                  </el-select>
          </el-form-item>
          <el-form-item label="进展描述">
            <el-input size="mini" type="textarea" :rows="5"  v-model="tableData[editerData.index].comments"  placeholder="请输入内容"></el-input>
          </el-form-item>
          <div class="submitForm">
            <el-button size="mini" type="primary" @click="submitFormEdit('ruleForm2')" :loading="btnloading">确认</el-button>
          </div>
        </el-form>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>

import { getJiraTasks,func_is_workday } from '@/api/dailyReport'
import Cookies from 'js-cookie'
var monthInfo = []
export default {
  props:{
    editerDailyProps: Object,
    projectReviewers: Array
  },
  data(){
    return{
      is_workday:0,
      editer:{
        dialogVisible:false
      },
      editerData:{
        index:'0'
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > (Date.now() - 3600 * 1000 * 24);
        },
        shortcuts: [{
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
        }],
      },
      options:{
        limit:10,
        offset:0
      },
      ruleForm: {
        name: '',
        region: '',
        date1: '',
        date2: '',
        delivery: false,
        type: [],
        resource: '',
        desc: '',
        department:""
      },
      rules: {
      },
      tableData:[{type:"add-row",normaltime:0,overtime:0}],
      // tableData:[],
      currentPage: 1,
      loading: false,
      workTypes:[
        "项目管理","售前支持","需求分析","架构及详细设计","编码及实现","测试设计及执行","上线部署","验收与售后","请假","其他"
      ],
      taskStatus:[
        "待开始","进行中（正常）","进行中（延期）","已完成"
      ],
      deleteIds:[],
      notTodayTask:false,
      btnloading:false,
      secprojectnames:[
        '售前项目'
      ],
      secprojectList:[],
      secprojectoptions:{
        sort:'-created',
        level:2
      }
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    if (this.$store.getters.func_reviewers_info) {
      sessionStorage.setItem('func_reviewers_info', JSON.stringify(this.$store.getters.func_reviewers_info));
    }

    if(this.editerDailyProps.row){
      this.defaultDate = this.dateFormat('YYYY-mm-dd',this.editerDailyProps.row.date)
      this.ruleForm.date1 = this.dateFormat('YYYY-mm-dd',this.editerDailyProps.row.date)
    }else{
      if(this.editerDailyProps.type == 'write'){
        this.getNowTime()
      }else if(this.editerDailyProps.type == 'writeUp'){
        this.getYesterDayTime()
      }
    }
    this.getList()
    this.ruleForm.region = Cookies.get('account')
    this.ruleForm.department = this.func_reviewers_info.user_department.department
    // this.hasMonthTask()
    this.$nextTick(()=>{
      this.getSecprojectList()
      this.hastodayTask()
    })
  },
  mounted () {
    if (this.editerDailyProps.title == '补填日报') {
      this.ruleForm.date1 = this.getCookie("Fill_in_date")
    }

  },
  methods:{
    toBack() {
      this.editer.dialogVisible = false
    },
    filterTableValue(key, keyname, value, arr) {
      const data =  arr.filter(it => it[keyname] === value)[0]
      if (!data) return ''
      return data[key]
    },
    headerCellClassName({row, column, rowIndex, columnIndex}) {
      if (column.label === '任务' || column.label === '项目' || column.label === '进展描述') {
        return "headerCelldefault textLeft"
      }
      return "headerCelldefault"
    },
    getWorkday(){
      func_is_workday({'check_date':this.ruleForm.date1}).then(res=>{
        console.log(res.check_date);
        this.is_workday = res.check_date
      })
    },
    changeDisabled(projectkey) {
      const arr = this.projectReviewers.filter(it => it.project_status === '已关闭' && it.project_level === 1 ).map(it => it.project_key)
      return arr.includes(projectkey)
    },
    submitFormEdit(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            // this.tableData = this.editerData
            // this.tableData.splice(this.tableData.length - 1, 0, this.editerData);
            // 判断项目是否关闭状态
            const arr = this.projectReviewers.filter(it => it.project_status === '已关闭' && it.project_level === 1 ).map(it => it.project_key)
            if (arr.includes(this.$refs[formName].model.projectkey)) {
              this.$confirm('已关闭的项目不能进行修改', '提示', {
                confirmButtonText: '确定',
                showCancelButton:false,
                type: 'warning'
              })
              return;
            }
            this.editer.dialogVisible  = false
          } else {
            console.log('error submit!!');
            return false;
          }
        });
      },
    getCookie(cookieName) {
      const cookies = document.cookie.split("; ");
      for (const cookie of cookies) {
        const [name, value] = cookie.split("=");
        if (name === cookieName) {
          return decodeURIComponent(value);
        }
      }
      return null;
    },

    getSecprojectList(){
      this.$api['findAll']('projects',this.secprojectoptions).then(res=>{
        this.secprojectList = this.filterSecproject(res.data,'已关闭');
      })
    },
    filterSecproject(data,arg){
      let arr = data.filter((item)=>{
        return item.status !== arg
      })
      return arr;
    },
    filterProjects(){
      return this.projectReviewers.filter(it => it.project_status !== '已关闭' && it.project_status !== '暂停' && it.project_level === 1 )
    },
    filterProjectsAll(){
      return this.projectReviewers.filter(it => it.project_level === 1 )
    },
    filterSecprojectData() {
      return this.secprojectList.filter((item)=>{return ((item.status !== '已关闭')&&(item.status !== '暂停')&&(item.level ==2))})
    },
    hassecprojectname(arg){
      let arr = this.secprojectnames.filter((item)=>{
        return arg == item
      })
      if(arr.length>0){
        return true
      }else{
        return false
      }
    },
    changeProjectkey(row){
      if(row.projectkey !== '售前项目'){
        delete row.secprojectname
      }
    },
    dateFormat(fmt, date) {
      let ret="";
      date = new Date(date);
      const opt = {
        'Y+': date.getFullYear().toString(),
        'm+': (date.getMonth() + 1).toString(),
        'd+': date.getDate().toString(),
        'H+': date.getHours().toString(),
        'M+': date.getMinutes().toString(),
        'S+': date.getSeconds().toString()
      }
      for (let k in opt) {
        ret = new RegExp('(' + k + ')').exec(fmt)
        if (ret) {
          fmt = fmt.replace(
            ret[1],
            ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
          )
        }
      }
      return fmt
    },
    changeDate(){
      this.hastodayTask()
    },
    async hasMonthTask(){
      let options={
        'page[limit]':30,
        'page[offset]':0,
        "sort":"-updated",
        "include":"tasks",
        account:Cookies.get('account')
      }

      var now = new Date();
      var year = now.getFullYear(); //得到年份
      var month = now.getMonth(); //得到月份
      var date = now.getDate(); //得到日期
      month = month;
      month = month.toString().padStart(2, "0");
      date = date.toString().padStart(2, "0");
      let defaultDate = `${year}-${month}-${date}`;


      options['date_min'] = defaultDate
      // 兼容后端+1
      if (this.ruleForm.date1) {

        // 输入的日期字符串
        const inputDateStr = this.ruleForm.date1;

        // 创建一个 Date 对象
        const inputDate = new Date(inputDateStr);

        // 增加一天
        inputDate.setDate(inputDate.getDate() + 1);

        // 获取增加一天后的日期字符串
        const nextDayDateStr = inputDate.toISOString().split('T')[0];

        console.log('兼容后端问题时间增加一天'+nextDayDateStr);


        options['date_max'] = nextDayDateStr
        }else{
        options['date_max'] = this.ruleForm.date1
      }




      await this.$api['findAll']('reports',options).then(res=>{
        console.log(res,'res reports')
        monthInfo = res.data
      })
    },
    async hastodayTask(){
      let options={
        'page[limit]':10,
        'page[offset]':0,
        "sort":"-updated",
        "include":"tasks",
        account:Cookies.get('account')
      }

      options['date_min'] = this.ruleForm.date1
      // options['date_max'] = this.ruleForm.date1
      // 兼容后端+1
      if (this.ruleForm.date1) {

      // 输入的日期字符串
      const inputDateStr = this.ruleForm.date1;

      // 创建一个 Date 对象
      const inputDate = new Date(inputDateStr);

      // 增加一天
      inputDate.setDate(inputDate.getDate() + 1);

      // 获取增加一天后的日期字符串
      const nextDayDateStr = inputDate.toISOString().split('T')[0];

      console.log('兼容后端问题时间增加一天'+nextDayDateStr);


      options['date_max'] = nextDayDateStr
      }else{
      options['date_max'] = this.ruleForm.date1
      }

      await this.$api['findAll']('reports',options).then(res=>{
        if(res.data.length == 0){
          this.notTodayTask = true
        }else{
          this.notTodayTask = false
        }
        return this.notTodayTask;
      })
    },
    getNowTime() {
      var now = new Date();
      var year = now.getFullYear(); //得到年份
      var month = now.getMonth(); //得到月份
      var date = now.getDate(); //得到日期
      month = month + 1;
      month = month.toString().padStart(2, "0");
      date = date.toString().padStart(2, "0");
      var defaultDate = `${year}-${month}-${date}`;
      this.defaultDate = defaultDate
      this.ruleForm.date1 = defaultDate
    },
    getYesterDayTime() {
      const date = new Date();
      date.setTime(date.getTime() - 3600 * 1000 * 24);
      this.defaultDate = this.dateFormat('YYYY-mm-dd',date)
      this.ruleForm.date1 = this.dateFormat('YYYY-mm-dd',date)
    },
    dateFormat(fmt, date) {
      let ret="";
      date = new Date(date);
      const opt = {
        'Y+': date.getFullYear().toString(),
        'm+': (date.getMonth() + 1).toString(),
        'd+': date.getDate().toString(),
        'H+': date.getHours().toString(),
        'M+': date.getMinutes().toString(),
        'S+': date.getSeconds().toString()
      }
      for (let k in opt) {
        ret = new RegExp('(' + k + ')').exec(fmt)
        if (ret) {
          fmt = fmt.replace(
            ret[1],
            ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
          )
        }
      }
      return fmt
    },
    async submitForm(){
      if(this.tableData.length == 1){
        this.$confirm('未添加任务', '提示', {
          confirmButtonText: '确定',
          showCancelButton:true,
          type: 'warning'
        })
      }else{
        this.btnloading = true
        let reviewers = []
        let reviewstatus = []
        let projects = []

        let normaltime = 0;
        let overtime = 0;
        if(this.ruleForm.department == ''){

          this.ruleForm.department = this.func_reviewers_info.user_department.department
        }
        for(let i=0;i<this.tableData.length;i++){
          if(i < this.tableData.length-1){
          //   //寻找审核人
          //   if(this.tableData[i].projectkey){
          //     //找到当前项目对应的人员信息
          //     let itemReviewer = this.func_reviewers_info.projects.filter((item)=>{
          //       return item.projectkey == this.tableData[i].projectkey
          //     })

          //     if(itemReviewer.length>0){
          //       // 若项目没有指定负责人，则直接指向自己的上级
          //       if(itemReviewer[0].projectlead == '' || !itemReviewer[0].projectlead){
          //         reviewers.push(this.func_reviewers_info.user_department.leader)
          //       }else{
          //         // 若项目负责人等于自己
          //         if(itemReviewer[0].projectlead == Cookies.get('account')){
          //           // 若账号是部门的负责人 则指向大部门vp
          //           if(Cookies.get('account') == this.func_reviewers_info.user_department.leader){
          //             reviewers.push(this.func_reviewers_info.rdvp[0])
          //           }else{
          //             // 否则指向自己的领导
          //             reviewers.push(this.func_reviewers_info.user_department.leader)
          //           }
          //         }else{
          //           // 否则直接指向项目负责人
          //           reviewers.push(itemReviewer[0].projectlead)
          //         }
          //       }
          //     }

          //     //获取所有的项目
          //     projects.push(this.tableData[i].projectkey)

          //   }else{
          //     this.tableData[i].projectkey = "无"
          //     reviewers.push(this.func_reviewers_info.user_department.leader)
          //   }

            if(!this.tableData[i].summary || !this.tableData[i].worktype || !this.tableData[i].status){
              this.$confirm(`请完善序号为 ${i + 1} 任务内容(任务名称、工时类型、正常工时及任务状态属于必填内容)`, '提示', {
                confirmButtonText: '确定',
                showCancelButton:true,
                type: 'warning'
              })
              this.btnloading = false
              return;
            }

            if(this.hassecprojectname(this.tableData[i].projectkey)){
              if(!this.tableData[i].secprojectname || this.tableData[i].secprojectname == ''){
                this.$confirm('请填写售前项目名称', '提示', {
                  confirmButtonText: '确定',
                  showCancelButton:true,
                  type: 'warning'
                })
                this.btnloading = false
                return;
              }
            }

            //计算正常工时及加班工时
            if(this.tableData[i].normaltime !== null){
              if(this.tableData[i].normaltime == 0 && this.tableData[i].overtime == 0){
                this.$confirm(`序号 ${i + 1} 正常工时及加班工时不得同时为0小时(必须其中一个不为0小时)`, '提示', {
                  confirmButtonText: '确定',
                  showCancelButton:false,
                  type: 'warning'
                })
                this.btnloading = false
                return;
              }
              normaltime += parseFloat(this.tableData[i].normaltime)
            }

            if(this.tableData[i].overtime !== null){
              overtime += parseFloat(this.tableData[i].overtime)
            }

            //根据项目确定审核人
            if (this.tableData[i].projectkey) {
              const data = this.projectReviewers.find(it => it.project_key === this.tableData[i].projectkey)
              if (data) {
                this.tableData[i].reviewer = data.reviewer
                reviewers.push(data.reviewer)
              }
            }
            //获取所有的项目
            projects.push(this.tableData[i].projectkey)

          }
        }

        if(this.is_workday ==1&&normaltime == 0){

          this.$confirm('正常工时不得为0小时', '提示', {
            confirmButtonText: '确定',
            showCancelButton:false,
            type: 'warning'
          })
          this.btnloading = false
          return;
        }

        if(normaltime > 8){
          this.$confirm('正常工时不得超过八小时', '提示', {
            confirmButtonText: '确定',
            showCancelButton:false,
            type: 'warning'
          })
          this.btnloading = false
          return;
        }

        if(overtime > 16 ){
          this.$confirm('加班工时不得超过十六小时', '提示', {
            confirmButtonText: '确定',
            showCancelButton:false,
            type: 'warning'
          })
          this.btnloading = false
          return;
        }

        for(let i=0;i<Array.from(new Set(reviewers)).length;i++){
          reviewstatus.push(0)
        }

        if(normaltime <= 8){

          let let8=(normaltime==8) ?`正常工时为 ${normaltime} 小时，加班工时为 ${overtime} 小时 是否提交?`:'正常工时未满8小时是否提交?'


          this.$confirm(`${let8}`, '提示', {
            confirmButtonText: '确定',
            showCancelButton:true,
            type: 'warning'
          }).then(async ()=>{
            if(this.editerDailyProps.row){
              // 防止没有department数据 从sessionStorage获取数据
              const func_reviewers_info = JSON.parse(sessionStorage.getItem('func_reviewers_info'));

              await this.$api['updateItem']('reports',this.editerDailyProps.row.id,{
                account:Cookies.get('account'),
                date:this.ruleForm.date1,
                status:"未审核",
                reviewers:Array.from(new Set(reviewers)),
                reviewstatus:reviewstatus,
                department:this.ruleForm.department||func_reviewers_info.user_department.department,
                normaltime:normaltime,
                overtime:overtime,
                projects:Array.from(new Set(projects))
              }).then(async res=>{
                let id = res._jv.id
                for(let i=0;i<this.tableData.length;i++){
                  if(i < this.tableData.length - 1){
                    this.tableData[i].report = id
                    if(this.tableData[i].id){
                      await this.$api['updateItem']('tasks',this.tableData[i].id,this.tableData[i]).then(res=>{
                        console.log(res,'res')
                      })
                    }else{
                      await this.$api['addItem']('tasks',this.tableData[i]).then(res=>{
                        console.log(res,'res')
                      })
                    }
                  }
                }

                for(let i=0;i<this.deleteIds.length;i++){
                  await this.$api['removeitem']('tasks',this.deleteIds[i])
                }
              })
            }else{
              // 防止没有department数据 从sessionStorage获取数据
              const func_reviewers_info = JSON.parse(sessionStorage.getItem('func_reviewers_info'));

              let options = {
                account:Cookies.get('account'),
                date:this.ruleForm.date1,
                status:"未审核",
                reviewers:Array.from(new Set(reviewers)),
                reviewstatus:reviewstatus,
                department:this.ruleForm.department||func_reviewers_info.user_department.department,
                normaltime:parseFloat(parseFloat(normaltime).toFixed(1)),
                overtime:parseFloat(parseFloat(overtime).toFixed(1)),
                projects:Array.from(new Set(projects))
              }
              if(this.editerDailyProps.type == 'writeUp'){
                options.writeup = true
              }
              await this.$api['addItem']('reports',options).then(async res=>{
                let id = res._jv.id
                for(let i=0;i<this.tableData.length;i++){
                  if(i < this.tableData.length - 1){
                    this.tableData[i].report = id
                    await this.$api['addItem']('tasks',this.tableData[i]).then(res=>{
                      console.log(res,'res')
                    })
                  }
                }
              })
            }
            this.btnloading = false
            this.$emit('closeEditer')
            this.editerDailyProps.dialogVisible = false;
            if(this.editerDailyProps.type == 'writeUp'){
              // 补填成功刷新
              this.$emit('writeUprefresh')
            }


          }).catch(()=>{
            this.btnloading = false
          })
        }
      }
    },
    handleEdit(index,row){
      // 获取节假期状态
      this.getWorkday()
      // this.editerData = {}
      this.editerData.index = index
      this.editer.dialogVisible = true
    },
    handleAdd(index,row){
       // 获取节假期状态
      this.getWorkday()
      // this.editerData = {}
      this.editerData.index = index
      console.log(index,11111)
      if(index === 0){
        this.$set(this.tableData[index],"type","add")
        this.tableData.push({type:"add-row",normaltime:0,overtime:0});
        this.total = this.tableData.length;
        this.editer.dialogVisible = true

      }else{
        // 检测上一条填写了
        if(!this.tableData[index-1].summary || !this.tableData[index-1].worktype || !this.tableData[index-1].status){
          this.$confirm('请完善任务内容(任务名称、工时类型、正常工时及任务状态属于必填内容)', '提示', {
            confirmButtonText: '确定',
            showCancelButton:true,
            type: 'warning'
          })

        }else if(!this.tableData[index-1].normaltime && !this.tableData[index-1].overtime){
          //检测时长规则
          this.$confirm('正常工时及加班工时不能同时为0小时(必须有一种工时不为0小时)', '提示', {
            confirmButtonText: '确定',
            showCancelButton:true,
            type: 'warning'
          })
        }else{

          if(this.hassecprojectname(this.tableData[index-1].projectkey)){
            if(!this.tableData[index-1].secprojectname || this.tableData[index-1].secprojectname == ''){
              this.$confirm('请填写售前项目名称', '提示', {
                confirmButtonText: '确定',
                showCancelButton:true,
                type: 'warning'
              })
              return;
            }
          }
          this.$set(this.tableData[index],"type","add")
          this.tableData.push({type:"add-row",normaltime:0,overtime:0});
          this.total = this.tableData.length;

          this.editer.dialogVisible = true
        }
      }
    },
    handleDelete(index,row){
      if(row.id){
        this.deleteIds.push(row.id)
      }
      this.tableData.splice(index,1);
      this.total = this.tableData.length;
    },
    importJiraTask(){
      this.loading = true;
      getJiraTasks().then(res=>{
        for(let i=0;i<res.data.length;i++){
          for(var key in res.data[i].attributes){
            res.data[i][key] = res.data[i].attributes[key]
          }
          res.data[i].worktype = "编码及实现"
          res.data[i].overtime = 0
        }
        this.filterTableData(res)
        this.total = this.tableData.length
        this.loading = false;
      })
    },
    getList(){
      let self = this
      if(this.editerDailyProps.row){
        this.$api['findAll'](`tasks`,{
          report:this.editerDailyProps.row.id
        }).then(res=>{
          for(let i=0;i<res.data.length;i++){
            this.tableData.unshift(res.data[i])
          }
          self.total = 1+res.data.length
        })
      }else{
        self.total = 1
      }
    },
    filterTableData(res){
      let self = this
      for(let j=0;j<res.data.length;j++){
        let item = self.tableData.filter((item)=>{
          return item.issue_key == res.data[j].issue_key
        })
        if(item.length == 0){
          self.tableData.unshift(res.data[j])
        }
      }
    },
    handleClose(){
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     this.editerDailyProps.dialogVisible = false;
      //   })
      //   .catch(_ => {});
      this.editerDailyProps.dialogVisible = false;
    },
    handleClose2(){
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     this.editer.dialogVisible = false;
      //   })
      //   .catch(_ => {});
      this.editer.dialogVisible = false;
    },
    formatter(row, column) {
      return row.address;
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    },
    closeDialog(){
      this.editerDailyProps.dialogVisible = false;
    }
  }
}
</script>

<style lang="scss">
.complete{
  background: rgba($color: #67C23A, $alpha: 1);
  color: azure!important;;
}
#editerDaily-content{

  .change-table-data {

    .to-back {
      position: absolute;
      top: 24px;
      color: #FF7900;
      font-size: 14px;
      left: 200px;
      cursor: pointer;
    }
  }

  .el-icon-success {
    color: #50BBAE !important;
  }
  .el-icon-error {
    color: #EB4747 !important;
  }
  .el-icon-edit-outline {
    color: #FF7900 !important;
  }

  .el-button--primary {
    color: #fff;
    border-radius: 4px;
    background-color: #FF7900;
    border-color: #FF7900;
  }

  .button-normal:hover, .button-normal:active, .button-normal:focus {
    color: #FF7900;
    border-radius: 4px;
    border-color: #FF7900;
  }

  .submitForm{
    width: 100%;
    display: flex;
    justify-content: right;
  }

  .el-dialog {
    border-radius: 12px;
  }

  .el-dialog__header {

    .el-dialog__title {
        font-size: 18px;
        color: #313235;
        font-weight: 600;
    }
  }
}

#editerDaily1{

  .el-form-item__label{
    // width: 61px !important;
  }

  .jira-import {
    float: right;
    background-color: #F3F4F7;
    border: none;
    color: #5A5E72;
  }

  .jira-import:hover {
    color: #5A5E72;
  }

  .table-area {
    padding:7px 10px 0;

    .el-table {
      border-radius: 8px 8px 0px 0px;
      border: 1px solid #E1E3EB;
    }
  }

  .create-btn-area {
    margin: 0 10px 28px;
    height: 72px;
    border-radius: 0px 0px 8px 8px;
    border: 1px solid #E1E3EB;
    border-top: none;
    padding: 12px;
    display: flex;
    justify-content: center;
    align-items: center;

    .create-btn {
      // margin: 12px;
      width: 100%;
      height: 100%;
      border-radius: 8px;
      background: #F9F9FB;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #FF7900;
      cursor: pointer;

      .title {
        margin-left: 4px;
      }
    }
  }

  .headerCelldefault {
    color: #8D91A5 !important;
    background: #f3f4f7 !important;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    border-right: none !important;
  }

  .textLeft {
    text-align: left !important;
  }

}


#editerDaily2{

  .el-form-item__label{
    width: 120px !important;
  }

}
.el-input--mini {
    font-size: 12px;
    max-width: max-content;
    max-width: 600px;
}





</style>
