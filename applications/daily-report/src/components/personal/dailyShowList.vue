<template>
  <div id="dailyList">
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
      >
      <el-table-column
        label="日期"
        align="center"
        width="130">
        <template slot-scope="scope">
          {{ scope.row.datadate ? dateFormat('YYYY-mm-dd',scope.row.datadate) : '' }}
        </template>
      </el-table-column>
      <el-table-column
        prop="status"
        label="状态"
        align="center"
        width="140">
        <template slot-scope="scope">
          <el-link v-if="scope.row.status">
            <i class="el-icon-success" v-if="scope.row.status == '审核通过'" style="color:#13ce66">
              {{ scope.row.status  }}
            </i>
            <i class="el-icon-error" v-else-if="scope.row.status == '待提交'" style="color:#F56C6C">
              {{ scope.row.status  }}
            </i>
            <i class="el-icon-edit-outline" v-else style="color:#FF7900">
              {{ scope.row.status  }}
            </i>
          </el-link>
        </template>
      </el-table-column>
      <el-table-column
        label="详情"
        prop="account"
        align="left">
        <template slot-scope="scope">
          <div>
            {{ scope.row.datawrap ?  scope.row.datawrap.description : '--'}}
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
                :disabled="scope.row.status !== '审核中'"
                command="关闭">关闭</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import { func_report_bulk_review, func_approve_flow } from '@/api/dailyReport'

export default {
  props:{
    listType:Object,
    reList:Number,
    searchInfo:Object,
    projectReviewers: Array
  },
  data() {
    return {
      // 新审核相关
      rowReviewRow:{},
      dialogVisible: false,
      reviewStatus: '通过',
      rejectReason: '',
      // auditOpinion: '',
      fiftertableData:[],
      tableTreeData: [],
      aboutMe:true,
      options:{
        limit:10,
        offset:0
      },
      tableData: [],
      currentPage: 2,
      total:0,
      tableHeight:0,
      loading:false,
      projects:[],
      multipleSelection:[],
      activeRow:{},
      projects1:[],
      usernamesArray: []
    }
  },
  watch:{
    reList(newVal,oldVal){
      this.options.offset = 0
      this.currentPage = 1
      this.getList(this.searchInfo)
    },
    searchInfo: {
      handler: function (val) {
        this.options.offset = 0
        this.currentPage = 1
        this.getList(val)
      },
      deep: true
    },
  },
  computed: {
  },
  beforeCreate(){

  },
  created(){
    this.getProjects()
  },
  mounted() {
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
    matchDate(row) {
      console.log(row)
      const nowdate = new Date()
      const rowdate = new Date(row.datadate)
      // const nowdateYear = nowdate.getFullYear()
      const nowdateMonth = nowdate.getMonth() + 1
      const nowdateDate = nowdate.getDate()
      // const rowdateYear = rowdata.getFullYear()

      const rowdateMonth = rowdate.getMonth() + 1
      const rowdateDate = rowdate.getDate()
      if(nowdateDate > 3 && nowdateMonth != rowdateMonth) {
        return false;
      }
      return true;
    },
    handleCommand(command, rowdata) {
      const row = this.tableTreeData.find(it => it.id === rowdata.id)
      if (!row) return;
      if (command == '关闭'){
        this.handleClick(row)
      }
    },
    handleClickDropdown(e){
      this.activeRow = e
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
    headerCellClassName({row, column, rowIndex, columnIndex}) {
      return "headerCelldefault"
    },
    handleClick(row) {
      //@wodelu:关闭审核逻辑
      // func_approve_flow({
      //   "cat": "recall", 
      //   "flow": row.id
      // }).then(res => {
      //   this.$message({
      //     message: '关闭日报成功',
      //     type: 'success'
      //   });
      //   this.getList(this.searchInfo)
      // }).catch(err => {
      //   const msg = err.errors[0].detail
      //   this.$message({
      //     message: msg,
      //     type: 'error'
      //   });
      // })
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
      if(this.listType.name == 'dailyList'){
        options['submitter'] = Cookies.get('account')
        if (searchInfo.flow !== "全部") {
          options['name'] = searchInfo.flow
        } else {
          options['name'] = ["flow-create-project","flow-project-add-users","flow-create-presale-chance","flow-project-remove-users"].toString()
        }
      }

      for(let key in searchInfo){
        if(searchInfo[key] != "全部"){
          if(key == 'status'){
            options.status = {
              batch:searchInfo[key]
            }
          }
        }
      }
      delete options.date;
      this.$api['findAll']('view-flows', options).then(async res => {
        let list = res.data
        self.total = res.count
        self.tableTreeData = list
        // const steps = list.map(it => {
        //   it.steps.forEach(step => {
        //     step.flowData = {
        //       "name": it.name,
        //       "alias": it.alias,
        //       "cat": it.cat,
        //       "status": it.status,
        //       "submitter": it.submitter,
        //       "datadate": it.datadate,
        //       "created": it.created,
        //       "updated": it.updated,
        //       "id": it.id
        //     }
        //   })
        //   const item = it.steps
        //   return item
        // }).flat()
        // const stepdatawrap = steps.map(it => {
        //   it.datawrap.forEach(datawrapItem => {
        //     datawrapItem.flowData = it.flowData
        //     datawrapItem.stepData = {
        //       approver: it.approver
        //     }
        //   })
        //   const item = it.datawrap
        //   return item
        // }).flat()
        // const tasks = stepdatawrap.map(it => {
        //   const item = it.data
        //   it.data.flowData = it.flowData
        //   it.data.stepData = it.stepData
        //   return item
        // })
        // const accounts = Array.from(new Set(list.map(it => it.approver))).filter(it => it).toString()
        // await this.getUserNames(accounts)
        self.tableData = list
        self.fiftertableData = list
        console.log(list)
        self.loading = false;
      })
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
.el-button--primary {
  background-color: #FF7900 !important;
  border-color: #FF7900 !important;
}
#dailyList{
  // height:67.5vh;
  height:59.5vh;

  .el-descriptions-item__label:not(.is-bordered-label) {
    margin-right: 2px;
    min-width: 120px;
  }

  .summary-cell {
    color: #2D2F39;
    font-family: Poppins;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }

  .table-tag-cell {
    color: #5A5E72;
    font-family: Poppins;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }

  .el-table {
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

  .el-radio__input.is-checked .el-radio__inner {
    border-color: #FF7900 !important;
    background: #FF7900 !important;
  }

  .el-radio__input.is-checked+.el-radio__label {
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
  // background-color: red;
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

  .el-tag.el-tag--warning {
    background-color: #FF7900;
    border-color: #FF7900;
    color: #fff;
  }
}

</style>
