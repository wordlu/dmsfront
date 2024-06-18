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
      :span-method="objectSpanMethod"
      lazy
      v-loading="loading"
      element-loading-text="拼命加载中"
      element-loading-spinner="el-icon-loading"
      :header-cell-style="{ color:'#000000', 'line-hight':'50px', 'text-align': 'center'}"
      :row-class-name="rowClassName"
      :cell-class-name="cellClassName"
      :header-cell-class-name="headerCellClassName"
      @selection-change="handleSelectionChange"
      :selectable="selectableFunc">

      <el-table-column
      type="selection"
      width="55">
      </el-table-column>

      <!-- <el-table-column
        fixed
        align="center"
        width="50">
        <template slot-scope="scope">
          <span v-if="!scope.row.hasChildren">
          </span>
        </template>
      </el-table-column> -->

      <el-table-column
        label="日期"
        align="center"
        width="130">
        <template slot-scope="scope">
          {{ scope.row.flowData ? dateFormat('YYYY-mm-dd',scope.row.flowData.datadate) : '' }}
        </template>
      </el-table-column>
      <el-table-column
        label="填写人"
        prop="account"
        align="center"
        width="140">
        <template slot-scope="scope">
            <div  class="reviewer_account">
              <!-- <el-tooltip  v-if="scope.row.account" class="item" effect="dark" :content="getUserCNName(scope.row.account)" placement="top">
                <el-button type="text" class="cn-acc-name">{{ getUserLastName(scope.row.account) }}</el-button>
              </el-tooltip> -->
              <span style="color: #FF7900;" v-if="scope.row.flowData">{{ getUserCNName(scope.row.flowData.submitter) }}</span>
              <span v-else></span>
            </div>
          </template>
      </el-table-column>
      <!-- <el-table-column
        prop="flowstatus"
        label="日报状态"
        align="center"
        width="140">
        <template slot-scope="scope">
          <el-link :type="setReviewstatus(scope.row.flowData.status).type" v-if="scope.row.flowData.status">
            <i class="el-icon-success" v-if="setReviewstatus(scope.row.flowData.status).status == '审核通过'" style="color:#13ce66">
              {{(setReviewstatus(scope.row.flowData.status).status=='审核中'||setReviewstatus(scope.row.flowData.status).status=='未审核')?'待审核':setReviewstatus(scope.row.flowData.status).status}}
            </i>
            <i class="el-icon-error" v-if="setReviewstatus(scope.row.flowData.status).status == '审核不通过'" style="color:#F56C6C">
              {{(setReviewstatus(scope.row.flowData.status).status=='审核中'||setReviewstatus(scope.row.flowData.status).status=='未审核')?'待审核':setReviewstatus(scope.row.flowData.status).status}}
            </i>
            <el-tooltip v-if="isEgo(scope.row).isNoPass" class="item" effect="dark" :content="`已被审核员 ${getUserCNName(isEgo(scope.row).noPassName.toString())} 置为不通过 `+(scope.row.rejectreason?scope.row.rejectreason:'')" placement="top">
              <i class="el-icon-warning" style="color:#E6A23C"></i>
            </el-tooltip>
            <i class="el-icon-edit-outline" v-if="((setReviewstatus(scope.row.flowData.status).status == '未审核')||(setReviewstatus(scope.row.flowData.status).status == '审核中'))" style="color:#409EFF">
              {{(setReviewstatus(scope.row.flowData.status).status=='审核中'||setReviewstatus(scope.row.flowData.status).status=='未审核')?'待审核':setReviewstatus(scope.row.flowData.status).status}}
            </i>
          </el-link>
        </template>
      </el-table-column> -->
      <!-- <el-table-column
        prop="stepstatus"
        label="审核状态"
        align="center"
        width="140">
        <template slot-scope="scope">
          <el-link :type="setReviewstatus(scope.row.stepData.status).type" v-if="scope.row.stepData.status">
            {{ scope.row.stepData.status }}
          </el-link>
        </template>
      </el-table-column> -->

      <!-- <el-table-column
        prop="account"
        label="任务详情"
        width="120"> -->

        <el-table-column
          prop="projectkey"
          label="项目"
          align="center"
          style="padding: 0;"
          width="260">
          <template slot-scope="scope">
            <div class="projectkey">
              <el-tag v-if="scope.row.projectkey" class="table-tag-cell" style="margin-bottom: 2px;width: 240px;" type="info">
                {{ scope.row.projectkey === '售前项目' ? scope.row.secprojectname : filterName(scope.row.projectkey) }}
              </el-tag>
              <span v-else></span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
        v-if="user_department.department !==''"
          prop="projectkey"
          label="审核人"
          align="center"
          style="padding: 0;"
          width="140">
          <template slot-scope="scope">
            <div  class="reviewer_account">
              <span v-if="scope.row.stepData">{{ getUserCNName(scope.row.stepData.approver) }}</span>
              <span v-else></span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="worktype"
          label="任务"
          show-overflow-tooltip
          min-width="180">
          <template slot-scope="scope">
            <span class="summary-cell">
              {{ scope.row.summary }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
          prop="worktype"
          align="center"
          label="工时类型"
          width="150">
          <template slot-scope="scope">
            <div  class="worktype">
              <el-tag v-if="scope.row.worktype" style="margin-bottom: 2px;width: 106px;" effect="plain" type="warning">{{ scope.row.worktype }}</el-tag>
              <span v-else></span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="normaltime"
          label="正常工时 | 加班工时"
          align="center"
          min-width="132">
          <template slot-scope="scope">
            <div  class="normal-time">
              <span class="normaltime">{{ scope.row.normaltime }}小时</span>
              <span class="separate">|</span>
              <span class="overtime">{{ scope.row.overtime }}小时</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          label="描述"
          width="50">
          <template slot-scope="scope">
            <el-popover
              placement="right"
              trigger="click">
              <el-descriptions class="margin-top" title="详细信息" :column="2" size="mini" border>
                <el-descriptions-item>
                  <template slot="label">
                    <i class="el-icon-tickets"></i>
                    详情描述
                  </template>
                  {{ !scope.row.comments?'未填写':scope.row.comments }}
                </el-descriptions-item>
              </el-descriptions>
              <svg-icon slot="reference" icon-class="详情" style="cursor: pointer;" />
            </el-popover>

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
              <!-- 首次审核 -->
              <el-dropdown-item
                v-if="!isEgo(scope.row).review"
                :disabled="(isEgo(scope.row).isNoPass&&(isEgo(scope.row).noPassName.toString()!==user_department.self_account))"
                command="审核">
                审核
                <el-tooltip
                  v-if="!isEgo(scope.row).review && isEgo(scope.row).isNoPass" class="item" effect="dark"
                  :content="`已被审核员 ${isEgo(scope.row).noPassName.toString()} 置为不通过`"
                  placement="left">
                  <span><i class="el-icon-warning" style="color:#E6A23C"></i></span>
                </el-tooltip>
              </el-dropdown-item>
              <!-- 重新审核 -->
              <el-dropdown-item
                v-if="isEgo(scope.row).review && ((scope.row.status == '已审核' || scope.row.status == '审核不通过' || scope.row.status == '审核中' || scope.row.status == '审核通过'))"
                :disabled="((scope.row.status == '审核不通过')&&(isEgo(scope.row).noPassName.toString()!=user_department.self_account))"
                command="重新审核">
                重新审核
                <el-tooltip
                  v-if="isEgo(scope.row).review && isEgo(scope.row).isNoPass&&(isEgo(scope.row).noPassName.toString()==user_department.self_account)"
                  class="item" effect="dark"
                  :content="`已被审核员 ${isEgo(scope.row).noPassName.toString()} 置为不通过 `+(scope.row.rejectreason?scope.row.rejectreason:'')"
                  placement="left">
                  <i class="el-icon-warning" style="color:#E6A23C"></i>
                </el-tooltip>
              </el-dropdown-item>
              <!-- <el-dropdown-item command="详情">详情</el-dropdown-item> -->
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>

    <!-- 审核弹窗 -->
    <el-dialog
      :visible.sync="dialogVisible"
      v-if="dialogVisible"
      title="审核日报"
      width="400px"
      :before-close="handleClose"
      >
      <span style="margin: 0px;" > {{`审核账户 ${getUserCNName(this.rowReviewRow.flowData.submitter)} 的日报(${this.dateFormat('YYYY-mm-dd',this.rowReviewRow.flowData.datadate)}日)`}}</span>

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



      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" v-if="(this.rowReviewRow.status == '已审核' || this.rowReviewRow.status == '审核不通过' || this.rowReviewRow.status == '审核中' || this.rowReviewRow.status == '审核通过')" @click="reSubmitReview">确定</el-button>
        <el-button size="mini" type="primary" v-else @click="submitReview" >确定</el-button>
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
      const row = this.tableTreeData.find(it => it.id === rowdata.stepData.id)
      if (!row) return;
      if (command == '审核'){
        this.showReviewDialog(row,'pass')
      } else if (command == '重新审核'){
        this.showReviewDialog(row,'rePass')
      } else if (command == '详情'){
        this.handleClick(row)
      }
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
          "flow": row.flowData['_id'], 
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
        // // 审核
        //   let index = null;
        //   for(let i=0;i<row.reviewers.length;i++){
        //     if(row.reviewers[i] == Cookies.get('account')){
        //       index = i;
        //     }
        //   }
        //   if(index !== null){
        //     row.reviewstatus[index] = -1;
        //     this.$api['updateItem']('reports',row.id,{
        //       account:row.account,
        //       date:row.date,
        //       status:"审核不通过",
        //       reviewers:row.reviewers,
        //       reviewstatus:row.reviewstatus,
        //       department:row.department,
        //       normaltime:row.normaltime,
        //       overtime:row.overtime,
        //       projects:row.projects,
        //       rejectreason:this.rejectReason
        //     }).then(res=>{
        //       this.$message({
        //         message: '审核完成',
        //         type: 'success'
        //       });
        //       this.getList(this.searchInfo)
        //       this.dialogVisible = false;
        //     })
        //   }else{
        //     this.$message({
        //       message: '您没有审核权限',
        //       type: 'warning'
        //     });
        //   }

      }else{
        const params = {
          "flow": row.flowData['_id'], 
          "step": row.id, 
          "status": "审核通过"
        }
        func_approve_flow_review(params).then(res => {
          this.$message({
            message: '审核完成',
            type: 'success'
          });
          this.getList(this.searchInfo)
          this.dialogVisible = false;
        })
        // 通过
        // let index = null;
        // for(let i=0;i<row.reviewers.length;i++){
        //   if(row.reviewers[i] == Cookies.get('account')){
        //     index = i;
        //   }
        // }
        // if(index !== null){
        //   let status;
        //   row.reviewstatus[index] = 1;
        //   let idx = row.reviewstatus.filter((item)=>{
        //     return item == 0
        //   })
        //   let noPass = row.reviewstatus.filter((item)=>{
        //     return item == -1
        //   })
        //   if(noPass.length > 0){
        //     status = "审核不通过"
        //   }else{
        //     if(idx.length > 0 ){
        //       status = "审核中"
        //     }else{
        //       status = "审核通过"
        //     }
        //   }
        //   this.$api['updateItem']('reports',row.id,{
        //     account:row.account,
        //     date:row.date,
        //     status:status,
        //     reviewers:row.reviewers,
        //     reviewstatus:row.reviewstatus,
        //     department:row.department,
        //     normaltime:row.normaltime,
        //     overtime:row.overtime,
        //     projects:row.projects
        //   }).then(res=>{
        //     this.getList(this.searchInfo)
        //     this.dialogVisible = false;
        //   })
        // }else{
        //   this.$message({
        //     message: '您没有审核权限',
        //     type: 'warning'
        //   });
        // }

      }


      // 在这里处理审核提交逻辑，包括 reviewStatus、rejectReason 和 auditOpinion 的值
      console.log('审核状态：', this.reviewStatus);
      console.log('不通过原因：', this.rejectReason);


      // 提交审核数据后，关闭对话框
      this.dialogVisible = false;
    },
    reSubmitReview(){

      let row = this.rowReviewRow
      if(this.reviewStatus === '不通过'){
        row.reviewstatus[index] = -1;

        this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:"审核不通过",
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects,
            rejectreason:this.rejectReason
          }).then(res=>{
            this.getList(this.searchInfo)
            this.dialogVisible = false;
          })
      }else{
        debugger
        const params = {
          "flow": "LD77111d3e", 
          "step": "LDe72073f1", 
          "status": "审核通过"
        }
        func_approve_flow_review()
          // row.reviewstatus[index] = 1;
          // let status = ''
          // let idx = row.reviewstatus.filter((item)=>{
          //   return item == 0
          // })
          // let noPass = row.reviewstatus.filter((item)=>{
          //   return item == -1
          // })

          // if(noPass.length > 0){
          //   status = "审核不通过"
          // }else{
          //   if(idx.length > 0){
          //     status = "审核中"
          //   }else{
          //     status = "审核通过"
          //   }
          // }

          // this.$api['updateItem']('reports',row.id,{
          //   account:row.account,
          //   date:row.date,
          //   status:status,
          //   reviewers:row.reviewers,
          //   reviewstatus:row.reviewstatus,
          //   department:row.department,
          //   normaltime:row.normaltime,
          //   overtime:row.overtime,
          //   projects:row.projects
          // }).then(res=>{
          //   this.$message({
          //       message: '审核完成',
          //       type: 'success'
          //     });
          //   this.getList(this.searchInfo)
          //   this.dialogVisible = false;
          // })
        // }else{
        //   this.$message({
        //     message: '您没有审核权限',
        //     type: 'warning'
        //   });
        // }

      }
    },

    async bulkReview(){
      //批量审核
      debugger
      // const params = {
      //   "flow": row.flowData['_id'], 
      //   "step": row.id, 
      //   "status": "审核通过"
      // }
      // func_approve_flow_review(params).then(res => {
      //   this.$message({
      //     message: '审核完成',
      //     type: 'success'
      //   });
      //   this.getList(this.searchInfo)
      //   this.dialogVisible = false;
      // })
      debugger
      const params = this.multipleSelection.map((obj) => {
        return {
          "flow": row.flowData['_id'], 
          "step": row.stepData.id, 
          "status": "审核通过"
        }
      });
      const requests = params.map(param => func_report_bulk_review(param));
      const responses = await Promise.all(requests);
      func_report_bulk_review({
        "report_ids":report_ids,
        "review":1
      }).then(res=>{
        this.$message({
            message: `批量审核通过`+this.multipleSelection.length+`条`,
            type: 'success'
          });
        this.getList(this.searchInfo)
        this.multipleSelection= []

      })
    },
    // showAboutMe(val){
    //   console.log("showAboutMe")
    //   this.aboutMe = val
    //   // alert(val)
    //   //此处调用列表数据----------
    //   this.getList(this.searchInfo)
    // },
    rowClassName({ row, rowIndex }) {
      // 在此处根据条件来判断是否需要显示多选框，返回对应的类名
      // 示例：根据 row 的某个属性来判断是否显示多选框
      return (row.status!=='审核通过') ? 'show-checkbox-row' : 'hidden-checkbox-row';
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
      // let idx;
      // let isNoPass = false
      // let noPassName = []
      // // 判断自己是否是审核人

      // for(let i=0;i<row.reviewers.length;i++){
      //   if(row.reviewers[i] == Cookies.get('account')){
      //     idx = i
      //   }
      // }

      // for(let i=0;i<row.reviewstatus.length;i++){
      //   if(row.reviewstatus[i] == -1){
      //     isNoPass=true;
      //     noPassName.push(row.reviewers[i])
      //   }
      // }

      // //如果是审核人
      // if(idx !== null){
      //   // 判断自己是否审核过 未审核 false  审核过 true
      //   if(row.reviewstatus[idx] == 0){
      //     return {
      //       isReviewers:true,
      //       review:false,
      //       isNoPass:isNoPass,
      //       noPassName:noPassName
      //     }
      //   }else{
      //     return {
      //       isReviewers:true,
      //       review:true,
      //       isNoPass:isNoPass,
      //       noPassName:noPassName
      //     }
      //   }
      // }else{
      //   //不是审核人
      //   return {
      //     isReviewers:false,
      //     review:false
      //   }
      // }
      return {
        isReviewers:false,
        review:false
      }
    },
    objectSpanMethod:function ({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0 || column.label === '日期' || column.label === '操作' || column.label === '填写人') {
        if (rowIndex === 0 || row.date != this.tableData[rowIndex-1].date || row.account != this.tableData[rowIndex-1].account) {
          let rowspan = 0;
          this.tableData.forEach( element => {
            if (element.date === row.date && element.account === row.account) {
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
      if (columnIndex === 0 || column.label === '状态' || column.label === '描述') {
        return "headerCelldefault withBorder"
      } else if (column.label === '任务' || column.label === '项目') {
        return "headerCelldefault textLeft"
      }
      return "headerCelldefault"
    },
    cellClassName({row,column,rowIndex,columnIndex}){
      if(column.label === '日期'){
        return "columnIndex0"
      }
      if(column.label === '填写人' || column.label === '操作'){
        return "columnIndex1"
      }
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
      // if(reviewstatus.filter((item)=>{
      //   return item == -1
      // }).length > 0){
      //   return {
      //     status:"审核不通过",
      //     type:'danger'
      //   }
      // }else if(reviewstatus.filter((item)=>{
      //   return item == 0
      // }).length == reviewstatus.length){
      //   return {
      //     status:"未审核",
      //     type:'info'
      //   }
      // }else if(reviewstatus.filter((item)=>{
      //   return item == 1
      // }).length == reviewstatus.length){
      //   return {
      //     status:"审核通过",
      //     type:'success'
      //   }
      // }else{
      //   return {
      //     status:"审核中",
      //     type:'primary'
      //   }
      // }
    },
    pass(row){
      // 新审核
      this.$confirm(`通过账户 ${row.account}的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          let status;
          row.reviewstatus[index] = 1;
          let idx = row.reviewstatus.filter((item)=>{
            return item == 0
          })
          let noPass = row.reviewstatus.filter((item)=>{
            return item == -1
          })
          if(noPass.length > 0){
            status = "审核不通过"
          }else{
            if(idx.length > 0 ){
              status = "审核中"
            }else{
              status = "审核通过"
            }
          }
          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:status,
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      }).catch(() => {

      });
    },
    noPass(row){
      this.$confirm(`不通过账户 ${row.account}的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
      }).then(() => {


        this.$prompt('请输入不通过原因', '输入原因', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: '不能为空'
        }).then(({ value }) => {
          // 审核
          let index = null;
          for(let i=0;i<row.reviewers.length;i++){
            if(row.reviewers[i] == Cookies.get('account')){
              index = i;
            }
          }
          if(index !== null){
            row.reviewstatus[index] = -1;
            this.$api['updateItem']('reports',row.id,{
              account:row.account,
              date:row.date,
              status:"审核不通过",
              reviewers:row.reviewers,
              reviewstatus:row.reviewstatus,
              department:row.department,
              normaltime:row.normaltime,
              overtime:row.overtime,
              projects:row.projects,
              rejectreason:value
            }).then(res=>{
              this.getList(this.searchInfo)
            })
          }else{
            this.$message({
              message: '您没有审核权限',
              type: 'warning'
            });
          }
          // 审核
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '取消'
          });
        });




      }).catch(() => {

      });
    },
    rePass(row){
      this.$confirm(`重审账户 ${row.account}的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
        confirmButtonText: '通过',
        cancelButtonText: '不通过',
        type: 'error'
      }).then(() => {
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }

        if(index !== null){
          row.reviewstatus[index] = 1;
          let status = ''
          let idx = row.reviewstatus.filter((item)=>{
            return item == 0
          })
          let noPass = row.reviewstatus.filter((item)=>{
            return item == -1
          })

          if(noPass.length > 0){
            status = "审核不通过"
          }else{
            if(idx.length > 0){
              status = "审核中"
            }else{
              status = "审核通过"
            }
          }

          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:status,
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      }).catch(() => {
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          row.reviewstatus[index] = -1;
          // 审核不通过
          this.$prompt('请输入不通过原因', '输入原因', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputPattern: /^[^\s]+[\s]*.*$/,
          inputErrorMessage: '不能为空'
          })
          .then(({ value }) => {
            this.$api['updateItem']('reports',row.id,{
              account:row.account,
              date:row.date,
              status:"审核不通过",
              reviewers:row.reviewers,
              reviewstatus:row.reviewstatus,
              department:row.department,
              normaltime:row.normaltime,
              overtime:row.overtime,
              projects:row.projects,
              rejectreason:value
            }).then(res=>{
              this.getList(this.searchInfo)
            })

          })
          // 审核不通过

        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      });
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
      // 日报列表页面 不过滤
      if(this.listType.name == 'dailyList'){
          this.aboutMe = false
      }

      let self = this
      self.loading = true
      let options={
        'page[limit]':self.options.limit,
        'page[offset]':self.options.offset,
        "sort":"-datadate",
        "filter[cat]": "日报审核",
        "filter[name]":"step-report-review",
      }
      if(this.listType.name == 'dailyReview'){
        options['approver'] = Cookies.get('account')
      }

      for(let key in searchInfo){
        if(searchInfo[key] != "全部"){
          if(key == 'date'){
            options['datadate_min'] = searchInfo[key][0]
            // 兼容后端问题时间增加一天---
            if (searchInfo[key][1]) {

              // 输入的日期字符串
              const inputDateStr = searchInfo[key][1];

              // 创建一个 Date 对象
              const inputDate = new Date(inputDateStr);

              // 增加一天
              inputDate.setDate(inputDate.getDate() + 1);

              // 获取增加一天后的日期字符串
              const nextDayDateStr = inputDate.toISOString().split('T')[0];

              console.log('兼容后端问题时间增加一天'+nextDayDateStr);


              options['datadate_max'] = nextDayDateStr
            }else{
              options['datadate_max'] = searchInfo[key][0]
            }
            // 兼容后端问题时间增加一天 end

          }
          if(key == 'status'){
            options.status = {
              batch:searchInfo[key]
            }
          }else if(key == 'projects'){
            options['datawrap.data.projects'] = {
              batch:searchInfo[key]
            }
          }else if(key == 'account'){
            options['flow.submitter'] = {
              batch:searchInfo[key]
            }
          }else{
            options[key] = searchInfo[key]
          }
        }
      }
      delete options.date;
      this.$api['findAll']('review-steps', options).then(async res => {
        let list = res.data
        self.total = res.count
        self.tableTreeData = list
        const steps = list.map(it => {
          it.flowData = it.flow
          return it
        }).flat()
        const stepdatawrap = steps.map(it => {
          it.datawrap.forEach(datawrapItem => {
            datawrapItem.flowData = it.flowData
            datawrapItem.stepData = {
              approver: it.approver,
              status: it.status,
              id: it.id
            }
          })
          const item = it.datawrap
          return item
        }).flat()
        const tasks = stepdatawrap.map(it => {
          const item = it.data
          it.data.flowData = it.flowData
          it.data.stepData = it.stepData
          return item
        })
        const submitter_arr = list.map(it => it.flow.submitter)
        const approver_arr = list.map(it => it.approver)
        const accounts = Array.from(new Set([submitter_arr,approver_arr].flat())).filter(it => it).toString()
        await this.getUserNames(accounts)
        self.tableData = tasks
        self.fiftertableData = tasks
        self.loading = false;
      })
      
      // this.$api['findAll']('reports',options).then(async res=>{
      //   let list = JSON.parse(JSON.stringify(res.data))
      //   self.total = res.count;
      //   for(let i=0;i<list.length;i++){
      //     list[i].hasChildren = true;
      //     let relationships = list[i].relationships.tasks.data;
      //     list[i].children = this.setChildren(relationships,res.included);
      //   }

      //   self.tableTreeData = list
      //   const taskList = self.fn(list)
      //   const arr = taskList

      //   const rev_arr = arr.map(it => it.reviewer)
      //   const acc_arr = arr.map(it => it.account)
      //   const accounts = Array.from(new Set([rev_arr,acc_arr].flat())).filter(it => it).toString()
      //   await this.getUserNames(accounts)
      //   debugger
      //   self.tableData = arr
      //   self.fiftertableData = arr
      //   console.log(this.fiftertableData,'fiftertableData');
      //   self.loading = false;
      // })
    },
    fn(source, top){
      let res = []
      source.forEach(el=>{
          if (!el.hasChildren) {
            const val = el
            val.date = top.date
            val.reviewstatus = top.reviewstatus
            val.parentId = top.id
            val.reviewers = top.reviewers
            val.rejectreason = top.rejectreason
            val.childStatus = val.status
            val.status = top.status
            val.account = top.account
            res.push(val)
          }
          (el.hasChildren && el.children.length === 0) && res.push(el)
          el.hasChildren && res.push(...this.fn(el.children, el))
      })
      return res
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
