<template>
  <div id="personne">
    <el-card class="box-card">
      <div class="header">
        <el-button icon="el-icon-edit" @click="addPersonne" size="mini" type="primary">人员录入</el-button>
        <el-button icon="el-icon-document-add" size="mini" type="success">批量导入</el-button>
      </div>
      <el-table
        :data="tableData"
        border
        height="100%"
        style="width: 100%">
        <el-table-column
          fixed
          prop="account"
          label="名称"
          width="250">
        </el-table-column>
        <el-table-column
          prop="department"
          label="部门"
          width="250">
        </el-table-column>
        <el-table-column
          prop="role"
          label="角色"
          width="250">
        </el-table-column>
        <el-table-column
          prop="created"
          label="创建时间">
          <template slot-scope="scope">
            {{ scope.row.created?dateFormat('YYYY-mm-dd',scope.row.created):'' }}
          </template>
        </el-table-column>
        <el-table-column
          fixed="right"
          label="操作"
          width="150">
          <template slot-scope="scope">
            <el-button type="text" size="small">编辑</el-button>
            <el-link type="danger" size="small">删除</el-link>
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

    <addPersonneVue :addPersonneProps="addPersonneProps" v-if="addPersonneProps.dialogVisible"/>
  </div>
</template>

<script>
import addPersonneVue from '@/components/projectManage/addPersonne.vue'
export default {
  components:{
    addPersonneVue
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
      addPersonneProps:{
        dialogVisible:false
      }
    }
  },
  created(){
    this.getList()
  },
  methods:{
    getList(){
      this.$api['findAll']('users',this.options).then(res=>{
        this.tableData = res.data;
        this.total = res.count;
      })
    },
    handleSizeChange(val) {
      this.options.limit = val;
      this.getList(this.searchInfo);
    },
    handleCurrentChange(val) {
      this.options.offset = (val - 1) * this.options.limit;
      this.getList(this.searchInfo);
    },
    addPersonne(){
      this.addPersonneProps.dialogVisible = true;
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
    },
  }
}
</script>

<style lang="scss">
#personne{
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
      .header{
        padding-bottom: 10px;
      }
    }
  }
}
</style>