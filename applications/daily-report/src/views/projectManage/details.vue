<template>
  <div class="project-details" v-loading.fullscreen.lock="fullscreenLoading">
    <div class="project-title">
      <div class="project-bread">
        <el-button type="text" @click="back2list">项目列表</el-button>
        <p class="size-box-100"> >> </p>
        <p>{{ project ? project.attributes.name : '' }}</p>
      </div>
    </div>
    <div class="project-details">
      <div class="details-container">
        <el-form :model="ruleForm" disabled :rules="rules" size="mini" clearable ref="ruleForm" label-width="120px" class="demo-ruleForm">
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
                  <el-input v-model="ruleForm.projectnumber" disabled></el-input>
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
                  <el-input v-model="ruleForm.shortname" disabled></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- 指定项目BU -->
            <el-row>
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
                    >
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
                    >
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="指派执行部门" prop="department">
                  <el-select v-model="ruleForm.department" placeholder="项目执行部门" >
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
                    placeholder="选择日期" >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="实际结束时间" prop="actualenddate">
                  <el-date-picker
                    v-model="ruleForm.actualenddate"
                    align="right"
                    type="date"
                    placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item label="项目实施等级" prop="projectlevel">
              <el-select v-model="ruleForm.projectlevel" placeholder="请选择项目实施等级">
                <el-option label="标准" value="标准"></el-option>
                <el-option label="简化" value="简化"></el-option>
                <el-option label="极简" value="极简"></el-option>
                <el-option label="敏捷" value="敏捷"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="进展描述" prop="remark">
              <el-input type="textarea" v-model="ruleForm.remark"></el-input>
            </el-form-item>
          </el-form>
      </div>
      <div class="project-users">
        <div class="project-users-title">
          <h2>参与项目的人员</h2>
          <el-button type="text" @click="pushResources" :disabled="btnEnabled('buttonporjectpersonIn')">调入人员</el-button>
        </div>
        <div class="project-users-table" >
          <el-table
              :data="users"
              border
              class="no-border-table"
              tooltip-effect="dark"
              :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"
              >
              <el-table-column
                prop="user-account"
                label="用户账号">
              </el-table-column>
              <el-table-column
                prop="user-name"
                label="用户名">
              </el-table-column>
              <el-table-column
                prop="planjoindate"
                label="计划调入时间"
                :formatter="formateDate">
              </el-table-column>
              <el-table-column
                prop="planleavedate"
                label="计划调离时间"
                :formatter="formateDate">
              </el-table-column>
              <el-table-column
                prop="realjoindate"
                label="实际开始时间"
                :formatter="formateDate">
              </el-table-column>
              <el-table-column
                fixed="right"
                label="操作"
                width="60">
                <template slot-scope="scope">
                  <el-dropdown @command="(val) => handleCommand(val, scope.row)" class="table-opt">
                    <span class="el-dropdown-link">
                      <el-button @click="handleClickDropdown(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item command="调离" size="small" icon="el-icon-more" :disabled="!scope.row['user-account'] || btnEnabled('buttonporjectpersonOut')">调离</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </template>
              </el-table-column>
          </el-table>
        </div>
      </div>

      <div class="project-tmp-users" >
        <div class="project-tmp-users-title">
          <h2>审批中的人员</h2>
        </div>
        <div class="project-tmp-users-table" >
          <el-table
              :data="tempusers"
              border
              class="no-border-table"
              tooltip-effect="dark"
              :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"
              >
              <el-table-column
                prop="account"
                label="用户账号">
              </el-table-column>
              <el-table-column
                prop="_username"
                label="用户名">
              </el-table-column>
              <el-table-column
                prop="_planjoindate"
                label="计划调入时间"
                :formatter="formateDate">
              </el-table-column>
              <el-table-column
                prop="_planleavedate"
                label="计划调离时间"
                :formatter="formateDate">
              </el-table-column>
              <el-table-column
                prop="_realjoindate"
                label="实际开始时间"
                :formatter="formateDate">
              </el-table-column>
              <el-table-column
                prop="action"
                label="项目参与状态">
              </el-table-column>
              <!-- <el-table-column
                fixed="right"
                label="操作"
                width="60">
                <template slot-scope="scope">
                  <el-dropdown @command="(val) => handleCommand(val, scope.row)" class="table-opt">
                    <span class="el-dropdown-link">
                      <el-button @click="handleClickDropdown(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item command="跳转" size="small" icon="el-icon-more">跳转</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </template>
              </el-table-column> -->
          </el-table>
        </div>
      </div>
    </div>
    <pushProjectResouces :pushProps="pushProps" @confirmPush="confirmPush" v-if="pushProps.dialogVisible" />
    <!-- <addProject :addProjectProps="pushProps" v-if="pushProps.dialogVisible"/> -->
    <!-- <addProject :addProjectProps="pushProps" /> -->
  </div>
</template>

<script>
// import { HotTable } from '@handsontable/vue';
// import { registerAllModules } from 'handsontable/registry';
// import 'handsontable/dist/handsontable.full.css';
import pushProjectResouces from '../../components/projectManage/pushProjectResouces.vue'
import { func_approve_flow, fetchComponentsAction } from '@/api/dailyReport'
// import addProject from '../../components/projectManage/addProjectFlow.vue'

export default {
  components: {
    pushProjectResouces,
    // addProject
    // HotTable
  },
  data() {
    return {
      actions:[],//权限
      fullscreenLoading: false,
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
        bu: '',
        approve:false,
        projectlevel:'',
        worktype: '',
        remark:null,
        actualstartdate:null,
        actualenddate:null,
      },
      sources:[
        // '研发中心','新业务部','数据业务部'
      ],
      resources: [],
      departments:[],
      managers:[],
      projecttypes:[
        'SA-客户交付项目','RD-研发项目','MA-售前支持项目','MNG-内部管理项目', 'GA管理服务', 'WP-在建项目'
      ],
      status:[
        '售前',
        '实施',
        '暂停',
        '定点失败',
        '结项',
        '中止'
      ],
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
      approves:[
        {
          value:false,
          label:'否'
        },{
          value:true,
          label:'是'
        }
      ],
      project: null,
      users: [],
      tempusers: [],
      pushProps: {
        dialogVisible: false
      }
    }
  },
  async mounted() {
    this.project = await this.$api['findItem']('projects', this.$route.params.id)
    this.resetForm(this.project)
    this.getUsers()
    this.getTempusers()
    this.getActions()
  },
  methods: {
    getActions() {
      const data = {
        LDProject: encodeURI('dailyReport')
      }
      fetchComponentsAction(data).then(res=>{
        this.actions = res.frontend
      })
    },
    btnEnabled(btn){
      return !this.actions.includes(btn)
      // return false
    },
    async getTempusers() {
      const flows = (await this.$api['findAll']('view-steps', { 
        "filter[flow.status]": "审核中",
        "flow.name": "flow-project-add-users,flow-project-remove-users",
        "filter[datawrap.data.project]": this.$route.params.id
      })).data
      this.tempusers = flows.map(it => it.datawrap).flat().map(it => it.data)
    },
    async getUsers() {
      this.users = (await this.$api['findAll']('user-projects', { "name": this.project.attributes.name })).data
    },
    back2list() {
      this.$router.push(`/projectPersonnelManage/porjectList`)
    },
    formateDate(row, column) {
      const data = row[column.property]
      if (!data || data === null) {
        return null
      }
      const dt = new Date(data)
      return dt.getFullYear() + '-' + (dt.getMonth() + 1) + '-' + dt.getDate()
    },
    resetForm(project) {
      // this.ruleForm.shortname = project.attributes.shortname
      // this.ruleForm.projectnumber = project.attributes.projectnumber
      // this.ruleForm.name = project.attributes.name
      // this.ruleForm.startdate = project.attributes.startdate
      // this.ruleForm.enddate = project.attributes.enddate
      // this.ruleForm.source = project.attributes.source
      // this.ruleForm.department = project.attributes.department
      // // this.setdepartments(this.ruleForm.department)

      // this.ruleForm.projecttype = project.attributes.projecttype
      // this.ruleForm.manager = project.attributes.manager
      // this.ruleForm.status = project.attributes.status
      // this.ruleForm.level = 1
      // this.ruleForm.approve = project.attributes.approve
      // this.ruleForm.remark = project.attributes.remark
      // this.ruleForm.worktype = project.attributes.worktype
      // // this.ruleForm.departmentid = project.relationships.departmentid.data.id
      this.ruleForm.name = project.attributes.name
      this.ruleForm.shortname = project.attributes.shortname
      this.ruleForm.projectnumber = project.attributes.projectnumber
      // this.ruleForm.dates[0] = project.attributes.startdate
      // this.ruleForm.dates[1] = project.attributes.enddate
      this.$set(this.ruleForm, "dates", [project.attributes.startdate, project.attributes.enddate])
      this.ruleForm.source = project.attributes.source
      this.ruleForm.department = project.attributes.department
      this.ruleForm.departmentid = project.relationships.departmentid.data.id
      this.ruleForm.projecttype =  project.attributes.projecttype
      this.ruleForm.status =  project.attributes.status
      this.ruleForm.level = project.attributes.level ? project.attributes.level : 1
      this.ruleForm.approve = project.attributes.approve
      this.ruleForm.projectlevel = project.attributes.projectlevel
      this.ruleForm.remark = project.attributes.remark
      this.ruleForm.manager = project.attributes.manager
      this.ruleForm.worktype = project.attributes.worktype
      this.ruleForm.actualstartdate = project.attributes.actualstartdate
      this.ruleForm.actualenddate = project.attributes.actualenddate
      this.getInitData()
    },
    async getInitData() {
      const hierarchies = (await this.$api['findAll']('hierarchies', { 'filter[children.department]': this.ruleForm.departmentid, 'filter[level]': 2 })).data[0]
      this.ruleForm.bu = hierarchies.name
      this.departments = hierarchies.children
      this.managers = (await this.$api['findAll']('users', { 'departmentid': this.ruleForm.departmentid, isdeleted: false, roles: 'manager' })).data
    },
    handleCommand(command, row) {
      console.log(command, row)
      // const row = this.tableTreeData.filter(it => it.id === rowdata.parentId)[0]
      if (!row) return;
      if (command == '调离'){
        this.confirmPop(row)
        
      } else if (command == '跳转') {
        // TODO : 跳转到审批详情
      }
    },
    handleClickDropdown(e){
      this.activeRow = e
    },
    pushResources() {
      this.pushProps.dialogVisible = true
      this.pushProps.project = this.project.attributes.name
    },
    async confirmPush(pushUsers, planjoindate, planleavedate, notes, users) {
      const adi = this.users.map((x) => x['user-account'])
      const padi = pushUsers.filter((x) => adi.indexOf(x) !== -1)
      const sadi = pushUsers.filter((x) => adi.indexOf(x) === -1)
      

      if (sadi.length === 0) {
        const padin = this.users.filter((x) => padi.indexOf(x['user-account']) !== -1).map((x) => x['user-name']).join(',')
        this.$message({
            type: 'info',
            message: `所选定的 ${padin} 都在项目中，不需要申请`
        })
      } 
      
      if (sadi.length !== 0) {
        const userNames = users.filter(it => sadi.includes(it.key)).map(it => it.label).toString()
        const options = sadi.map((x) => {
          return {
            typename: "Projectuserlog",
            description: `向项目${this.project.attributes.name}中调入人员${userNames}`,
            data: {
              account: x,
              _username: users.find(it => it.key === x).label,
              _planleavedate: planleavedate.toISOString().substring(0,10),
              _planjoindate: planjoindate.toISOString().substring(0,10),
              planjoindate: planjoindate.toISOString().substring(0,10), // 前十位
              planleavedate: planleavedate.toISOString().substring(0,10),// 前十位
              notes: notes
            }
          }
        })
        const data = {
          "cat": "create",
          "name": "flow-project-add-users",
          "flowdatawrap": {
            "typename": "Project",
            description: `向项目${this.project.attributes.name}中调入人员${userNames}`,
            "data": {}
          },
          "stepdatawrap": options,
          "params": {
            'project': this.project.id
          },
          "datadate": new Date().toISOString().substring(0,10) // 前十位 
        }

        this.fullscreenLoading = true
        func_approve_flow(data).then(res => {
          this.fullscreenLoading = false
          this.$message({
            type: 'success',
            message: `选定用户已经提交调入审批`
          })
          this.getUsers()
          this.getTempusers()
        }).catch(err => {
          this.fullscreenLoading = false
          this.$message({
            message: err.errors[0].detail,
            type: 'error'
          });
        })
      }
    },
    async confirmPop(row) {
      const account = row['user-account']
      const options = [{
        "typename": "Projectuserlog",
        "description": `从项目${this.project.attributes.name}中调离人员 ${row['user-name']}`,
        "data": {
          _username: row['user-name'],
          _planleavedate: row['planleavedate'],
          _planjoindate: row['planjoindate'],
          _realjoindate: row['realjoindate'],
          "project": this.project.id,
          "notes": null
        }
      }]
     
      const data = {
        "cat": "create",
        "name": "flow-project-remove-users",
        "flowdatawrap": {
          "typename": "User",
          "description": `从项目${this.project.attributes.name}中调离人员 ${row['user-name']}`,
          "data": {}
        },
        "stepdatawrap": options,
        "params": {
          "account": account
        },
        "datadate": new Date().toISOString().substring(0,10)
      }
      this.fullscreenLoading = true
      func_approve_flow(data).then(res => {
        this.fullscreenLoading = false
        this.$message({
            type: 'success',
            message: `${row['user-name']} 的调离申请提交成功`
        })
        this.getUsers()
        this.getTempusers()
      }).catch(err => {
        this.fullscreenLoading = false
        const msg = err.errors[0] ? err.errors[0].detail : `${row['user-name']} 的调离申请提交失败`
        this.$message({
            type: 'error',
            message: msg
        })
      })
    }
  }
}
</script>

<style lang="scss">
  #addProject .el-form-item__label {
    color:rgba(141, 145, 165, 1) !important; /* 修改为你想要的颜色 */
  }
  #peopleEditP input.el-input__inner {
      width: 135px !important;
  }

  .project-details {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 60px);  // @wodelu
    // height: 20000px;
    overflow: auto;
    background: #fff;

    .project-title {
      display: flex;
      flex-direction: row;
      line-height: 100px;
      vertical-align: middle;

      .project-bread {
        display: flex;
        flex-direction: row;

        .size-box-100 {
          width: 40px;
          text-align: center;
        }
      }
    }

    .project-details {
      display: flex;
      flex-direction: column;
      

      .details-container {
        // width: 1000px;
        display: flex;
        flex-direction: row;
        justify-content: space-around;
      
      }
      
    }

    .project-users-table {
      margin-top: 50px;
      display: flex;
      flex-direction: row;
      justify-content: space-around;
    }

    .project-users {
      margin: 100px;
      display: flex;
      flex-direction: column;

      .project-users-title {

        h2 {
          text-align: center;
        }
      }
    }

    .project-tmp-users-table {
      margin-top: 50px;
      display: flex;
      flex-direction: row;
      justify-content: space-around;
    }

    .project-tmp-users {
      margin: 100px;
      display: flex;
      flex-direction: column;

      .project-tmp-users-title {

        h2 {
          text-align: center;
        }
      }
    }
  }
</style>