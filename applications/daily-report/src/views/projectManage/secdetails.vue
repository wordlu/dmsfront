<template>
  <div class="project">
    <div class="project-title">
      <div class="project-bread">
        <el-button type="text" @click="back2list">机会列表</el-button>
        <p class="size-box-100"> >> </p>
        <p>{{ project.attributes.name }}</p>
      </div>
    </div>
    <div class="project-details">
      <div class="details-container">
        <el-form :model="ruleForm" :rules="rules" size="mini" clearable ref="ruleForm" label-width="120px" class="demo-ruleForm">
          <el-row>
            <el-col :span="8">
              <el-form-item label="项目名称" prop="name">
                <el-input v-model="ruleForm.name" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目缩写" prop="shortname">
                <el-input v-model="ruleForm.shortname" disabled ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目编号" prop="projectnumber">
                <el-input v-model="ruleForm.projectnumber" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <!-- todo -->
            <el-col :span="8">
              <el-form-item label="项目归属部门" prop="source">
                <el-select v-model="ruleForm.source" placeholder="请选择项目归属部门" disabled>
                  <!-- <el-option v-for="(item,index) in sources" :key="index" :label="item" :value="item"></el-option> -->
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="项目执行部门" prop="department">
                <el-select v-model="ruleForm.department" placeholder="请选择部门" disabled>
                  <!-- <el-option v-for="(item,index) in departments" :key="index" :label="item" :value="item"></el-option> -->
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目经理" prop="manager">
                <el-select v-model="ruleForm.manager" filterable placeholder="请选择项目经理" disabled>
                  <!-- .filter((item) => item.account) -->
                  <!-- <el-option v-for="(item,index) in managers" :key="index.account" :label="item.name" :value="item.account"></el-option> -->
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="8">
              <el-form-item label="项目类型" prop="projecttype">
                <el-select v-model="ruleForm.projecttype" placeholder="请选择项目类型" disabled>
                  <!-- <el-option v-for="(item,index) in projecttypes" :key="index" :label="item" :value="item"></el-option> -->
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="8">
              <el-form-item label="项目状态" prop="status">
                <el-select v-model="ruleForm.status" placeholder="请选择项目状态" disabled>
                  <!-- <el-option v-for="(item,index) in status" :key="index" :label="item" :value="item"></el-option> -->
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="公司是否已立项" prop="approve">
                <el-select v-model="ruleForm.approve" placeholder="请选择项目状态" disabled>
                  <el-option v-for="(item,index) in approves" :label="item.label" :value="item.value" :key="index"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>

          <el-form-item label="起止日期" prop="dates">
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
              @input="$forceUpdate()" disabled>
            </el-date-picker>
          </el-form-item>

          <el-row>
            <el-col :span="12">
              <el-form-item label="实际开始日期" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actualstartdate"
              align="right"
              type="date"
              placeholder="选择日期" disabled>
            </el-date-picker>
          </el-form-item>
            </el-col>
            <el-col :span="12">

          <el-form-item label="实际结束时间" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actualenddate"
              align="right"
              type="date"
              placeholder="选择日期" disabled>
            </el-date-picker>
          </el-form-item>
            </el-col>

          </el-row>

          <el-form-item label="项目实施等级" prop="projectlevel">
            <el-select v-model="ruleForm.projectlevel" placeholder="请选择项目实施等级" disabled>
              <el-option label="标准" value="标准"></el-option>
              <el-option label="简化" value="简化"></el-option>
              <el-option label="极简" value="极简"></el-option>
              <el-option label="敏捷" value="敏捷"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="工时类型(一类)" prop="worktype">
            <el-select v-model="ruleForm.worktype" placeholder="请选择工时类型（一类）" disabled>
              <el-option label="立项项目" value="立项项目"></el-option>
              <el-option label="部门售前项目" value="部门售前项目"></el-option>
              <el-option label="部门管理" value="部门管理"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="进展描述" prop="remark">
            <el-input type="textarea" v-model="ruleForm.remark" disabled></el-input>
          </el-form-item>
        </el-form>
      </div>
      <div class="project-users">
        <div class="project-users-title">
          <h2>参与项目的人员</h2>
          <el-button type="text" @click="pushResources">调入人员</el-button>
        </div>
        <div class="project-users-table" >
          <!-- <hot-table :settings="hotSettings"></hot-table> -->
          <el-table
              :data="users"
              border
              class="no-border-table"
              tooltip-effect="dark"
              :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"

              >
              <!--   :span-method="objectSpanMethod"
              :row-class-name="rowClassName"
              :cell-class-name="cellClassName"
              :header-cell-class-name="headerCellClassName" -->

              <el-table-column
                prop="user-account"
                label="用户账号"
                width="150">
              </el-table-column>
              <el-table-column
                prop="user-name"
                label="用户名"
                width="180">
              </el-table-column>
              <el-table-column
                prop="startdate"
                label="计划调入时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="enddate"
                label="计划调离时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="actualstartdate"
                label="实际开始时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="actualenddate"
                label="实际结束时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="actualenddate"
                label="项目参与状态"
                :formatter="formateDate"
                width="180">
              </el-table-column>

              <el-table-column
                fixed="right"
                label="操作"
                width="60">
                <!-- <el-button type="text" @click="exportList2(scope.row)" size="small" :disabled="!isVp">人员借调导出</el-button> -->
                <!-- <template slot-scope="scope">
                  <el-button type="text" @click="editObject(scope.row)" size="small" :disabled="!isVp">编辑</el-button>
                  <el-link type="danger" @click="deleteObject(scope.row)" size="small" :disabled="!isVp">删除</el-link>
                  <el-button type="text" :disabled="scope.row.status =='已关闭'" @click="showPeopleSet(scope.row)" size="small">添加人员</el-button>
                </template> -->

                <template slot-scope="scope">
                  <el-dropdown @command="(val) => handleCommand(val, scope.row)" class="table-opt">
                    <span class="el-dropdown-link">
                      <el-button @click="handleClickDropdown(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item command="调离" size="small" icon="el-icon-more">调离</el-dropdown-item>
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
          <!-- <hot-table :settings="hotSettings"></hot-table> -->
          <el-table
              :data="users"
              border
              class="no-border-table"
              tooltip-effect="dark"
              :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"

              >
              <!--   :span-method="objectSpanMethod"
              :row-class-name="rowClassName"
              :cell-class-name="cellClassName"
              :header-cell-class-name="headerCellClassName" -->

              <el-table-column
                prop="user-account"
                label="用户账号"
                width="150">
              </el-table-column>
              <el-table-column
                prop="user-name"
                label="用户名"
                width="180">
              </el-table-column>
              <el-table-column
                prop="startdate"
                label="计划调入时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="enddate"
                label="计划调离时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="actualstartdate"
                label="实际开始时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="actualenddate"
                label="实际结束时间"
                :formatter="formateDate"
                width="180">
              </el-table-column>
              <el-table-column
                prop="actualenddate"
                label="项目参与状态"
                :formatter="formateDate"
                width="180">
              </el-table-column>

              <el-table-column
                fixed="right"
                label="操作"
                width="60">
                <!-- <el-button type="text" @click="exportList2(scope.row)" size="small" :disabled="!isVp">人员借调导出</el-button> -->
                <!-- <template slot-scope="scope">
                  <el-button type="text" @click="editObject(scope.row)" size="small" :disabled="!isVp">编辑</el-button>
                  <el-link type="danger" @click="deleteObject(scope.row)" size="small" :disabled="!isVp">删除</el-link>
                  <el-button type="text" :disabled="scope.row.status =='已关闭'" @click="showPeopleSet(scope.row)" size="small">添加人员</el-button>
                </template> -->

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
              </el-table-column>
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
import { func_approve_flow } from '@/api/dailyReport'
// import addProject from '../../components/projectManage/addProjectFlow.vue'

export default {
  components: {
    pushProjectResouces,
    // addProject
    // HotTable
  },
  data() {
    return {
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
        projectlevel:'',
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
          { required: true, message: '请选择项目归属部门', trigger: 'change' }
        ],
        department: [
          { required: true, message: '请选择部门', trigger: 'change' }
        ],
        projecttype: [
          { required: true, message: '请选择项目类型', trigger: 'change' }
        ],
        manager: [
          { required: true, message: '请选择项目经理', trigger: 'change' }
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
          { required: true, message: '进展描述必填', trigger: 'change' }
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
      // hotSettings: {
      //   data: [
      //     ['', 'Ford', 'Volvo', 'Toyota', 'Honda'],
      //     ['2016', 10, 11, 12, 13],
      //     ['2017', 20, 11, 14, 13],
      //     ['2018', 30, 15, 12, 13]
      //   ],
      //   colHeaders: true,
      //   height: 'auto',
      //   width: '1000px',
      //   editable: false,
      //   autoWrapRow: true,
      //   autoWrapCol: true,
      //   licenseKey: 'non-commercial-and-evaluation'
      // }
    }
  },
  async mounted() {
    console.log('DEBUG alfredyang debug for project details')
    console.log(this.$route.params.id)
    this.project = await this.$api['findItem']('projects', this.$route.params.id)
    this.resetForm(this.project)
    console.log(this.project)
    this.users = (await this.$api['findAll']('user-projects', { "name": this.project.attributes.name })).data
    console.log(this.users)
  },
  methods: {
    back2list() {
      this.$router.push(`/projectPersonnelManage/porjectList`)
    },
    formateDate(row, column) {
      const data = row[column.property]
      if (data === null) {
        return null
      }

      const dt = new Date(data)
      return dt.getFullYear() + '-' + (dt.getMonth() + 1) + '-' + dt.getDate()
    },
    resetForm(project) {
      this.ruleForm.shortname = project.attributes.shortname
      this.ruleForm.projectnumber = project.attributes.projectnumber
      this.ruleForm.name = project.attributes.name
      this.ruleForm.startdate = project.attributes.startdate
      this.ruleForm.enddate = project.attributes.enddate
      this.ruleForm.source = project.attributes.source
      this.ruleForm.department = project.attributes.department
      // this.setdepartments(this.ruleForm.department)

      this.ruleForm.projecttype = project.attributes.projecttype
      this.ruleForm.manager = project.attributes.manager
      this.ruleForm.status = project.attributes.status
      this.ruleForm.level = 1
      this.ruleForm.approve = project.attributes.approve
      this.ruleForm.remark = project.attributes.remark
      this.ruleForm.worktype = project.attributes.worktype
      // this.ruleForm.departmentid = project.relationships.departmentid.data.id
    },
    handleCommand(command, row) {
      console.log(command, row)
      // const row = this.tableTreeData.filter(it => it.id === rowdata.parentId)[0]
      if (!row) return;
      if (command == '调离'){
        console.log('DEBUG alfredyang 调离开始')
        this.confirmPop(row)
        
      } else if (command == '跳转') {
        console.log('DEBUG alfredyang 调离开始')
        // TODO : 跳转到审批详情
      }

      // else if (command == '删除'){
      //   this.deleteObject(row)
      // } else if (command == '添加人员'){
      //   this.showPeopleSet(row)
      // }
    },
    handleClickDropdown(e){
      this.activeRow = e
    },
    pushResources() {
      this.pushProps.dialogVisible = true
      this.pushProps.project = this.project.attributes.name
      // this.pushProps.users = this.users.map((x) => {
        // return { id: x.id, name: x['user-name']}
      // })
    },
    async confirmPush(pushUsers, planjoindate, planleavedate, notes) {
      console.log('DEBUG alfredyang push resouces')
      console.log(pushUsers)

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
        this.$message({
          type: 'success',
          message: `选定用户已经提交调入审批`
        })

        // TODO: @alfred, 与刘哲对 调入
        console.log('DEBUG: alfredyang project push resource') 

        const options = sadi.map((x) => {
          return {
            typename: "Projectuserlog",
            data: {
              account: x,
              planjoindate: planjoindate.toISOString().substring(0,10), // 前十位
              planleavedate: planleavedate.toISOString().substring(0,10),// 前十位
              notes: notes
            }
          }
        })
        console.log(options)

        const data = {
          "cat": "create",
          "name": "flow-project-add-users",
          "flowdatawrap": {
            "typename": "Project",
            "data": {}
          },
          "stepdatawrap": options,
          "params": {
            'project': this.project.id
          },
          "datadate": new Date().toISOString().substring(0,10) // 前十位 
        }

        const res = await func_approve_flow(data)
        console.log(res)
        // TODO: @wodelu, 可能会出现失败
        this.$router.go(0)
      }
    },
    async confirmPop(row) {
      console.log('DEBUG alfredyang push resouces')
      const account = row['user-account']
      const options = [{
        typename: "Projectuserlog",
        data: {
          account: account
          // planjoindate: planjoindate.toISOString().substring(0,10), // 前十位
          // planleavedate: planleavedate.toISOString().substring(0,10),// 前十位
          // notes: notes
        }
      }]
     
      const data = {
        "cat": "create",
        "name": "flow-project-remove-users",
        "flowdatawrap": {
          "typename": "Project",
          "data": {}
        },
        "stepdatawrap": options,
        "params": {
          'project': this.project.id
        },
        "datadate": new Date().toISOString().substring(0,10) // 前十位 
      }

      const res = await func_approve_flow(data)
      console.log(res)
      
      this.$message({
          type: 'success',
          message: `提交 ${row['user-name']} 的调离申请`
      })
      // TODO: @wodelu, 可能会出现失败
      this.$router.go(0)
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

  .project {
    display: flex;
    flex-direction: column;
    height: 1000px;  // @wodelu
    // height: 20000px;
    overflow-y: scroll;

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