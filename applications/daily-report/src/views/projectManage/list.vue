<template>
  <div id="projectManage">
    <el-card class="box-card">
      <div class="header">
        <el-button icon="el-icon-plus" @click="addProject" size="mini" type="primary">新建项目</el-button>
      </div>
      <el-table
        :data="tableData"
        border
        style="width: 100%">
        <el-table-column
          fixed
          prop="projectnumber"
          label="项目编号"
          width="180">
        </el-table-column>
        <el-table-column
          prop="shortname"
          label="项目缩写"
          width="180">
        </el-table-column>
        <el-table-column
          prop="name"
          label="项目名称"
          width="180">
        </el-table-column>
        <el-table-column
          prop="manager"
          label="项目经理"
          width="180">
        </el-table-column>
        <el-table-column
          prop="projecttype"
          label="项目类型"
          width="180">
        </el-table-column>
        <el-table-column
          prop="status"
          label="项目状态"
          width="180">
        </el-table-column>
        <el-table-column
          prop="startdate"
          label="开始时间"
          width="150">
        </el-table-column>
        <el-table-column
          prop="enddate"
          label="结束时间"
          width="150">
        </el-table-column>
        <el-table-column
          prop="source"
          label="项目来源"
          width="300">
        </el-table-column>
        <el-table-column
          prop="department"
          label="所属部门"
          width="300">
        </el-table-column>
        <el-table-column
          fixed="right"
          label="操作"
          width="100">
          <template slot-scope="scope">
            <el-button @click="handleClick(scope.row)" type="text" size="small">查看</el-button>
            <el-button type="text" size="small">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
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
    <addProject :addProjectProps="addProjectProps" v-if="addProjectProps.dialogVisible"/>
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
        offset:0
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
    addProject(){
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
      flex-direction: column;
      // #dailyList{
      //   flex: 1;
      // }

      .header{
        padding-bottom: 10px;
      }
    }
  }
}
</style>