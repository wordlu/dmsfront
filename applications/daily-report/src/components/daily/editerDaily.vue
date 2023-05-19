<template>
  <div id="editerDaily">
    <el-dialog
    title="填写日报"
      :visible.sync="editerDailyProps.dialogVisible"
      width="70%"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :inline="true" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm" size="mini"
          v-loading="loading"
          element-loading-text="自动拉取日报"
          element-loading-spinner="el-icon-loading"
          element-loading-background="rgba(0, 0, 0, 0.8)">
          <el-form-item label="部门" prop="region">
            <el-select v-model="ruleForm.department" placeholder="请选择部门">
              <el-option :label="func_reviewers_info.user_department.department" value="shanghai"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="姓名" prop="region">
            <el-select v-model="ruleForm.region" placeholder="请选择姓名">
              <el-option :label="ruleForm.region" value="shanghai"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="日期" prop="date1">
            <el-date-picker
              v-model="ruleForm.date1"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择日期"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>

          <el-button type="success" size="mini" :disabled="ruleForm.date1 == defaultDate?false:true" @click="exportJiraTask" v-if="!editerDailyProps.row">自动导入jira任务</el-button>

          <br>

          <div style="padding:7px 45px">
            <el-table
              :data="tableData"
              style="width: 100%"
              :default-sort = "{prop: 'date', order: 'descending'}"
              >
              <el-table-column
                type="index"
                label="序号"
                sortable
                fixed
                width="70">
              </el-table-column>
              <el-table-column
                label="项目"
                width="120">
                <template slot-scope="scope">
                  <el-select v-model="scope.row.projectkey" placeholder="请选择项目" v-if="scope.row.type == 'add'" size="mini">
                    <el-option
                      v-for="item in func_reviewers_info.projects"
                      :key="item.projectkey"
                      :label="item.projectkey"
                      :value="item.projectkey">
                    </el-option>
                  </el-select>
                  <span v-else>{{ scope.row.projectkey }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="任务"
                width="180">
                <template slot-scope="scope">
                  <el-input size="mini" v-model.trim="scope.row.summary" v-if="scope.row.type == 'add'" placeholder="请输入内容"></el-input>
                  <span v-else>{{ scope.row.summary }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="timeType"
                label="工时类型"
                width="180">
                <template slot-scope="scope">
                  <el-select v-model="scope.row.worktype" placeholder="请选择工时类型" size="mini">
                    <el-option
                      v-for="item in workTypes"
                      :key="item"
                      :label="item"
                      :value="item">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                label="正常工时(小时)"
                width="180">
                <template slot-scope="scope">
                  <el-input-number v-model="scope.row.normaltime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="24"></el-input-number>
                </template>
              </el-table-column>
              <el-table-column
                prop="overtime"
                label="加班工时(小时)"
                width="180">
                <template slot-scope="scope">
                  <el-input-number v-model="scope.row.overtime" size="mini" :precision="1" :min="0.0" :step="0.5" :max="24"></el-input-number>
                </template>
              </el-table-column>
              <el-table-column
                label="状态"
                width="120">
                <template slot-scope="scope">
                  <!-- <el-input size="mini" v-model="scope.row.status" v-if="scope.row.type == 'add'" placeholder="请输入内容"></el-input> -->
                  <el-select v-model="scope.row.status" placeholder="请选择任务状态" v-if="scope.row.type == 'add'" size="mini">
                    <el-option
                      v-for="item in taskStatus"
                      :key="item"
                      :label="item"
                      :value="item">
                    </el-option>
                  </el-select>
                  <span v-else>{{ scope.row.status }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="进展描述"
                width="350">
                <template slot-scope="scope">
                  <el-input size="mini" v-model="scope.row.comments"  placeholder="请输入内容"></el-input>
                </template>
              </el-table-column>
              <el-table-column
                prop="address"
                fixed="right"
                label="操作"
                width="120"
                :formatter="formatter">
                <template slot-scope="scope">

                  <el-link 
                    type="primary"
                    v-if="scope.row.type == 'add'"
                    @click="handleAdd(scope.$index, scope.row)"
                  >新增</el-link>
                  
                  <el-link 
                    type="danger"
                    v-else
                    @click="handleDelete(scope.$index, scope.row)"
                  >删除</el-link>

                </template>
              </el-table-column>
            </el-table>
          </div>
            
          <div class="submitForm">
            <el-button size="mini" type="primary" @click="submitForm('ruleForm')">{{editerDailyProps.row?"提交编辑":"创建日报"}}</el-button>
            <el-button size="mini" @click="closeDialog">取消</el-button>
          </div>
        </el-form>
      </span>
    </el-dialog>
  </div>
</template>

<script>

import { getJiraTasks } from '@/api/dailyReport'
import Cookies from 'js-cookie'

export default {
  props:{
    editerDailyProps:Object
  },
  data(){
    return{
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
        shortcuts: [{
          text: '今天',
          onClick(picker) {
            picker.$emit('pick', new Date());
          }
        }, {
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
        }]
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
        name: [
          { required: true, message: '请输入活动名称', trigger: 'blur' },
          { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        region: [
          { required: true, message: '请选择活动区域', trigger: 'change' }
        ],
        date1: [
          { type: 'date', required: true, message: '请选择日期', trigger: 'change' }
        ],
        type: [
          { type: 'array', required: true, message: '请至少选择一个活动性质', trigger: 'change' }
        ],
        resource: [
          { required: true, message: '请选择活动资源', trigger: 'change' }
        ],
        desc: [
          { required: true, message: '请填写活动形式', trigger: 'blur' }
        ]
      },
      tableData:[{type:"add",projectKey:"无",normaltime:0,overtime:0}],
      currentPage: 1,
      loading: false,
      workTypes:[
        "项目管理","售前支持","需求分析","架构及详细设计","编码及实现","测试设计及执行","上线部署","验收与售后"
      ],
      taskStatus:[
        "待开始","进行中（正常）","进行中（延期）","已完成"
      ],
      deleteIds:[]
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    this.getNowTime()
    this.getList()
    this.ruleForm.region = Cookies.get('account')
    this.ruleForm.department = this.func_reviewers_info.user_department.department
  },
  methods:{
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
    submitForm(){
      if(this.tableData.length == 1){
        this.$confirm('未添加任务', '提示', {
          confirmButtonText: '确定',
          showCancelButton:true,
          type: 'warning'
        })
      }else{
        let reviewers = []
        let reviewstatus = []
        let projects = []

        let normaltime = 0;
        let overtime = 0;

        for(let i=0;i<this.tableData.length;i++){
          if(i > 0){
            //寻找审核人
            if(this.tableData[i].projectkey){
              let itemReviewer = this.func_reviewers_info.projects.filter((item)=>{
                return item.projectkey == this.tableData[i].projectkey
              })

              if(itemReviewer.length>0){
                if(itemReviewer[0].projectlead == '' || !itemReviewer[0].projectlead){
                  reviewers.push(this.func_reviewers_info.user_department.leader)
                }else{
                  reviewers.push(itemReviewer[0].projectlead)
                }
              }

              //获取所有的项目
              projects.push(this.tableData[i].projectkey)

            }else{
              this.tableData[i].projectkey = "无"
              reviewers.push(this.func_reviewers_info.user_department.leader)
            }

            //计算正常工时及加班工时
            if(this.tableData[i].normaltime !== null){
              normaltime += parseFloat(this.tableData[i].normaltime)
            }
            
            if(this.tableData[i].overtime !== null){
              overtime += parseFloat(this.tableData[i].overtime)
            }
            
            //获取所有的项目
            projects.push(this.tableData[i].projectkey)

          }
        } 
        if(normaltime > 8){
          this.$confirm('正常工时不得超过八小时', '提示', {
            confirmButtonText: '确定',
            showCancelButton:false,
            type: 'warning'
          })
          return;
        }

        if(overtime > 4 ){
          this.$confirm('加班工时不得超过四小时', '提示', {
            confirmButtonText: '确定',
            showCancelButton:false,
            type: 'warning'
          })
          return;
        }

        reviewers.push('xin.he')

        for(let i=0;i<Array.from(new Set(reviewers)).length;i++){
          reviewstatus.push(0)
        }

        if(this.editerDailyProps.row){
          this.$api['updateItem']('reports',this.editerDailyProps.row.id,{
            account:Cookies.get('account'),
            date:this.ruleForm.date1,
            status:"未审核",
            reviewers:Array.from(new Set(reviewers)),
            reviewstatus:reviewstatus,
            department:this.ruleForm.department,
            normaltime:normaltime,
            overtime:overtime,
            projects:Array.from(new Set(projects))
          }).then(res=>{
            let id = res._jv.id
            for(let i=0;i<this.tableData.length;i++){
              if(i > 0){
                this.tableData[i].report = id
                if(this.tableData[i].id){
                  this.$api['updateItem']('tasks',this.tableData[i].id,this.tableData[i]).then(res=>{
                    console.log(res,'res')
                  })
                }else{
                  this.$api['addItem']('tasks',this.tableData[i]).then(res=>{
                    console.log(res,'res')
                  })
                }
              }
            }

            for(let i=0;i<this.deleteIds.length;i++){
              this.$api['removeitem']('tasks',this.deleteIds[i])
            }

          })
        }else{
          this.$api['addItem']('reports',{
            account:Cookies.get('account'),
            date:this.ruleForm.date1,
            status:"未审核",
            reviewers:Array.from(new Set(reviewers)),
            reviewstatus:reviewstatus,
            department:this.ruleForm.department,
            normaltime:parseFloat(parseFloat(normaltime).toFixed(1)),
            overtime:parseFloat(parseFloat(overtime).toFixed(1)),
            projects:Array.from(new Set(projects))
          }).then(res=>{
            let id = res._jv.id
            for(let i=0;i<this.tableData.length;i++){
              if(i > 0){
                this.tableData[i].report = id
                this.$api['addItem']('tasks',this.tableData[i]).then(res=>{
                  console.log(res,'res')
                })
              }
            }
          })
        }
        this.$emit('closeEditer')
        this.handleClose()
      }
    },
    handleAdd(index,row){
      if(!row.summary || !row.worktype || !row.normaltime  || !row.status){
        this.$confirm('请完善任务内容(任务名称、工时类型、正常工时及任务状态属于必填内容)', '提示', {
          confirmButtonText: '确定',
          showCancelButton:true,
          type: 'warning'
        })
      }else{
        delete this.tableData[index].type;
        this.tableData.unshift({type:"add",projectKey:"无",normaltime:0,overtime:0});
        this.total = this.tableData.length;
      }
      
    },
    handleDelete(index,row){
      if(row.id){
        this.deleteIds.push(row.id)
      }
      this.tableData.splice(index,1);
      this.total = this.tableData.length;
    },
    exportJiraTask(){
      this.loading = true;
      getJiraTasks().then(res=>{
        for(let i=0;i<res.data.length;i++){
          for(var key in res.data[i].attributes){
            res.data[i][key] = res.data[i].attributes[key]
          }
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
          console.log(res,'需要编辑的数据')
          for(let i=0;i<res.data.length;i++){
            this.tableData.push(res.data[i])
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
          self.tableData.push(res.data[j])
        }
      }
    },
    handleClose(){
      this.editerDailyProps.dialogVisible = false;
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
#editerDaily{
  .el-form-item__label{
    width: 60px !important;
  }
  .submitForm{
    width: 100%;
    display: flex;
    justify-content: right;
  }
}

</style>