<template>
  <div id="projectManage">
    <el-card class="box-card">
      <div class="header">
        <span class="from-item">
          <b>项目：</b>
          <el-select v-model="searchs.projects" filterable placeholder="请选择" size="mini">
            <el-option
              v-for="item in projects"
              :key="item.projectkey"
              :label="item.projectkey"
              :value="item.projectkey">
            </el-option>
          </el-select>
        </span>
        <el-button icon="el-icon-plus" @click="addProject" size="mini" type="primary">新建项目</el-button>
      </div>
      <div class="projectList">
        <el-table
          :data="tableData"
          border
          height="100%"
          style="width: 100%;">
          <el-table-column
            fixed
            prop="projectnumber"
            label="项目编号"
            width="150">
          </el-table-column>
          <el-table-column
            prop="shortname"
            label="项目缩写"
            width="150">
          </el-table-column>
          <el-table-column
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
            prop="status"
            label="项目状态"
            width="120">
          </el-table-column>
          <el-table-column
            prop="source"
            label="项目来源"
            width="120">
          </el-table-column>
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
            width="100">
            <template slot-scope="scope">
              <el-button type="text" @click="editObject(scope.row)" size="small">编辑</el-button>
              <el-link type="danger" @click="deleteObject(scope.row)" size="small">删除</el-link>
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
  </div>
</template>

<script>
import addProject from '../../components/projectManage/addProject.vue'
export default {
  components:{
    addProject
  },
  data(){
    return{
      options:{
        limit:15,
        offset:0,
        sort:'-created',
      },
      tableData: [],
      currentPage: 1,
      total:0,
      tableHeight:0,
      addProjectProps:{
        dialogVisible:false
      }
    }
  },
  created(){
    this.getList()
  },
  methods:{
    editObject(row){
      this.addProjectProps.row = row
      this.addProjectProps.type = 'edit'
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
#projectManage{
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
        padding-bottom: 10px;
        .from-item{
          display: inline-block;
          margin-right: 15px;
          padding: 5px 0;
        }
      }
    }
  }
}
</style>