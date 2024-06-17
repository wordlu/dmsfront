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
      :span-method="objectSpanMethod"
      :height="tableHeight"
      tooltip-effect="dark"
      border
      lazy
      v-loading="loading"
      element-loading-text="拼命加载中"
      element-loading-spinner="el-icon-loading"
      :header-cell-style="{ color:'#000000', 'line-hight':'50px', 'text-align': 'center'}"
      :row-class-name="rowClassName"
      :cell-class-name="cellClassName"
      :header-cell-class-name="headerCellClassName"
      >
      <el-table-column
        label="日期"
        align="center"
        width="130">
        <template slot-scope="scope">
          {{ scope.row.flowData ? dateFormat('YYYY-mm-dd',scope.row.flowData.datadate) : '' }}
        </template>
      </el-table-column>

      <el-table-column
        prop="status"
        label="状态"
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
            <!-- 提示信息 -->
            <el-tooltip v-if="isEgo(scope.row).isNoPass" class="item" effect="dark" :content="`已被审核员 ${getUserCNName(isEgo(scope.row).noPassName.toString())} 置为不通过 `+(scope.row.rejectreason?scope.row.rejectreason:'')" placement="top">
              <i class="el-icon-warning" style="color:#E6A23C"></i>
            </el-tooltip>
            <i class="el-icon-edit-outline" v-if="((setReviewstatus(scope.row.flowData.status).status == '未审核')||(setReviewstatus(scope.row.flowData.status).status == '审核中'))" style="color:#409EFF">
              {{(setReviewstatus(scope.row.flowData.status).status=='审核中'||setReviewstatus(scope.row.flowData.status).status=='未审核')?'待审核':setReviewstatus(scope.row.flowData.status).status}}
            </i>
          </el-link>
        </template>
      </el-table-column>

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
              <!-- <el-tag v-if="scope.row.projectkey" style="margin-bottom: 2px;width: 106px;" type="info">{{ scope.row.projectkey }}</el-tag> -->
              <el-tag v-if="scope.row.projectkey" class="table-tag-cell" style="margin-bottom: 2px;width: 240px;" type="info">
                {{ scope.row.projectkey === '售前项目' ? scope.row.secprojectname : filterName(scope.row.projectkey) }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          label="审核人"
          align="center"
          style="padding: 0;"
          width="140">
          <template slot-scope="scope">
            <div class="reviewer_account">
              <!-- <el-tag v-if="scope.row.reviewer" style="margin-bottom: 2px;" type="warning">{{ scope.row.reviewer }}</el-tag> -->
              <!-- <el-tooltip v-if="scope.row.reviewer" class="item" effect="dark" :content="getUserCNName(scope.row.reviewer)" placement="top">
                <el-button type="text" class="cn-name">{{ getUserLastName(scope.row.reviewer) }}</el-button>
              </el-tooltip> -->
              <span v-if="scope.row.stepData">{{ getUserCNName(scope.row.stepData.approver) }}</span>
              <span v-else></span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="summary"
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
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="normaltime"
          label="正常工时 | 加班工时"
          align="center"
          width="132">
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
              <el-dropdown-item
                :disabled="setReviewstatus(scope.row.flowData.status).status == '已审核'?true
                :setReviewstatus(scope.row.flowData.status).status == '审核不通过'?false
                :setReviewstatus(scope.row.flowData.status).status == '未审核'?false
                :true"
                command="编辑">编辑</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import { func_report_bulk_review } from '@/api/dailyReport'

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
        limit:20,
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
    getUserLastName(val) {
      const data = this.usernamesArray.find(it => it.account === val)
      return data ? data.name.charAt(data.name.length - 1) : val.split('.').pop()
    },
    matchDate(row) {
      console.log(row)
      const nowdate = new Date()
      const rowdate = new Date(row.flowData.datadate)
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
      const row = this.tableTreeData.find(it => it.id === rowdata.flowData.id)
      if (!row) return;
      if (command == '编辑'){
        if (!this.matchDate(rowdata)) {
          this.$message({
            message: '不能修改本月份之前数据',
            type: 'warning'
          });
          return;
        }
        this.editer(row,'update')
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
      // reSubmitReview
    },

    handleClose(done) {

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
        // 审核
          let index = null;
          for(let i=0;i<row.reviewers.length;i++){
            if(row.reviewers[i] == Cookies.get('account')){
              index = i;
            }
          }
          if(index !== null){
            row.flowData.status[index] = -1;
            this.$api['updateItem']('reports',row.id,{
              account:row.account,
              date:row.date,
              status:"审核不通过",
              reviewers:row.reviewers,
              reviewstatus:row.flowData.status,
              department:row.department,
              normaltime:row.normaltime,
              overtime:row.overtime,
              projects:row.projects,
              rejectreason:this.rejectReason
            }).then(res=>{
              this.$message({
                message: '审核完成',
                type: 'success'
              });
              this.getList(this.searchInfo)
              this.dialogVisible = false;
            })
          }else{
            this.$message({
              message: '您没有审核权限',
              type: 'warning'
            });
          }

      }else{
        // 通过
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          let status;
          row.flowData.status[index] = 1;
          let idx = row.flowData.status.filter((item)=>{
            return item == 0
          })
          let noPass = row.flowData.status.filter((item)=>{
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
            reviewstatus:row.flowData.status,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
            this.dialogVisible = false;
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }

      }
      // 提交审核数据后，关闭对话框
      this.dialogVisible = false;
    },
    reSubmitReview(){

      let row = this.rowReviewRow
      if(this.reviewStatus === '不通过'){
        //
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          row.flowData.status[index] = -1;

          this.$api['updateItem']('reports',row.id,{
              account:row.account,
              date:row.date,
              status:"审核不通过",
              reviewers:row.reviewers,
              reviewstatus:row.flowData.status,
              department:row.department,
              normaltime:row.normaltime,
              overtime:row.overtime,
              projects:row.projects,
              rejectreason:this.rejectReason
            }).then(res=>{
              this.getList(this.searchInfo)
              this.dialogVisible = false;
            })
          // 审核不通过

        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
        //

      }else{
        // 通过
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }

        if(index !== null){
          row.flowData.status[index] = 1;
          let status = ''
          let idx = row.flowData.status.filter((item)=>{
            return item == 0
          })
          let noPass = row.flowData.status.filter((item)=>{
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
            reviewstatus:row.flowData.status,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.$message({
                message: '审核完成',
                type: 'success'
              });
            this.getList(this.searchInfo)
            this.dialogVisible = false;
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }

      }
    },

    bulkReview(){
      //批量审核
      const report_ids = this.multipleSelection.map((obj) => obj.id);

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
      //
    },
    showAboutMe(val){
      this.aboutMe = val
      // alert(val)
      //此处调用列表数据----------
      this.getList(this.searchInfo)
    },
    rowClassName({ row, rowIndex }) {
      // 在此处根据条件来判断是否需要显示多选框，返回对应的类名
      // 示例：根据 row 的某个属性来判断是否显示多选框
      return (row.hasChildren&&row.status!=='审核通过') ? 'show-checkbox-row' : 'hidden-checkbox-row';
    },
    handleSelectionChange(val){
      for (const item of val) {
        if (item.selected) {
          // 允许选中的逻辑
          // 例如：
          if (item.hasChildren&&item.status!=='审核通过') {
          }else{
            item.selected = false; // 不允许选中 id 为 1 的数据
          }
        }
      }
      const list = val.filter((item) => item.hasChildren&&item.status!=='审核通过');
      this.multipleSelection = list;
    },
    selectableFunc(row) {

      // 自定义行是否可选的逻辑
      // 返回 true 表示可选，返回 false 表示不可选
      // 例如：
      // return row.id !== 1; // 不允许选中 id 为 1 的数据
      return (row.hasChildren&&row.status!=='审核通过') ? true : false;
      //return true; // 允许选中所有数据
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
      const arr = this.projectReviewers.filter(item=>{
        return item.project_key === projectkey
      })
      if(arr.length>0){
        return arr[0].project_name
      }else{
        let arr2 = this.projects1.filter(item=>{
          return item.shortname == projectkey
        })
        if(arr2.length>0){
          return arr2[0].name
        }else{
          return projectkey
        }
        this.$api['findAll']('projects',{shortname:projectkey}).then(res=>{
          return res.data[0].name
        })
      }
    },
    // filterReviewer(projectkey){
    //   const arr = this.projectReviewers.filter(item=>{
    //     return item.project_key === projectkey
    //   })
    //   if(arr.length>0){
    //     return arr[0].projectlead
    //   }else{
    //     return ''
    //   }
    // },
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

      // for(let i=0;i<row.flowData.status.length;i++){
      //   if(row.flowData.status[i] == -1){
      //     isNoPass=true;
      //     noPassName.push(row.reviewers[i])
      //   }
      // }

      // //如果是审核人
      // if(idx !== null){
      //   // 判断自己是否审核过 未审核 false  审核过 true
      //   if(row.flowData.status[idx] == 0){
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
      if (columnIndex === 0 || columnIndex === 1 || column.label === '操作') {
        if (rowIndex === 0 || row.flowData.datadate != this.tableData[rowIndex-1].flowData.datadate) {
          let rowspan = 0;
          this.tableData.forEach( element => {
            if (element.flowData.datadate === row.flowData.datadate) {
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
    // pass(row){
    //   // 新审核
    //   this.$confirm(`通过账户 ${row.account}的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'success'
    //   }).then(() => {
    //     let index = null;
    //     for(let i=0;i<row.reviewers.length;i++){
    //       if(row.reviewers[i] == Cookies.get('account')){
    //         index = i;
    //       }
    //     }
    //     if(index !== null){
    //       let status;
    //       row.flowData.status[index] = 1;
    //       let idx = row.flowData.status.filter((item)=>{
    //         return item == 0
    //       })
    //       let noPass = row.flowData.status.filter((item)=>{
    //         return item == -1
    //       })
    //       if(noPass.length > 0){
    //         status = "审核不通过"
    //       }else{
    //         if(idx.length > 0 ){
    //           status = "审核中"
    //         }else{
    //           status = "审核通过"
    //         }
    //       }
    //       this.$api['updateItem']('reports',row.id,{
    //         account:row.account,
    //         date:row.date,
    //         status:status,
    //         reviewers:row.reviewers,
    //         reviewstatus:row.flowData.status,
    //         department:row.department,
    //         normaltime:row.normaltime,
    //         overtime:row.overtime,
    //         projects:row.projects
    //       }).then(res=>{
    //         this.getList(this.searchInfo)
    //       })
    //     }else{
    //       this.$message({
    //         message: '您没有审核权限',
    //         type: 'warning'
    //       });
    //     }
    //   }).catch(() => {

    //   });
    // },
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
            row.flowData.status[index] = -1;
            this.$api['updateItem']('reports',row.id,{
              account:row.account,
              date:row.date,
              status:"审核不通过",
              reviewers:row.reviewers,
              reviewstatus:row.flowData.status,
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
          row.flowData.status[index] = 1;
          let status = ''
          let idx = row.flowData.status.filter((item)=>{
            return item == 0
          })
          let noPass = row.flowData.status.filter((item)=>{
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
            reviewstatus:row.flowData.status,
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
          row.flowData.status[index] = -1;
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
              reviewstatus:row.flowData.status,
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
    handleClick(row) {
      this.$emit('openReViewDaily',row)
    },
    editer(row,type){
      this.$emit('openEditerDaily',true,type,row, this.projects1)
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
        "filter[name]":"flow-report-review",
        // "filter[datawrap.data.projects]":"DS"
        // "include":"tasks"
      }
      if(this.listType.name == 'dailyReview'){
        options.reviewers = Cookies.get('account')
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
            options['submitter'] = {
              batch:searchInfo[key]
            }
          }else{
            options[key] = searchInfo[key]
          }
        }
      }
      delete options.date;
      this.$api['findAll']('report-flows', options).then(async res => {
        let list = res.data
        self.total = res.count
        self.tableTreeData = list
        const steps = list.map(it => {
          it.steps.forEach(step => {
            step.flowData = {
              "name": it.name,
              "alias": it.alias,
              "cat": it.cat,
              "status": it.status,
              "submitter": it.submitter,
              "datadate": it.datadate,
              "created": it.created,
              "updated": it.updated,
              "id": it.id
            }
          })
          const item = it.steps
          return item
        }).flat()
        const stepdatawrap = steps.map(it => {
          it.datawrap.forEach(datawrapItem => {
            datawrapItem.flowData = it.flowData
            datawrapItem.stepData = {
              approver: it.approver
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
        const accounts = Array.from(new Set(steps.map(it => it.approver))).filter(it => it).toString()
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
      //   const arr = self.fn(list)
      //   const accounts = Array.from(new Set(arr.map(it => it.reviewer))).filter(it => it).toString()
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
        debugger
          if (!el.children) {
            const val = el
            val.date = top.date
            val.reviewstatus = top.reviewstatus
            val.rejectreason = top.rejectreason
            val.reviewers = top.reviewers
            val.parentId = top.id
            res.push(val)
          }
          el.children && res.push(...this.fn(el.children, el))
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
.el-button--primary {
  background-color: #FF7900 !important;
  border-color: #FF7900 !important;
}
#dailyList{
  // height:67.5vh;
  height:59.5vh;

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
