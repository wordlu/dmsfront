<template>
    <div id="addProject">
      <el-dialog
        v-loading="loading"
        :title="addProjectProps.type == 'edit'?'编辑项目':'新建项目'"
        :visible.sync="addProjectProps.dialogVisible"
        width="850px"
        top="50px"
        v-dialogDrag
        :before-close="handleClose">
        <span>
          <el-form :model="ruleForm" :rules="rules" size="mini" clearable ref="ruleForm" label-width="120px" class="demo-ruleForm">
            <el-row>
              <el-col :span="8">
                <el-form-item label="项目编号" prop="projectnumber">
                  <template slot="label">
                    <span>项目编号
                      <el-tooltip class="item" effect="dark" placement="right">
                        <i class="el-icon-question" style="font-size: 16px; vertical-align: middle;"></i>
                        <div slot="content">
                          <p>公司内项目的唯一标识</p>
                        </div>
                      </el-tooltip>
                    </span>
                  </template>
                  <el-input v-model="ruleForm.projectnumber"></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="项目名称" prop="name">
                  <template slot="label">
                    <span>项目名称
                      <el-tooltip class="item" effect="dark" placement="right">
                        <i class="el-icon-question" style="font-size: 16px; vertical-align: middle;"></i>
                        <div slot="content">
                          <p>填写内部使用的项目名称</p>
                        </div>
                      </el-tooltip>
                    </span>
                  </template>
                  <el-input v-model="ruleForm.name"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目缩写" prop="shortname">
                  <template slot="label">
                    <span>项目缩写
                      <el-tooltip class="item" effect="dark" placement="right">
                        <i class="el-icon-question" style="font-size: 16px; vertical-align: middle;"></i>
                        <div slot="content">
                          <p>日报系统内部的唯一标识，填写后不可更改</p>
                          <p>建议与项目编号一致</p>
                        </div>
                      </el-tooltip>
                    </span>
                  </template>
                  <el-input v-model="ruleForm.shortname" :disabled="addProjectProps.type == 'edit'"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            
            <!-- 指定项目BU -->
            <el-row>
              <!-- <el-col :span="8">
                <el-form-item label="项目来源BU" prop="source">
                  <el-select v-model="ruleForm.source" placeholder="项目来源部门">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.name"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="指派执行BU" prop="bu">
                  <el-select v-model="ruleForm.bu" placeholder="项目执行BU" @change="getDepartments">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col :span="8">
                <el-form-item label="项目来源BU" prop="source">
                  <!-- <el-select v-model="ruleForm.source" placeholder="项目来源部门">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.name"></el-option>
                  </el-select> -->
                  <el-select
                    v-model="ruleForm.source"
                    filterable
                    remote
                    reserve-keyword
                    placeholder="项目来源部门"
                    :remote-method="remoteMethodResource"
                    :loading="loading">
                    <el-option v-for="(item,index) in resources" :key="index" :label="item.name" :value="item.name"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="指派执行BU" prop="bu">
                  <!-- <el-select v-model="ruleForm.bu" placeholder="项目执行BU" @change="getDepartments">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.id"></el-option>
                  </el-select> -->
                  <el-select
                    v-model="ruleForm.bu"
                    filterable
                    remote
                    reserve-keyword
                    placeholder="项目执行BU"
                    :remote-method="remoteMethod"
                    @change="getDepartments"
                    :loading="loading">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="指派执行部门" prop="department">
                  <el-select v-model="ruleForm.department" placeholder="项目执行部门" @change="getManagers">
                    <el-option v-for="(item,index) in departments" :key="index" :label="item.name" :value="item.name"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="8">
                <el-form-item label="项目类型" prop="projecttype">
                  <el-select v-model="ruleForm.projecttype" placeholder="请选择项目类型">
                    <el-option v-for="(item,index) in projecttypes" :key="index" :label="item" :value="item"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目经理" prop="manager">
                  <el-select v-model="ruleForm.manager" placeholder="项目经理">
                    <el-option v-for="(item,index) in managers" :key="index" :label="item.name" :value="item.account"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
              </el-col>
            </el-row>
  
            <el-row>
              <el-col :span="8">
                <el-form-item :span='8' label="工时类型(一类)" prop="worktype">
                  <el-select v-model="ruleForm.worktype" placeholder="请选择工时类型（一类）">
                    <el-option label="立项项目" value="立项项目"></el-option>
                    <el-option label="部门售前项目" value="部门售前项目"></el-option>
                    <el-option label="部门管理" value="部门管理"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目状态" prop="status">
                  <el-select v-model="ruleForm.status" placeholder="请选择项目状态">
                    <el-option v-for="(item,index) in status" :key="index" :label="item" :value="item"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="公司是否已立项" prop="approve">
                  <el-select v-model="ruleForm.approve" placeholder="请选择项目状态">
                    <el-option v-for="(item,index) in approves" :label="item.label" :value="item.value" :key="index"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
              </el-col>
            </el-row>
  
            <el-form-item label="计划起止日期" prop="dates">
              <el-date-picker
                v-model="ruleForm.dates"
                type="daterange"
                align="center"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd"
                clearable
                :picker-options="pickerOptions"
                @input="$forceUpdate()">
                >
              </el-date-picker>
            </el-form-item>
            <el-row>
              <el-col :span="12">
                <el-form-item label="实际开始日期" prop="actualstartdate">
                  <el-date-picker
                    v-model="ruleForm.actualstartdate"
                    align="right"
                    type="date"
                    placeholder="选择日期"
                    :picker-options="pickerOptions" >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="实际结束时间" prop="actualenddate">
                  <el-date-picker
                    v-model="ruleForm.actualenddate"
                    align="right"
                    type="date"
                    placeholder="选择日期"
                    :picker-options="pickerOptions">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="项目实施等级" prop="projectlevel">
                  <el-select v-model="ruleForm.projectlevel" placeholder="项目实施等级">
                    <el-option label="标准" value="标准"></el-option>
                    <el-option label="简化" value="简化"></el-option>
                    <el-option label="极简" value="极简"></el-option>
                    <el-option label="敏捷" value="敏捷"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item label="进展描述" prop="remark">
              <el-input type="textarea" v-model="ruleForm.remark"></el-input>
            </el-form-item>
            <el-form-item style="text-align: right;">
              <el-button v-if="addProjectProps.type == 'add'" type="primary" @click="submitForm('ruleForm')" class="addppp">创建项目</el-button>
            </el-form-item>
          </el-form>
        </span>
      </el-dialog>
    </div>
  </template>
  
  <script>
  import { func_approve_flow, func_approve_flow_review } from '@/api/dailyReport'
  
  export default {
    props:{
      addProjectProps:{
        type:Object
      }
    },
    data() {
      return {
        loading: false,
        projectId:'',
        personNum:'',//编辑项目
        users:[],//编辑项目用户情况
        checkedUsers:[],//选中用户列表
        userList:[],//用户列表
        editUserProps:{
          dialogVisible:false,
          type:'edit'
        },
        openEditUserProps:{
          dialogVisible:false,
          // type:'edit'
        },
        ruleForm: {
          shortname:null, // 缩写
          projectnumber: null, // 项目编号
          name: null, // 项目名称
          startdate: null, // 开始时间
          enddate: null, // 结束时间
          source: null, // 项目来源(业务部、研发内部)
          department: null, // 部门
          departmentid: null, // 部门
          projecttype: null, // 项目类型(交付项目、自研项目、售前项目、内部管理项目)
          manager: null, // 项目经理
          status: null, // 项目状态(进行中、暂停、已关闭）
          dates:[],
          actuaDates:[],
          level:1,
          approve:false,
          projectlevel:'极简',
          worktype: '',
          remark:null,
          actualstartdate:null,
          actualenddate:null,
        },
        rules: {
          name: [
            { required: true, message: '请输入项目名称', trigger: 'blur' },
          ],
          shortname: [
            { required: true, message: '请输入项目缩写', trigger: 'blur' },
          ],
          projectnumber: [
            { required: true, message: '请输入项目编号', trigger: 'blur' },
          ],
          source: [
            { required: true, message: '请选择项目来源部门', trigger: 'change' }
          ],
          department: [
            { required: true, message: '请指派项目执行部门', trigger: 'change' }
          ],
          bu: [
            { required: true, message: '请指派项目执行BU', trigger: 'change' }
          ],
          projecttype: [
            { required: true, message: '请选择项目类型', trigger: 'change' }
          ],
          status: [
            { required: true, message: '请选择项目状态', trigger: 'change' }
          ],
          dates: [
            { required: true, message: '起止日期必填', trigger: 'change' }
          ],
          remark: [
            { required: true, message: '进展描述必填', trigger: 'change' }
          ],
          worktype: [
            { required: true, message: '请选择工时类型（一类）', trigger: 'change' }
          ],
          manager: [
            { required: true, message: '请选择项目经理', trigger: 'change' }
          ],
          approve: [
            { required: true, message: '请选择公司是否已立项', trigger: 'change' }
          ],
          projectlevel: [
            { required: true, message: '请选择项目实施等级', trigger: 'change' }
          ],
          actualstartdate: [
            { required: true, message: '请选择实际开始日期', trigger: 'change' }
          ],
          actualenddate: [
            { required: true, message: '请选择实际结束日期', trigger: 'change' }
          ],
        },
        sources:[
          // '研发中心','新业务部','数据业务部'
        ],
        resources: [],
        departments:[],
        projecttypes:[
          'SA-客户交付项目','RD-研发项目','MA-售前支持项目','MNG-内部管理项目', 'GA管理服务'
        ],
        status:[
          '售前',
          '实施',
          '暂停',
          '定点失败',
          '结项',
          '中止'
        ],
        approves:[
          {
            value:false,
            label:'否'
          },{
            value:true,
            label:'是'
          }
        ],
        pickerOptions: {
          shortcuts: [{
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end]);
            }
          }]
        },
        managers:[]
      };
    },
    async mounted(){
      // this.sources = (await this.$api['findAll']('structures', { 'filter[level]': 2 })).data
    },
    methods: {
      async remoteMethodResource(query) {
        if (query !== '') {
          this.loading = true;
          const params = {
            level: 2,
            fuzzyMatch: [
              'name', query
            ]
          }
          this.resources = (await this.$api['findAll']('structures', params)).data
          this.loading = false
        } else {
          this.options = [];
        }
      },
      async remoteMethod(query) {
        if (query !== '') {
          this.loading = true;
          const params = {
            level: 2,
            fuzzyMatch: [
              'name', query
            ]
          }
          this.sources = (await this.$api['findAll']('structures', params)).data
          this.loading = false
        } else {
          this.options = [];
        }
      },
      async getManagers(name) {
        this.ruleForm.manager = ''
        const departmentid = this.getdepid(name)
        const data = (await this.$api['findAll']('users', { 'departmentid': departmentid, isdeleted: false, roles: 'manager' })).data
        this.managers = data
      },
      getbudepid(id) {
        return this.sources.find(it => it.id === id).relationships.department.data.id
      },
      getdepid(name) {
        return this.departments.find(it => it.name === name).relationships.department.data.id
      },
      async getDepartments(id) {
        this.ruleForm.department = ''
        const data = (await this.$api['findAll']('structures', { 'filter[parent]': id })).data
        this.departments = data
      },
      handleClose() {
        this.addProjectProps.dialogVisible = false;
        this.$emit('reList')
      },
      submitForm(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let options = {
              shortname: this.ruleForm.shortname,
              projectnumber: this.ruleForm.projectnumber,
              name: this.ruleForm.name,
              startdate: this.ruleForm.dates[0],
              enddate: this.ruleForm.dates[1],
              source: this.ruleForm.source,
              department: this.ruleForm.department,
              projecttype: this.ruleForm.projecttype,
              manager: this.ruleForm.manager,
              status: this.ruleForm.status,
              level:1,
              parent: null,
              approve:this.ruleForm.approve,
              projectlevel:this.ruleForm.projectlevel,
              remark:this.ruleForm.remark,
              worktype: this.ruleForm.worktype,
              actualstartdate:this.ruleForm.actualstartdate,
              actualenddate:this.ruleForm.actualenddate,
            }
            options.departmentid = this.getdepid(this.ruleForm.department)

            const data = {
              "cat": "create",
              "name": "flow-create-project",
              "flowdatawrap": {
                "typename": "Project",
                "description": `申请创建一个项目，项目名称为${this.ruleForm.name},项目编号为${this.ruleForm.projectnumber}`,
                "data": options
              },
              "stepdatawrap": [],
              "params": {
                "departmentid": this.getbudepid(this.ruleForm.bu)
              },
              "datadate": new Date().toISOString().substring(0,10) // 前十位 
            }
            this.loading = true
            func_approve_flow(data).then(res => {
              const data = res.data
              const params = {
                "flow": data.id, 
                "step": data.steps[1], 
                "status": "审核通过",
                "params": {
                  "project_manager": options.manager
                },
              }
              func_approve_flow_review(params).then(res => {
                this.handleClose()
                this.$message({
                  message: `${ options.name } 项目创建成功`,
                  type: 'success'
                });
                this.$emit('reList')
                this.loading = false
              }).catch(err => {
                this.loading = false
                this.$message({
                  message: err.errors[0].detail,
                  type: 'error'
                });
              })
            }).catch(err => {
              this.loading = false
              this.$message({
                message: err.errors[0].detail,
                type: 'error'
              });
            })
          } else {
            console.log('error submit!!');
            return false;
          }
        });
      },
    }
  }
  
  </script>
  <style scoped>
  </style>
  
  <style>
  
  #addProject .el-form-item__label {
    color:rgba(141, 145, 165, 1) !important; /* 修改为你想要的颜色 */
  }
  
  
  #peopleEditP input.el-input__inner {
      width: 135px !important;
  }
  </style>
  