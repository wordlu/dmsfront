<template>
  <div id="dailyList">
    <!-- <el-button @click="bulkReview" type="primary" size="mini" icon="el-icon-search">
      批量审核通过
    </el-button> -->
    <el-pagination
      class="pagination-normal"
      layout="prev, pager, next"
      @current-change="handleCurrentChange"
      small
      :page-size="options.limit"
      :total="total">
    </el-pagination>
    <el-table
      :data="tableData"
      style="width: 100%;"
      :height="tableHeight"
      tooltip-effect="dark"
      border
      lazy
      v-loading="loading"
      element-loading-text="拼命加载中"
      element-loading-spinner="el-icon-loading"
      :header-cell-style="{ color:'#000000', 'line-hight':'50px', 'text-align': 'center'}"
      :header-cell-class-name="headerCellClassName"
      @selection-change="handleSelectionChange"
      :selectable="selectableFunc">

      <el-table-column
      type="selection"
      width="55">
      </el-table-column>
      <el-table-column
        label="日期"
        align="center"
        width="130">
        <template slot-scope="scope">
          {{ scope.row.flow ? dateFormat('YYYY-mm-dd',scope.row.flow.datadate) : '' }}
        </template>
      </el-table-column>
      <el-table-column
        label="填写人"
        prop="account"
        align="center"
        width="140">
        <template slot-scope="scope">
            <div  class="reviewer_account">
              <span style="color: #FF7900;" v-if="scope.row.flow">{{ getUserCNName(scope.row.flow.submitter) }}</span>
              <span v-else></span>
            </div>
          </template>
      </el-table-column>
      <el-table-column
        label="详情"
        prop="account"
        align="left">
        <template slot-scope="scope">
          <div>
            {{ scope.row.datawrap[0] ?  scope.row.datawrap[0].description : '--'}}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        fixed="right"
        align="center"
        label="操作"
        width="60"
        >
        <template slot-scope="scope">
          <el-dropdown @command="(val) => handleCommand(val, scope.row)" class="table-opt" trigger="hover">
            <span class="el-dropdown-link">
              <el-button @click="handleClickDropdown(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item
                v-if="!isEgo(scope.row).review"
                :disabled="(isEgo(scope.row).isNoPass&&(isEgo(scope.row).noPassName.toString()!==user_department.self_account))"
                command="审核">
                审核
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>

    <!-- 审核弹窗 -->
    <el-dialog
      :visible.sync="dialogVisible"
      v-if="dialogVisible"
      title="审核"
      width="400px"
      :before-close="handleClose"
      >
      <span style="margin: 0px;" > {{`审核账户 ${getUserCNName(this.rowReviewRow.flow.submitter)} 的申请(${this.dateFormat('YYYY-mm-dd',this.rowReviewRow.flow.datadate)}日)`}}</span>

      <br>
      <br>
      <br>

      <el-radio v-model="reviewStatus" label="通过">通过</el-radio>
      <el-radio v-model="reviewStatus" label="不通过">不通过</el-radio>
      <el-input
        type="textarea"
        :rows="3"
        v-if="reviewStatus === '不通过'"
        v-model="rejectReason"
        placeholder="请输入不通过原因"
        style="margin-top: 10px;"
      ></el-input>
      <el-select size="mini" style="margin-top: 20px;width: 360px;" v-if="reviewStatus === '通过' && this.isFlowCreateProject" v-model="projectManager" placeholder="请选择项目经理">
        <el-option v-for="(item,index) in projectManagers" :key="index" :label="item.name" :value="item.account"></el-option>
      </el-select>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="submitReview" >确定</el-button>
      </span>

    </el-dialog>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import { func_report_bulk_review, func_approve_flow_review } from '@/api/dailyReport'

export default {
  props:{
    listType: Object,
    reList: Number,
    searchInfo: Object,
  },
  data() {
    return {
      projectManager: '',
      projectManagers: [],
      //判断是否新建项目审批
      isFlowCreateProject: false,
      user_department:{},
      // 新审核相关
      rowReviewRow:{},
      dialogVisible: false,
      reviewStatus: '通过',
      rejectReason: '',
      fiftertableData:[],
      tableTreeData: [],
      aboutMe:true,
      options:{
        limit:20,
        offset:0
      },
      tableData: [],
      currentPage: 2,
      total:0,
      tableHeight:0,
      loading:false,
      projects:[],
      projects1:[],
      multipleSelection:[],
      activeRow:{},
      usernamesArray: []
    }
  },
  watch:{
    reList(newVal,oldVal){
      this.options.offset = 0
      // this.options.limit = 10
      this.currentPage = 1
      this.getList(this.searchInfo)
    },
    searchInfo: {
      handler: function (val) {
        this.options.offset = 0
        // this.options.limit = 10
        this.currentPage = 1

        this.getList(val)


      },
      deep: true
    }
  },
  computed: {
  },
  beforeCreate(){

  },
  created(){
    this.getProjects()
  },
  mounted() {
    // this.getList(this.searchInfo)
    this.$nextTick(()=>{
      this.tableHeight = $('#dailyList').height() - 32-40;
    })

  },
  methods: {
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
    handleCommand(command, rowdata) {
      const row = this.tableTreeData.find(it => it.id === rowdata.id)
      if (!row) return;
      if (command == '审核'){
        if (row.flow.name === "flow-create-project" || row.flow.name === "flow-create-presale-chance") {
          this.isFlowCreateProject = true
          this.getUsers(row)
        }
        this.showReviewDialog(row,'pass')
      }
    },
    async getUsers(row) {
      const roletype = row.flow.name === "flow-create-project" ? "manager" : "presalemanager"
      const departmentid = row.flow.datawrap.data.departmentid
      const data = (await this.$api['findAll']('users', { 'departmentid': departmentid, isdeleted: false, roles: roletype })).data
      this.projectManagers = data
    },
    handleClickDropdown(e){
      this.activeRow = e
    },
    // 新审核相关
    showReviewDialog(row,type) {
      this.rowReviewRow = row
      this.rowReviewRow.type = type  // pass rePass
      this.dialogVisible = true;
      this.rejectReason = ''
    },

    handleClose(done) {
      done(); // 关闭对话框
      return
      this.$confirm(`关闭审核`, '操作提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      }).then(() => {
        done(); // 关闭对话框
      }).catch(() => {
        done(false); // 阻止关闭对话框
      });

    },
    // 新审核
    submitReview() {
      let row = this.rowReviewRow
      if(this.reviewStatus === '不通过'){
        const params = {
          "flow": row.flow['_id'], 
          "step": row.id, 
          "status": "审核不通过"
        }
        func_approve_flow_review(params).then(res => {
          this.$message({
            message: '审核完成',
            type: 'success'
          });
          this.getList(this.searchInfo)
          this.dialogVisible = false;
        })

      }else{
        let params = {
          "flow": row.flow['_id'], 
          "step": row.id, 
          "status": "审核通过"
        }
        if (this.isFlowCreateProject) {
          if (!this.projectManager) {
              this.$message({
                message: '请选择项目经理',
                type: 'error'
              });
              return;
            }
            params["params"] = {
              "project_manager": this.projectManager
            }
        }
        
        func_approve_flow_review(params).then(res => {
          this.$message({
            message: '审核完成',
            type: 'success'
          });
          this.getList(this.searchInfo)
          this.dialogVisible = false;
        })
      }
      this.dialogVisible = false;
    },
    async bulkReview(){
      //批量审核
      if(this.multipleSelection.length < 1) {
        this.$message({
          message: '请至少选择一条数据',
          type: 'error'
        });
        return;
      }
      self.loading = true
      const params = this.multipleSelection.map((obj) => {
        return {
          "flow": obj.flow['_id'], 
          "step": obj.id, 
          "status": "审核通过"
        }
      });
      const requests = params.map(param => func_approve_flow_review(param));
      const responses = await Promise.allSettled(requests);
      const errorArr = responses
        .filter(result => result.status === 'rejected')
      if(errorArr.length > 0) {
        this.$message({
          message: `批量审核通过${this.multipleSelection.length - errorArr.length}条,${errorArr.length}条审批失败`,
          type: 'error'
        });
        this.getList(this.searchInfo)
        this.multipleSelection= []
      } else {
        this.$message({
          message: `批量审核通过${this.multipleSelection.length}条`,
          type: 'success'
        });
        this.getList(this.searchInfo)
        this.multipleSelection= []
      }
      self.loading = false
    },
    handleSelectionChange(val){
      for (const item of val) {
        if (item.selected) {
          // 允许选中的逻辑
          // 例如：
          if (item.status!=='审核通过') {
          }else{
            item.selected = false; // 不允许选中 id 为 1 的数据
          }
        }
      }
      const list = val.filter((item) => item.status!=='审核通过');
      this.multipleSelection = list;
      console.log(list);
    },
    selectableFunc(row) {
      // 自定义行是否可选的逻辑
      // 返回 true 表示可选，返回 false 表示不可选
      // 例如：
      // return row.id !== 1; // 不允许选中 id 为 1 的数据
      return (row.status!=='审核通过') ? true : false;
      // return true; // 允许选中所有数据
    },
    getProjects(){
      this.$api['findAll']('projects',{level:2}).then(res=>{
        this.projects = res.data;
      })
      this.$api['findAll']('projects',{level:1}).then(res=>{
        this.projects1 = res.data;
      })
    },
    filerProject(name){
      let arr = this.projects.filter(item=>{
        return item.name == name
      })
      if(arr.length >0){
        return true
      }else{
        return false
      }
    },
    filterName(projectkey){
      let arr2 = this.projects1.filter(item=>{
        return item.shortname == projectkey
      })
      if(arr2.length>0){
        return arr2[0].name
      }else{
        return projectkey
      }
    },
    isEgo(row){
      return {
        isReviewers:false,
        review:false
      }
    },
    headerCellClassName({row, column, rowIndex, columnIndex}) {
      return "headerCelldefault"
    },
    setReviewstatus(reviewstatus){
      if(reviewstatus === "审核不通过"){
        return {
          status:"审核不通过",
          type:'danger'
        }
      }else if(reviewstatus === "未审核"){
        return {
          status:"未审核",
          type:'info'
        }
      }else if(reviewstatus === "审核通过"){
        return {
          status:"审核通过",
          type:'success'
        }
      }else{
        return {
          status:"审核中",
          type:'primary'
        }
      }
    },
    getParentData(rowdata) {
      return this.tableTreeData.filter(it => it.id === rowdata.parentId || it.id === rowdata.id)[0]
    },
    handleClick(row) {
      this.$emit('openReViewDaily',row)
    },
    editer(row,type){
      this.$emit('openEditerDaily',true,type,row)
    },
    handleSizeChange(val) {
      this.options.limit = val
      this.getList(this.searchInfo)
    },
    handleCurrentChange(val) {
      this.options.offset = (val - 1) * this.options.limit;
      this.getList(this.searchInfo)
    },
    async getList(searchInfo){
      let self = this
      self.loading = true
      let options={
        'page[limit]':self.options.limit,
        'page[offset]':self.options.offset,
      }
      if(this.listType.name == 'dailyReview'){
        options['approver'] = Cookies.get('account')
        options['status'] = searchInfo.status
        options['flow.status'] = "审核中"
        if (searchInfo.flow !== "全部") {
          options['flow.name'] = searchInfo.flow
        } else {
          options['flow.name'] = ["flow-create-project","flow-project-add-users","flow-create-presale-chance","flow-project-remove-users"].toString()
        }
      }
      this.$api['findAll']('review-steps', options).then(async res => {
        let list = res.data
        const accounts = Array.from(new Set(list.map(it => it.flow.submitter))).filter(it => it).toString()
        await this.getUserNames(accounts)
        self.total = res.count
        self.tableTreeData = list
        self.tableData = list
        console.log(list)
        self.fiftertableData = list
        self.loading = false;
      })
    },
    setChildren(relationships,included){
      let arr = []
      for(let i=0;i<relationships.length;i++){
        for(let j=0;j<included.length;j++){
          if(relationships[i].id == included[j].id){
            arr.push(included[j])
          }
        }
      }
      return arr;
    },
    load(tree, treeNode, resolve) {
      this.$api['findAll'](`tasks`,{
        report:tree.id
      }).then(res=>{
        resolve(res.data)
      })
    },
    sum(arr,key) {
      var s = 0;
      for (var i=arr.length-1; i>=0; i--) {
        if(arr[i][key]!== '' && arr[i][key]!== null){
          s += arr[i][key];
        }
      }
      return s;
    },
    dateFormat(fmt, date) {
      if (date){
        const dateTimePart = date.substring(0, 10);
        return dateTimePart
      }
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
  },
}
</script>

<style lang="scss" >
.el-tooltip__popper {
  max-width:50%;
}
#dailyList{
  // height:67.5vh;
  height:59.5vh;

  .el-descriptions-item__label:not(.is-bordered-label) {
    margin-right: 2px;
    min-width: 120px;
  }

  .el-dialog {
    border-radius: 12px;
  }

  .el-table--medium .el-table__cell {
      padding: 4px 0;
  }
  .el-table--scrollable-y .el-table__body-wrapper {
      color: #2D2F39;
      font-size: 14px;
  }

  .table-opt {
    .el-icon-more {
      color: #5a5e72;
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

  .normal-time {
    display: flex;
    align-items: center;
    justify-content: center;

    .normaltime {
      color: #50BBAE;
    }

    .overtime {
      color: #EB4747;
    }

    .separate {
      margin: 4px;
    }
  }

  // 去掉hover背景色
  .el-table tbody tr:hover>td, .el-table__fixed-right tbody tr:hover>td{
      background-color:#fff !important
  }

  .pagination-normal {
    position: absolute;
    top: 111px;
    right: 40px;
  }

  .el-pagination button:disabled, .el-pagination .btn-next, .el-pager li, .el-pagination .btn-prev {
    background: transparent;
  }

  .el-pager li.active {
    color: #FF7900;
  }
}
.el-descriptions-item__label{
  width: 100px!important;
}

html body #dailyList .hidden-checkbox-row .el-checkbox__inner{
  // background: pink;
  display: none;
}
html body #dailyList .show-checkbox-row .el-checkbox__inner{
  position: relative;
  // background: pink;
  left: 10px;
}
.columnIndex0 {
  border-right: none !important;
  vertical-align: top !important;
}
.columnIndex1 {
  // background-color: red;
  // border-left: none !important;
  vertical-align: top !important;
}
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

.worktype {
  .el-tag--plain.el-tag--warning {
    background-color: #fff;
    border-color: #FF7900;
    color: #FF7900;
  }
}

.reviewer_account {
  display: flex;
  justify-content: center;

  .cn-name {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    // background: #FF7900;
    background: transparent;
    font-size: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #2D2F39;
    // color: #fff;
  }

  .cn-acc-name {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: transparent;
    font-size: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #FF7900;
  }

  .el-tag.el-tag--warning {
    background-color: #FF7900;
    border-color: #FF7900;
    color: #fff;
  }
}
</style>
