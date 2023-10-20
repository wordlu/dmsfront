<template>
  <div id="personne">
    <!-- 组织架构树 -->
    <!-- <zTreeVue  @child-event="handleChildEvent" @reData="reData" :treesOptions="treesOptions" @groupsList="groupsList" @getUserList="getUserList()"/> -->
    <el-card class="box-card">
      <div class="header">
        <span class="from-item">
          <b>人员名称：</b>
          <el-input size="mini" v-model="searchs.account" placeholder="请输入人员名称" clearable></el-input>
        </span>
        <span class="from-item">
          <b>部门：</b>
          <el-select v-model="searchs.departmentid" filterable placeholder="请选择部门" size="mini" :clearable="this.func_reviewers_info.user_department.department =='rdvp'">
            <el-option
              v-for="item in departments.filter((item) => item.cat =='departments')"
              :key="item.id"
              :label="item.name"
              :value="item.departmentid">
            </el-option>
          </el-select>
        </span>
        <!-- <span class="from-item">
          <b>临时组：</b>
          <el-select v-model="searchs.groups" filterable placeholder="请选择临时组" size="mini" clearable>
            <el-option
              v-for="item in departments.filter((item) => item.cat =='groups')"
              :key="item.id"
              :label="item.name"
              :value="item.groupid">
            </el-option>
          </el-select>
        </span> -->
        <span class="from-item" >
          <b>角色：</b>
          <el-select v-model="searchs.role" filterable placeholder="请选择角色" size="mini" clearable>
            <el-option
              v-for="item in roles"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span>
        <span class="from-item" v-if="!editPersonProps">
          <el-button @click="search" type="success" icon="el-icon-search" size="mini">搜索</el-button>
          <el-button icon="el-icon-edit" @click="addPersonne" size="mini" type="primary">人员录入</el-button>
          <el-button @click="updateFile" icon="el-icon-document-add" size="mini" type="success">批量导入</el-button>
        </span>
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
        <el-table-column v-if="!editPersonProps"
          fixed="right"
          label="操作"
          width="180">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="editPersonne(scope.row)">编辑</el-button>
            <el-button type="text" size="small" @click="updatePassWord(scope.row)">修改密码</el-button>
            <el-link style="margin-left: 10px;" type="danger" size="small" @click="deletePersonne(scope.row)">删除</el-link>
          </template>
        </el-table-column>
        <el-table-column v-else
          fixed="right"
          label="操作"
          width="180">
          <template slot-scope="scope">
            <el-button v-if="scope.row.department==editPersonProps.row.department" type="text" size="small" @click="addPerson2Project(scope.row)">添加人员</el-button>
            <el-button v-else type="text" size="small" @click="addPerson2Project(scope.row)">借调人员</el-button>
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

    <addPersonneVue :addPersonneProps="addPersonneProps" @reList="reList" v-if="addPersonneProps.dialogVisible"/>
    <uploadFileVue :uploadFileProps="uploadFileProps" @reList="reList" v-if="uploadFileProps.dialogVisible"/>
    <updatePassWordProps :updatePassWordProps="updatePassWordProps" v-if="updatePassWordProps.dialogVisible"/>
  </div>
</template>

<script>
// import { get_departments } from '@/api/dailyReport'
import addPersonneVue from '@/components/projectManage/addPersonne.vue'
import uploadFileVue from '@/components/projectManage/uploadFile.vue'
import updatePassWordProps from '@/components/projectManage/updatePassWord.vue'
// import zTreeVue from '@/components/ztree/index.vue'
export default {
  props:{
    editPersonProps:''
  },
  components:{
    addPersonneVue , uploadFileVue , updatePassWordProps,
    // zTreeVue
  },
  data(){
    return{
      treesOptions:[],
      departments:[],
      searchs:{
        account:null,
        // department:null,
        departmentid:null,
        groups:null,
        role:null
      },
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
      },
      uploadFileProps:{
        dialogVisible:false
      },
      updatePassWordProps:{
        dialogVisible:false
      },
      roles:[
        '部门成员','项目经理','部门负责人'
      ],
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  watch:{
    searchs:{
      handler(newVal){
        this.search()
        console.log(this.departments);
      },
      deep: true
    },
  },
  created(){
    // 老版本部门功能 getDepartments函数替代
    // for(let key in this.func_reviewers_info.departments){
    //   this.departments.push(key)
    // }



    // 部门 groups
    this.getDepartments()

    this.getList()
  },
  methods:{
    addPerson2Project(row){
      this.$emit('childEvent', row);
    },
    getUserList(){
      this.getList()
      console.log('getUserList');
    },
    groupsList(data){
      console.log(data,'dagroupsList');
    },
    reData(){
      console.log('111');
    },
    handleChildEvent(dataFromChild) {
      this.options.offset = 0

      if (dataFromChild.departmentid) {
        this.searchs.groups = '';
        this.searchs.departmentid = dataFromChild.departmentid
      }

      // // 部门 中文
      // if (dataFromChild.department) {
      //   this.searchs.department = dataFromChild.department
      // }
      // groups
      if (dataFromChild.groups) {
        this.searchs.departmentid = '';
        this.searchs.groups = dataFromChild.groups
      }

      // return



      // this.$api['findAll']('users',this.options).then(res=>{
      //   this.tableData = res.data;
      //   this.total = res.count;
      // })

      // this.options ={
      //   ...this.options,...dataFromChild
      // }

      // this.dataFromZTREE = dataFromChild;
    },
    getDepartments(){
      this.$api['findAll']('structures',{level:2})
      .then(res=>{

        const departments = res.data.map(item => {
          let departmentid = item.relationships.department.data?item.relationships.department.data.id:undefined
          let groupid = item.relationships.group.data?item.relationships.group.data.id:undefined

          item.departmentid = departmentid
          item.groupid = groupid

          // if (item.relationships[item.cat].data.id) {
          //   return {...item, 'searchid': item.relationships[item.cat].data.id }; // 创建包含新属性值的新对象
          // }


        // if (item.relationships.department?.data.id) {
        //   return {...item, 'departmentid': item.relationships.department.data.id }; // 创建包含新属性值的新对象
        // }

        return item; // 对于其他对象，保持不变

        });
        if (this.func_reviewers_info.user_department.department =='rdvp') {
          this.departments = departments
          console.log(departments,'departments');
        }else{
          this.departments = departments.filter((item) => item.name ==this.func_reviewers_info.user_department.department);
          this.searchs.departmentid = this.departments[0].departmentid
        }


        // this.total = res.count;

      })


      this.$api['findAll']('groups')
      .then(res=>{
        console.log(res,'groups');
        // this.tableData = res.data;
        // this.total = res.count;
      })
    },
    updatePassWord(row){
      this.$message({
        showClose: true,
        duration:0,
        message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      })

      return
      this.updatePassWordProps.row = row
      this.updatePassWordProps.dialogVisible = true
    },
    updateFile(){
      this.$message({
        showClose: true,
        duration:0,
        message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      })
      return
      this.uploadFileProps.dialogVisible = true;
    },
    editPersonne(row){
      // this.$message({
      //   showClose: true,
      //   duration:0,
      //   message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      // })
      // return
      this.addPersonneProps.type = 'edit'
      this.addPersonneProps.row = row
      this.addPersonneProps.dialogVisible = true
    },
    deletePersonne(row){
      // this.$message({
      //   showClose: true,
      //   duration:0,
      //   message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      // })
      // return
      this.$confirm('此操作将永久删除该人员，非组织架构调整请谨慎操作, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$api['removeitem']('users',row.id).then(res=>{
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
    search(){
      for(let key in this.searchs){
        if(this.searchs[key] !== '' && this.searchs[key] !== null){
          this.options[key] = this.searchs[key]
        }else{
          delete this.options[key]
        }
      }

      if(this.options.account && this.options.account !== ''){
        this.options.fuzzyMatch = [
          'account',this.options.account
        ]
        delete this.options.account;
      }else{
        delete this.options.fuzzyMatch
      }

      this.getList()
    },
    reList(){
      this.getList()
    },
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
      this.$message({
        showClose: true,
        duration:0,
        message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      })

      return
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
  // display: flex;
  .el-card{
    width: 100%;
    height: calc(100vh - 105px);
    .el-card__body{
      height: 100%;
      display: flex;
      overflow: auto;
      flex-direction: column;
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
