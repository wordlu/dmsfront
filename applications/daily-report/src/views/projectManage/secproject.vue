<template>
  <div id="secproject">
    <!-- 组织架构树 -->
    <zTreeVue  @child-event="handleChildEvent" @reData="reData" :treesOptions="treesOptions" @groupsList="groupsList" />
        
    <el-card class="box-card">
      <span class="title">售前管理</span>
    <!-- 按钮 -->
    <span class="from-item" style="text-align: right;position: relative;bottom: 25px;" >
      <!-- <el-button @click="search" type="success" icon="el-icon-search" size="mini">搜索</el-button> -->
      <el-button icon="el-icon-plus"  class="button-normal-create"  @click="addProject" size="mini" type="primary" :disabled="btnEnabled('buttonpreporjectListCreateProject')">新建售前机会</el-button>
      <el-button icon="el-icon-download" @click="exportList" size="mini" type="warning"  :disabled="btnEnabled('buttonpreporjectListexport')">售前项目列表导出</el-button>
    </span>
      <div class="header">
        <span class="from-item">
          <b>项目名称：</b>
          <el-input size="mini" v-model="searchs.name" placeholder="请输入项目名称" clearable @input ="search"></el-input>
        </span>
        <span class="from-item">
          <b>项目经理：</b>
          <el-select v-model="searchs.manager" filterable placeholder="请选择项目经理" size="mini" clearable @change ="search" disabled >
            <el-option
              v-for="item in managers"
              :key="item.name"
              :label="item.cn_name"
              :value="item.name">
            </el-option>
          </el-select>
        </span>
        <!-- <span class="from-item">
          <b>部门：</b>
          <el-select v-model="searchs.department" filterable placeholder="请选择部门" size="mini" clearable @change ="search">
            <el-option
              v-for="item in departments"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span> -->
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
      </div>
      <div class="projectList">
        <el-table
          :data="tableData"
          border
          height="100%"
          style="width: 100%;"
          :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"
          :header-cell-class-name="headerCellClassName"
          :cell-class-name="cellClassName">
          <el-table-column
            fixed
            prop="name"
            label="项目名称"
            min-width="180">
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
            width="200">
          </el-table-column>
          <el-table-column
            label="项目阶段"
            width="150">
            未立项
          </el-table-column>
          <el-table-column
            prop="status"
            label="项目状态"
            width="120">
          </el-table-column>
          <el-table-column
            prop="source"
            label="项目来源"
            width="120">
          </el-table-column>
          <!-- 所属部门修改了一个字段 -->
          <el-table-column
            prop="department"
            label="所属部门"
            width="150">
          </el-table-column>
          <el-table-column
            prop="startdate"
            label="开始时间"
            width="150">
            <template slot-scope="scope">
              {{ dateFormat('YYYY-mm-dd',scope.row.startdate) }}
            </template>
          </el-table-column>
          <el-table-column
            prop="enddate"
            label="结束时间"
            width="150">
            <template slot-scope="scope">
              {{ dateFormat('YYYY-mm-dd',scope.row.enddate) }}
            </template>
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
                  <el-dropdown-item command="详情" @click="detailPage(scope.row)" size="small" icon="el-icon-more">详情</el-dropdown-item>
                  <el-dropdown-item command="编辑" @click="editObject(scope.row)" size="small" :disabled="btnEnabled('buttonpreporjectListEditProject')" icon="el-icon-more">编辑</el-dropdown-item>
                  <!-- <el-dropdown-item command="编辑"  size="small" v-if="scope.row.status !== '结项'&&scope.row.status !== '结项'" icon="el-icon-more">编辑</el-dropdown-item> -->
                  <!-- <el-dropdown-item command="删除"  size="small"  icon="el-icon-more">删除</el-dropdown-item> -->
                  <!-- <el-dropdown-item command="关联"  size="small" v-if="(scope.row.status !== '结项'&&scope.row.status !== '结项')&&!hassecprojectname(scope.row.shortname) && !scope.row.approvaldate" icon="el-icon-more">关联</el-dropdown-item> -->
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
    <editProject @reList="reList" :addProjectProps="editProjectProps" v-if="editProjectProps.dialogVisible"/>
    <projectApprovalVue @reList="reList" :projectApprovalProps="projectApprovalProps" v-if="projectApprovalProps.dialogVisible" />
  </div>
</template>

<script>
// import addProject from '../../components/projectManage/addsecproject.vue'
import addProject from '../../components/projectManage/addPreProjectFlow.vue'
import projectApprovalVue from '@/components/projectManage/projectApproval.vue'
const { export_json_to_excel } = require('@/excel/Export2Excel');
import zTreeVue from '@/components/ztree/index.vue'
import {fetchComponentsAction } from '@/api/dailyReport'
import editProject from '@/components/projectManage/editsecProject.vue'

export default {
  components:{
    addProject , projectApprovalVue, zTreeVue, editProject
  },
  data(){
    return{
      actions:[],//权限
      treesOptions:[],
      options:{
        limit:15,
        offset:0,
        sort:'-created',
        level:2
      },
      tableData: [],
      currentPage: 1,
      total:0,
      tableHeight:0,
      addProjectProps:{
        dialogVisible:false
      },
      editProjectProps: {
        dialogVisible:false
      },
      searchs:{
        name:null,
        manager:null,
        status:null,
        // department:"售前部门",
        // departmentid:null,
        department: null,
        projecttype:null
      },
      managers:[],
      departments:["售前部门"],
      status:[
        '售前',
        '实施',
        '暂停',
        '定点失败',
        '结项',
        '中止'
      ],
      projecttypes:[
        '售前'
      ],
      secprojectnames:[
        '数据方案售前项目','场端售前项目','车端售前项目','其他售前(数据解决方案)','其他售前(场端智能感知解决方案)','其他售前(车端智能感知解决方案)'
      ],
      projectApprovalProps:{
        dialogVisible:false
      },
      headers:[
        {"name":"项目名称"},
        {"shortname":"缩写"},
        {"department":"部门"},
        {"projecttype":"项目类型"},
        {"manager":"项目经理"},
        {"status":"项目状态"},
        {"source":"项目来源"},
        {"startdate":"开始时间"},
        {"enddate":"结束时间"}
      ],
      usernamesArray: [],
    }
  },
  watch:{
    searchs:{
      handler(newVal){
        this.search()
        // console.log(this.departments,'xxx');
      },
      deep: true
    },
  },
  async created(){
    // 日报和标注 获取权限
    const data = {
      LDProject: encodeURI('dailyReport')
    }
    fetchComponentsAction(data).then(res=>{
      this.actions = res.frontend
    })
  },
  mounted(){
    // 获取带有 "el-card" 类的元素
    var cardElement = document.querySelector('.el-card');

    // 移除 "is-always-shadow" 类
    if (cardElement) {
      cardElement.classList.remove('is-always-shadow');
    }

    // this.managers = await this.$api.
    const params = {
      'filter[roles]': 'manager',
    }
    this.$api['findAll']('users', params).then(res=>{
      this.managers = res.data
    })
  },
  methods:{
    btnEnabled(btn){
      return !this.actions.includes(btn)
      // return false
    },
    handleClickDropdown(e){
      this.activeRow = e
    },
    groupsList(data){},
    reData(){},
    async handleChildEvent(dataFromChild) {
      this.options.offset = 0

      if (dataFromChild.departmentid) {
        this.searchs.groups = '';
        // this.searchs.departmentid = dataFromChild.departmentid
        const res = await this.$api['findItem']('departments', dataFromChild.departmentid)
        // this.searchs.chancedepartment = res.attributes.name
        this.searchs.department = res.attributes.name
      }
      if (dataFromChild.groups) {
        // this.searchs.departmentid = '';
        this.searchs.department = '';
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
    handleCommand(command, row) {
      console.log(command, row)
      // const row = this.tableTreeData.filter(it => it.id === rowdata.parentId)[0]
      if (!row) return;
      if (command == '编辑'){
        this.editObject(row)
      // } else if (command == '删除'){
        // this.deleteObject(row)
      } else if (command == '关联'){
        this.projectApproval(row)
      } else if (command == '详情'){
        this.detailPage(row)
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
      return "columnIndex0"
    },
    getCurrentDateTime() {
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
      this.$api['findAll']('projects',{sort:'-created',level:2}).then(res=>{
        if(res.data.length > 0){
          let headers = []
          let headers_key = []
          for(let i=0;i<this.headers.length;i++){
            for(let key in this.headers[i]){
              headers.push(this.headers[i][key])
              headers_key.push(key)
            }
          }
          export_json_to_excel({
            header:headers,
            data:this.formatJson(headers_key,res.data),
            filename:`售前项目列表集合`+this.getCurrentDateTime()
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
      this.currentPage = 1
      this.options.offset = 0;

      this.getList()
    },
    projectApproval(row){
      this.projectApprovalProps.name = row.name;
      this.projectApprovalProps.id = row.id;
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
    getManager(data){
      this.managers = data
    },
    editObject(row){
      this.editProjectProps.row = row;
      this.editProjectProps.level = 2;
      this.editProjectProps.dialogVisible = true;
    },
    detailPage(row) {
      console.log('DEBUG redirect to detail page')
      console.log(row)
      this.$router.push(`/projectPersonnelManage/secporjectDetails/${row.id}`)
    },
    // deleteObject(row){
    //   this.$confirm('此操作将永久删除该项目, 是否继续?', '提示', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   }).then(() => {
    //     this.$api['removeitem']('projects',row.id).then(res=>{
    //       this.$message({
    //         type: 'success',
    //         message: '删除成功!'
    //       });
    //       this.getList()
    //     })
    //   }).catch(() => {
    //     this.$message({
    //       type: 'info',
    //       message: '已取消删除'
    //     });
    //   });
    // },
    reList(){
      this.getList()
    },
    addProject(){
      this.addProjectProps.type = 'add'
      this.addProjectProps.level = 2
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
      this.currentPage = val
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
#secproject{
  padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  display: flex;
  background: #ffffff;
  .el-icon-more {
      color: #5a5e72;
  }
  .jjj{
    display: flex;
  justify-content: center;
  // margin-top: 20px; /* 根据需要调整上边距 */
  }
  .el-table {
    border-radius: 12px;
  }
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
  .el-card{
    width: 100%;
    height: calc(100vh - 105px);
    border: none;
    .el-card__body{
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

  .button-normal-create.is-disabled, .button-normal-create.is-disabled:hover, .button-normal-create.is-disabled:focus {
    color: #C0C4CC;
    cursor: not-allowed;
    background-color: #fff !important;
    border-color: #e6ebf5 !important;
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
