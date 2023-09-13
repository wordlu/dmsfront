<template>
  <div id="secproject">
    <el-card class="box-card">
      <div class="header">
        <span class="from-item">
          <b>项目名称：</b>
          <el-input size="mini" v-model="searchs.name" placeholder="请输入项目名称" clearable></el-input>
        </span>
        <span class="from-item">
          <b>项目经理：</b>
          <el-select v-model="searchs.manager" filterable placeholder="请选择项目经理" size="mini" clearable>
            <el-option
              v-for="item in managers"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span>
        <span class="from-item">
          <b>部门：</b>
          <el-select v-model="searchs.department" filterable placeholder="请选择部门" size="mini" clearable>
            <el-option
              v-for="item in departments"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span>
        <span class="from-item">
          <el-button @click="search" type="success" icon="el-icon-search" size="mini">搜索</el-button>
          <el-button icon="el-icon-plus" @click="addProject" size="mini" type="primary">新建售前机会</el-button>
          <el-button icon="el-icon-download" @click="exportList" size="mini" type="warning">售前项目列表导出</el-button>
        </span>
      </div>
      <div class="projectList">
        <el-table
          :data="tableData"
          border
          height="100%"
          style="width: 100%;">
          <el-table-column
            fixed
            prop="name"
            label="项目名称"
            width="180">
          </el-table-column>
          <el-table-column
            prop="manager"
            label="项目经理"
            width="150">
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
            prop="chancedepartment"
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
            width="140">
            <template slot-scope="scope">
              <el-button type="text" v-if="scope.row.status !== '已关闭'&&scope.row.status !== '已关闭'" @click="editObject(scope.row)" size="small">编辑</el-button>
              <el-link type="danger" @click="deleteObject(scope.row)" size="small">删除</el-link>
              <!-- 如果不属于售前的项目 and 没有approvaldate的字段 就会显示 立项按钮 -->
              <el-button type="text" v-if="(scope.row.status !== '关闭'&&scope.row.status !== '已关闭')&&!hassecprojectname(scope.row.shortname) && !scope.row.approvaldate" @click="projectApproval(scope.row)" size="small">关联</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[15, 20, 30, 40]"
        :page-size="options.limit"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </el-card>
    <addProject @reList="reList" :addProjectProps="addProjectProps" v-if="addProjectProps.dialogVisible"/>
    <projectApprovalVue @reList="reList" :projectApprovalProps="projectApprovalProps" v-if="projectApprovalProps.dialogVisible" />
  </div>
</template>

<script>
import addProject from '../../components/projectManage/addsecproject.vue'
import projectApprovalVue from '@/components/projectManage/projectApproval.vue'
const { export_json_to_excel } = require('@/excel/Export2Excel');

export default {
  components:{
    addProject , projectApprovalVue
  },
  data(){
    return{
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
      searchs:{
        name:null,
        manager:null,
        status:null,
        department:"售前部门",
        projecttype:null
      },
      managers:[],
      departments:["售前部门"],
      status:[
        '进行中',
        '暂停',
        '已关闭',
        '延期'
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
      ]
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    this.getList()
    this.getManager()
  },
  methods:{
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
    getManager(){
      this.managers = this.func_reviewers_info.roles.pre_sale_manager
    },
    editObject(row){
      this.addProjectProps.row = row;
      this.addProjectProps.type = 'edit';
      this.addProjectProps.dialogVisible = true;
    },
    deleteObject(row){
      this.$confirm('此操作将永久删除该项目, 是否继续?', '提示', {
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
      this.$api['findAll']('projects',this.options).then(res=>{
        this.tableData = res.data;
        this.total = res.count
      })
    },
    handleSizeChange(val) {
      this.options.limit = val
      this.getList(this.searchInfo)
    },
    handleCurrentChange(val) {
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
  .el-card{
    width: 100%;
    height: calc(100vh - 105px);
    .el-card__body{
      height: 100%;
      display: flex;
      overflow: auto;
      flex-direction: column;
      .projectList{
        height: 100%;
      }
      .header{
        display: flex;
        flex-wrap: wrap;
        .from-item{
          display: inline-block;
          margin-right: 15px;
          padding: 5px 0;
          display: flex;
          align-items: center;
          .el-input{
            width: 180px;
          }
        }
      }
    }
  }
}
</style>
