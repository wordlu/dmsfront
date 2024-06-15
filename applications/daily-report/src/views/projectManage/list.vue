<template>
  <div id="projectManage">
    <!-- 组织架构树 -->
    <zTreeVue  @child-event="handleChildEvent" @reData="reData" :treesOptions="treesOptions" @groupsList="groupsList" @getUserList="getUserList()"/>
    <el-card class="box-card">
      <span class="title">项目管理</span>
      <!-- 按钮 -->
      <span class="from-item" style="text-align: right;position: relative;bottom: 25px;" >
        <!-- <el-button @click="search" type="success" icon="el-icon-search" size="mini">搜索</el-button> -->

        <el-button icon="el-icon-download" class="button-normal" @click="exportList" size="mini" :disabled="isProjectBtnEnabled('buttonporjectListexport')">项目列表导出</el-button>
        <!-- exportList2 -->
        <!-- <el-button icon="el-icon-download" @click="exportList2" size="mini" type="warning">项目人员借调导出</el-button> -->
        <el-button @click="downData('people')" class="button-normal" style="margin-left: 10px;" size="mini" :disabled="isProjectBtnEnabled('buttonporjecttransferexport')">项目人员借调导出<i class="el-icon-download el-icon--right"></i></el-button>
        <el-button icon="el-icon-plus" class="button-normal" @click="addProject" size="mini" :disabled="isProjectBtnEnabled('buttonporjectListCreateProject')" >新建项目</el-button>
      </span>
      <div class="header">
        <!-- 筛选 -->
        <span class="from-item">
          <b>项目名称：</b>
          <el-input size="mini" v-model="searchs.name" placeholder="请输入项目名称" clearable @change="search" @input="search"></el-input>
        </span>
        <span class="from-item">
          <b>项目经理：</b>
          <el-select v-model="searchs.manager" filterable placeholder="请选择项目经理" size="mini" clearable  @change="search" :disabled="(isManager&&!isLeader&&!isVp)">
            <el-option
              v-for="item in managers"
              :key="item.name"
              :label="item.cn_name"
              :value="item.name">
            </el-option>
          </el-select>
        </span>
        <span class="from-item">
          <b>部门：</b>
          <el-select v-model="searchs.department" filterable placeholder="请选择部门" size="mini"     @change="search" :disabled="isProjectBtnEnabled('buttonporjectListEditProject')">
            <el-option
              v-for="item in departments"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span>
        <span class="from-item">
          <b>项目状态：</b>
          <el-select v-model="searchs.status" filterable placeholder="请选择项目状态" size="mini" clearable  @change="search">
            <el-option
              v-for="item in status"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span>
        <span class="from-item">
          <b>项目类型：</b>
          <el-select v-model="searchs.projecttype" filterable placeholder="请选择项目类型" size="mini" clearable  @change="search">
            <el-option
              v-for="item in projecttypes"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span>
      </div>

      <div class="projectList">
        <el-table
          :data="tableData"
          border
          height="100%"
          style="width: 100%;"
          class="no-border-table"
          tooltip-effect="dark"
          :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"
          :header-cell-class-name="headerCellClassName"
          :cell-class-name="cellClassName"

          >
          <!--   :span-method="objectSpanMethod"
          :row-class-name="rowClassName"
          :cell-class-name="cellClassName"
          :header-cell-class-name="headerCellClassName" -->

          <el-table-column
            fixed
            prop="projectnumber"
            label="项目编号"
            width="150">
          </el-table-column>
          <el-table-column
            prop="name"
            label="项目名称"
            min-width="180">
            <template slot-scope="scope">
            <div class="projectkey">
              <el-tag v-if="scope.row.name" style="margin-bottom: 2px;" type="info"><span style="color: rgb(89, 92, 94);">{{ scope.row.name }}</span></el-tag>
              <span v-else></span>
            </div>
          </template>
          </el-table-column>
          <el-table-column
            prop="approve"
            label="公司是否立项"
            width="120">
            <template slot-scope="scope">

              <span v-if="scope.row.approve" style="margin-bottom: 2px;color: rgba(80, 187, 174, 1);" >{{ scope.row.approve?'公司立项':'公司未立项' }}</span>
              <span v-else>{{ scope.row.approve?'公司立项':'公司未立项' }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="manager"
            label="项目经理"
            width="100">
            <template slot-scope="scope">
              <div  class="reviewer_account">
                <!-- <el-tag v-if="scope.row.manager" style="margin-bottom: 2px;" type="info">{{ scope.row.manager }}</el-tag> -->
                <span v-if="scope.row.manager">{{ getUserCNName(scope.row.manager) }}</span>
                <span v-else></span>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="projecttype"
            label="项目类型"
            width="140">
          </el-table-column>
          <el-table-column
            prop="status"
            label="项目状态"
            width="100">
            <template slot-scope="scope">
              <div  class="reviewer_account">
                <el-tag  v-if="scope.row.status" style="margin-bottom: 2px;background: white; color: orangered;" type="warning">{{ scope.row.status }}</el-tag>
                <span v-else></span>
                <!-- <el-tag v-if="scope.row.status !== '进行中'" style="margin-bottom: 2px;" type="error">{{ scope.row.status }}</el-tag> -->
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="source"
            label="项目归属部门"
            width="120">
          </el-table-column>
          <el-table-column
            prop="department"
            label="人员所属部门"
            width="150">
          </el-table-column>
          <el-table-column
            prop="projectlevel"
            label="项目实施等级"
            width="100">
          </el-table-column>
          <el-table-column
            prop="startdate"
            label="时间范围"
            width="185">
            <template slot-scope="scope">
              {{ dateFormat('YYYY-mm-dd',scope.row.startdate)+'至' }} {{ dateFormat('YYYY-mm-dd',scope.row.enddate) }}
            </template>
          </el-table-column>
          <!-- <el-table-column
            prop="enddate"
            label="结束时间"
            width="150">
            <template slot-scope="scope">
              {{ dateFormat('YYYY-mm-dd',scope.row.enddate) }}
            </template>
          </el-table-column> -->
          <el-table-column
            prop="startdate"
            label="实际时间范围"
            width="190">
            <template slot-scope="scope">
              {{ (scope.row.actualstartdate?dateFormat('YYYY-mm-dd',scope.row.actualstartdate)+'至':'') }}{{ scope.row.actualenddate?dateFormat('YYYY-mm-dd',scope.row.actualenddate):'' }}
            </template>
          </el-table-column>
          <!-- <el-table-column
            prop="enddate"
            label="实际结束时间"
            width="150">
            <template slot-scope="scope">
              {{ scope.row.actualenddate?dateFormat('YYYY-mm-dd',scope.row.actualenddate):'' }}
            </template>
          </el-table-column> -->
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
                  <el-dropdown-item command="编辑" @click="editObject(scope.row)" size="small" :disabled="btnFrontend('buttonporjectListEditProject')" icon="el-icon-more">编辑</el-dropdown-item>
                  <el-dropdown-item command="删除" @click="deleteObject(scope.row)" size="small" :disabled="btnFrontend('buttonporjectListDeleteProject')" icon="el-icon-more">删除</el-dropdown-item>
                  <el-dropdown-item command="添加人员" :disabled="scope.row.status =='结项'" @click="showPeopleSet(scope.row)" size="small" icon="el-icon-more">添加人员</el-dropdown-item>

                </el-dropdown-menu>
              </el-dropdown>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <el-pagination class="jjj"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[15, 20, 30, 40]"
        :page-size="options.limit"
        layout="prev, pager, next"
        :total="total">
      </el-pagination>
    </el-card>
    <addProject @reList="reList" :addProjectProps="addProjectProps" v-if="addProjectProps.dialogVisible"/>
    <editPerson @reList="reList" :editPersonProps="editPersonProps" v-if="editPersonProps.dialogVisible"/>

    <projectApprovalVue @reList="reList" :projectApprovalProps="projectApprovalProps" v-if="projectApprovalProps.dialogVisible" />
    <!-- 人员借调 -->
    <downDataPeople :downDataProps="downDataProps" v-if="downDataProps.dialogVisible"/>
  </div>
</template>

<script>
const { export_json_to_excel } = require('@/excel/Export2Excel');
import Cookies from 'js-cookie'

import addProject from '../../components/projectManage/addProject.vue'
import editPerson from '@/components/projectManage/editPerson.vue'

import projectApprovalVue from '@/components/projectManage/projectApproval.vue'


import downDataPeople from '@/components/daily/downDataPeople.vue'
import {fetchComponentsAction, func_user_projects } from '@/api/dailyReport'
import zTreeVue from '@/components/ztree/index.vue'


export default {
  components:{
    addProject , projectApprovalVue,downDataPeople,editPerson,zTreeVue
  },
  data(){
    return{
      treesOptions:[],
      downDataProps:{
        dialogVisible: false
      },
      options:{
        limit:15,
        offset:0,
        sort:'-created',
        level:1
      },
      isVp:false,
      isLeader:false,
      isManager:false,
      tableData: [],
      currentPage: 1,
      total:0,
      tableHeight:0,
      addProjectProps:{
        dialogVisible:false
      },
      editPersonProps:{
        dialogVisible:false
      },
      searchs:{
        name:null,
        manager:null,
        status:'实施',
        department:null,
        projecttype:null
      },
      managers:[],
      departments:[],
      status:[
        '售前',
        '实施',
        '暂停',
        '定点失败',
        '结项',
        '中止'
        // '进行中',
        // '暂停',
        // '已关闭',
        // '延期'
      ],
      projecttypes:[
        'SA-客户交付项目','RD-研发项目','MA-售前支持项目','MNG-内部管理项目', 'GA管理服务'
      ],
      secprojectnames:[
        '数据方案售前项目','场端售前项目','车端售前项目','其他售前(数据解决方案)','其他售前(场端智能感知解决方案)','其他售前(车端智能感知解决方案)'
      ],
      projectApprovalProps:{
        dialogVisible:false
      },
      headers:[
        {"projectnumber":"项目编号"},
        {"name":"项目名称"},
        {"shortname":"缩写"},
        {"approve":"公司是否立项"},
        {"department":"部门"},
        {"projecttype":"项目类型"},
        {"source":"项目归属部门"},
        {"manager":"项目经理"},
        {"status":"项目状态"},
        {"startdate":"项目计划开始时间"},
        {"enddate":"项目计划结束时间"},
        {"actualstartdate":"实际开始时间"},
        {"actualenddate":"实际结束时间"},
        {"projectlevel":'项目实施等级'},
        {"remark":"备注"}

      ],
      actions:[],//权限
      usernamesArray: [],
    }
  },
  computed: {
    // func_reviewers_info() {
    //   return this.$store.getters.func_reviewers_info
    // }
  },
  async created(){
    // 日报和标注 获取权限
    const data = {
      LDProject: encodeURI('dailyReport')
    }
    fetchComponentsAction(data).then(res=>{
      console.log(res,'项目管理');
      this.actions = res.frontend
    })

    const department_params = {
      'filter[self-account]': Cookies.get('account')
    }
    const user_department = await this.$api['findAll']('UserDepartment', department_params)
    window.console.log(user_department)

    // 3 级部门 只能看本身
    if (user_department.data.d3id) {
      this.departments.push(data.d3)
    }    

    // 2 级部门领导可以看1 级所有部门

    const params = {
      'filter[level]': 1,
      'filter[status]': '实施',
      'filter[user-account]': Cookies.get('account')
    }
    this.$api['findAll']('user-projects', params).then(res=>{
      debugger
      window.console.log(res)
    })

    // let account = Cookies.get('account')
    // let roles = Cookies.get('roles')

    // if (roles.includes("rdvp")) {
    //   this.isVp = true
    // }
    // if (roles.includes("manager")) {
    //   this.isManager = true
    //   if (this.isVp) {

    //   }else{
    //     this.searchs.manager = account
    //   }


    // }
    // if (roles.includes("depmanager")) {
    //   this.isLeader = true
    // }
    // if (this.func_reviewers_info.user_department.department !='rdvp') {
    //   this.searchs.department = this.func_reviewers_info.user_department.department
    // }


    // func_user_projects({'dailytype':'dailyStatistics'}).then( res=>{
    //       console.log(res.data,'data---dailyStatistics');
    //       let list=res.data.departments

    //       // this.tableData = res.data.projects;
    //       let list2 = list.filter((item) => item.level == 3 )
    //       // let manager = res.data.manager

    //       this.managers = res.data.manager

    //       this.departments = list2.filter(it => it.name !== "车端智能感知解决方案" && it.name !== "企划部门").map(item => item.name);

    //       let set1 = this.departments[0]

    //       // this.total = res.count
    //       this.searchs.department = set1

    //       // this.getManager(manager)

    //       this.search()
    //       // this.getList()
    //   })
  },
  mounted(){
    // 获取带有 "el-card" 类的元素
    var cardElement = document.querySelector('.el-card');

    // 移除 "is-always-shadow" 类
    if (cardElement) {
      cardElement.classList.remove('is-always-shadow');
    }
  },
  methods:{
    getUserList(){
      this.options.isdeleted = false
      this.$api['findAll']('users',this.options).then(res=>{
        this.tableData = res.data;
        this.total = res.count;
      })
    },
    groupsList(data){},
    reData(){},
    handleChildEvent(dataFromChild) {
      this.options.offset = 0

      if (dataFromChild.departmentid) {
        this.searchs.groups = '';
        this.searchs.departmentid = dataFromChild.departmentid
      }
      if (dataFromChild.groups) {
        this.searchs.departmentid = '';
        this.searchs.groups = dataFromChild.groups
      }
    },
    getUserNames(str) {
      if (!str) return;
      const params = {
        'account': str
      }
      this.$api['findAll']('users',params).then(res=>{
        this.usernamesArray = res.data
      })
    },
    getUserCNName(val) {
      const data = this.usernamesArray.find(it => it.account === val)
      return data ? data.name : val
    },
    getUserLastName(val) {
      const data = this.usernamesArray.find(it => it.account === val)
      return data ? data.name.charAt(data.name.length - 1) : val.split('.').pop()
    },
    isProjectBtnEnabled(btn){
      return !this.actions.includes(btn)
    },
    //
    handleCommand(command, row) {
      console.log(command, row)
      // const row = this.tableTreeData.filter(it => it.id === rowdata.parentId)[0]
      if (!row) return;
      if (command == '编辑'){
        this.editObject(row)

      } else if (command == '删除'){
        this.deleteObject(row)
      } else if (command == '添加人员'){
        this.showPeopleSet(row)
      }
    },
    handleClickDropdown(e){
      this.activeRow = e
    },
    objectSpanMethod:function ({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0 || columnIndex === 1 || column.label === '操作') {
        if (rowIndex === 0 || row.date != this.tableData[rowIndex-1].date) {
          let rowspan = 0;
          this.tableData.forEach( element => {
            if (element.date === row.date) {
              rowspan ++;
            }
          });
          return [rowspan, 1];
        }else {
          return [0, 0];
        }
      }
    },
    headerCellClassName({row, column, rowIndex, columnIndex}) {
      if (column.label === '状态' || column.label === '描述') {
        return "headerCelldefault withBorder"
      } else if (column.label === '任务' || column.label === '项目') {
        return "headerCelldefault textLeft"
      }
      return "headerCelldefault"
    },
    cellClassName({row,column,rowIndex,columnIndex}){
      if(columnIndex === 0){
        return "columnIndex0"
      }
      if(columnIndex === 1 || column.label === '操作'){
        return "columnIndex1"
      }
    },
    rowClassName({ row, rowIndex }) {
      // 在此处根据条件来判断是否需要显示多选框，返回对应的类名
      // 示例：根据 row 的某个属性来判断是否显示多选框
      return (row.hasChildren&&row.status!=='审核通过') ? 'show-checkbox-row' : 'hidden-checkbox-row';
    },
    cellClassName({row,column,rowIndex,columnIndex}){
      if(column.label === '日期'){
        return "columnIndex0"
      }
      if(column.label === '状态' || column.label === '操作'){
        return "columnIndex1"
      }
    },
    //
    downData(type){
      this.downDataProps.dialogVisible = true;
      this.downDataProps.type = type
    },
    getCurrentTime() {
      const currentDate = new Date();
      const year = currentDate.getFullYear(); // 获取年份
      const month = (currentDate.getMonth() + 1).toString().padStart(2, '0'); // 获取月份，并确保是两位数
      const day = currentDate.getDate().toString().padStart(2, '0'); // 获取日期，并确保是两位数
      const hours = currentDate.getHours().toString().padStart(2, '0'); // 获取小时，并确保是两位数
      const minutes = currentDate.getMinutes().toString().padStart(2, '0'); // 获取分钟，并确保是两位数
      const seconds = currentDate.getSeconds().toString().padStart(2, '0'); // 获取秒钟，并确保是两位数
      const milliseconds = currentDate.getMilliseconds().toString().padStart(3, '0'); // 获取毫秒，并确保是三位数

      const currentDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
      return currentDateTime;
    },
    exportList(){
      this.$api['findAll']('projects',{sort:'-created',level:1,department: this.searchs.department}).then(res=>{
        if(res.data.length > 0){
          let headers = []
          let headers_key = []
          for(let i=0;i<this.headers.length;i++){
            for(let key in this.headers[i]){
              headers.push(this.headers[i][key])
              headers_key.push(key)
            }
          }
          console.log(headers_key,res.data,'headers_key,res.data');
          res.data.forEach(function(item) {
              if (item.approve) {
                item.approve = '公司立项'
              }else{
                item.approve = '公司未立项'
              }
          })
          console.log(headers,this.formatJson(headers_key,res.data),'导出数据合适');
          export_json_to_excel({
            header:headers,
            data:this.formatJson(headers_key,res.data),
            filename:`项目列表集合`+this.getCurrentTime()
          })
        }else{
          this.$notify({
            title: '警告',
            message: '列表中没有可导出的项目',
            type: 'warning'
          });
        }
      })
    },
    formatJson(filterVal, jsonData) {
      for(let i=0;i<jsonData.length;i++){
        if(jsonData[i].startdate){
          jsonData[i].startdate = this.dateFormat('YYYY-mm-dd',jsonData[i].startdate)
        }
        if(jsonData[i].enddate){
          jsonData[i].enddate = this.dateFormat('YYYY-mm-dd',jsonData[i].enddate)
        }
        if(jsonData[i].actualstartdate){
          jsonData[i].actualstartdate = this.dateFormat('YYYY-mm-dd',jsonData[i].actualstartdate)
        }
        if(jsonData[i].actualenddate){
          jsonData[i].actualenddate = this.dateFormat('YYYY-mm-dd',jsonData[i].actualenddate)
        }
      }

      return jsonData.map(v => filterVal.map(j => {
        return v[j]
      }))
    },
    search(){
      for(let key in this.searchs){
        if(this.searchs[key] !== '' && this.searchs[key] !== null){
          this.options[key] = this.searchs[key]
        }else{
          delete this.options[key]
        }
      }

      if(this.options.name && this.options.name !== ''){
        this.options.fuzzyMatch = [
          'name',this.options.name
        ]
        delete this.options.name;
      }else{
        delete this.options.fuzzyMatch
      }
      console.log(this.options,'this.options')
      this.currentPage = 1
      this.options.offset = 0;

      this.getList()
    },
    projectApproval(row){
      this.projectApprovalProps.name = row.name;
      this.projectApprovalProps.project_key = row.shortname;
      this.projectApprovalProps.dialogVisible = true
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
    async getManager(manager){
      // return
      if(this.isVp){
        await this.$api['findAll']('users',{
          role:'项目经理'
        }).then(res=>{
          this.managers = res.data
        })
      }else if(this.isLeader){
        await this.$api['findAll']('users',{
          role:'项目经理'
        }).then(res=>{
          this.managers = []
          for(let i=0;i<res.data.length;i++){
            for(let j=0;j<manager.length;j++){
              if(res.data[i].account == manager[i]){
                this.managers.push(res.data[i])
              }
            }
          }
        })
      }else{
        this.managers = [{
          account:Cookies.get('account')
        }]
        this.searchs.manager = Cookies.get('account')
      }
    },
    editObject(row){
      console.log(row,'editObject');
      this.addProjectProps.row = row;
      this.addProjectProps.type = 'edit';
      this.addProjectProps.dialogVisible = true;
    },
    showPeopleSet(row){
      this.editPersonProps.row = row;
      this.editPersonProps.type = 'edit';
      this.editPersonProps.dialogVisible = true;
    },
    deleteObject(row){
      this.$confirm(`此操作将永久删除"${row.name}", 是否继续?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$api['removeitem']('projects',row.id).then(res=>{
          this.$message({
            type: 'success',
            message: '删除成功!'
          });
          this.getList()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });
    },
    reList(){
      this.getList()
    },
    addProject(){
      this.addProjectProps.type = 'add'
      this.addProjectProps.dialogVisible = true
    },
    getList(){

      this.$api['findAll']('projects',this.options).then(async res=>{
        const accounts = Array.from(new Set(res.data.map(it => it.manager))).filter(it => it).toString()
        await this.getUserNames(accounts)
        this.tableData = res.data;
        this.total = res.count
      })
    },
    handleSizeChange(val) {
      this.options.limit = val
      this.getList(this.searchInfo)
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.options.offset = (val - 1) * this.options.limit;
      this.getList(this.searchInfo)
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
    }
  }
}
</script>

<style lang="scss">
#projectManage{
  padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  display: flex;
  background-color: #fff;
  .title{
    font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          // font-size: 16px;
          font-size: 28px;
          line-height: 40px;
          color: #2d2f39;
          margin-left: 12px;
  }
  .el-icon-more {
      color: #5a5e72;
  }
  .el-table {
    border-radius: 12px;
  }
  .jjj{
    display: flex;
  justify-content: center;
  // margin-top: 20px; /* 根据需要调整上边距 */
  }

  .el-card{
    width: 100%;
    height: calc(100vh - 105px);
    border: none;

    .el-card__header{
      border: none;
    }
    .el-card__body{
      border: none;
      height: 100%;
      display: flex;
      overflow: auto;
      flex-direction: column;
      .projectList{
        height: 100%;
      }
      .header{
        // margin-top: 8px;
        display: flex;
        flex-wrap: wrap;
        border-radius: 12px;
        background: #F9F9FB;
        padding: 12px;
        position: relative;
        top: -15px;
        // .from-item{
        //   display: inline-block;
        //   margin-right: 15px;
        //   padding: 5px 0;
        //   display: flex;
        //   align-items: center;
        //   .el-input{
        //     width: 180px;
        //   }
        // }
        //
        .from-item{
          // display: inline-block;
          display: flex;
          flex-direction: column;
          margin-right: 15px;
          padding: 5px 0;

          b {
            color: #8D91A5;
            font-size: 12px;
            margin-bottom: 4px;
          }
        }
        //
      }
    }
  }
  .custom-table .el-table__header th {
    font-size: 12px;  /* 设置表头文字大小为16像素 */
    // 其他样式...
  }
  //
  .headerCelldefault {
    color: #8D91A5 !important;
    background: #f3f4f7 !important;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    border-right: none !important;
  }
  .withBorder {
    border-right: 1px solid #dfe6ec !important;
  }
  .textLeft {
    text-align: left !important;
  }
}

.button-normal:hover, .button-normal:active, .button-normal:focus {
    color: #FF7900;
    border-radius: 4px;
    border-color: #FF7900;
    background: white;
  }

  .complete-btn {
    width: 100px;
    padding: 7px 30px 7px 15px;
    margin-right: -14px;
  }
  .columnIndex0 {
    // background-color: red;
    border-right: none !important;
    vertical-align: top !important;
  }
  .columnIndex1 {
    // background-color: red;
    // border-left: none !important;
    vertical-align: top !important;
  }

</style>
