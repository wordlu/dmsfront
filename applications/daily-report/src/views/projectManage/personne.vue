<template>
  <div id="personne">
    <!-- 组织架构树 -->
    <zTreeVue  @child-event="handleChildEvent" @reData="reData" :treesOptions="treesOptions" @groupsList="groupsList" @getUserList="getUserList()"/>
    <el-card class="box-card">
      <span class="title">人员管理</span>
      <!-- 按钮 -->
      <span class="from-item" style="text-align: right;position: relative;bottom: 25px;" v-if="!editPersonProps">
        <!-- <el-button @click="search" type="success" icon="el-icon-search" size="mini">搜索</el-button> -->
          <!-- <el-button icon="el-icon-edit" @click="addPersonne" size="mini" type="primary">人员录入</el-button> -->
          <!-- <el-button @click="updateFile" icon="el-icon-document-add" size="mini" type="success">批量导入</el-button> -->
          <el-button icon="el-icon-edit" @click="synchronization" size="mini" type="primary">人员同步</el-button>
      </span>
        <!-- <span class="from-item" >

        </span> -->
      <div class="header">
        <span class="from-item">
          <b>人员名称：</b>
          <el-input size="mini" v-model="searchs.name" placeholder="请输入人员名称" clearable></el-input>
        </span>
        <span class="from-item">
          <b>部门：</b>
          <el-select v-model="searchs.departmentid" filterable placeholder="请选择部门" size="mini" :disabled="btnFrontend('buttonporjectListEditProject')">
            <el-option
              v-for="item in departments.filter((item) => item.level =='2')"
              :key="item.id"
              :label="item.name"
              :value="item.id">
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
          <el-select v-model="searchs.roles" filterable placeholder="请选择角色" size="mini" clearable>
            <el-option
              v-for="item in roles"
              :key="item.name"
              :label="item.cn_name"
              :value="item.name">
            </el-option>
          </el-select>
        </span>

      </div>
      <el-table
        :data="tableData.filter(obj => obj.isdeleted!==true)"
        border
        height="100%"
        style="width: 100%"
        class="no-border-table"
        tooltip-effect="dark"
        :header-cell-style="{ color:'#000000', 'line-hight':'23px', 'text-align': 'left','background': 'rgba(240, 241, 245, 1)'}"
        :header-cell-class-name="headerCellClassName"
        :cell-class-name="cellClassName"
        align="center"
        >
        <el-table-column
          fixed
          prop="name"
          label="名称"
          width="250">
          <template slot-scope="scope">

            {{scope.row.name||scope.row.account}}
          </template>
        </el-table-column>
        <el-table-column
          prop="department"
          label="部门"
          width="250">
        </el-table-column>
        <el-table-column
          prop="roles"
          label="角色"
          width="250">
          <template slot-scope="scope">
            <!-- {{ scope.row.role!=''?scope.row.role:scope.row.roles.join(',') }} -->
            <!-- {{scope.row.roles.join(',')}} -->
            {{ scope.row.roles.map(role => roles.find(item => item.name === role).cn_name).join(', ') }}
          </template>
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
          width="60">


          <!-- <template slot-scope="scope">
            <el-button type="text" size="small" @click="editPersonne(scope.row)">编辑</el-button>
            <el-button type="text" size="small" @click="updatePassWord(scope.row)">修改密码</el-button>
            <el-link style="margin-left: 10px;" type="danger" size="small" @click="deletePersonne(scope.row)">删除</el-link>
          </template> -->

          <!--  -->
          <template slot-scope="scope">
              <el-dropdown @command="(val) => handleCommand(val, scope.row)" class="table-opt">
                <span class="el-dropdown-link">
                  <el-button @click="handleClickDropdown(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <!-- <el-dropdown-item command="编辑"  size="small"  icon="el-icon-more">编辑</el-dropdown-item> -->
                  <!-- <el-dropdown-item command="修改密码"  size="small" icon="el-icon-more">修改密码</el-dropdown-item> -->
                  <el-dropdown-item command="归档"  :disabled="scope.row.isdeleted" size="small" icon="el-icon-more">归档</el-dropdown-item>
                  <!-- <el-dropdown-item command="删除"  size="small" icon="el-icon-more">删除</el-dropdown-item> -->


                </el-dropdown-menu>
              </el-dropdown>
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
      <el-pagination  class="jjj"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[15, 20, 30, 40]"
        :page-size="options.limit"
        layout="prev, pager, next"
        :total="total">
      </el-pagination>
    </el-card>

    <addPersonneVue :addPersonneProps="addPersonneProps" @reList="reList" v-if="addPersonneProps.dialogVisible"/>
    <uploadFileVue :uploadFileProps="uploadFileProps" @reList="reList" v-if="uploadFileProps.dialogVisible"/>
    <updatePassWordProps :updatePassWordProps="updatePassWordProps" v-if="updatePassWordProps.dialogVisible"/>
  </div>
</template>

<script>
import { func_users_synchronous,func_remove_user_roles ,func_user_projects} from '@/api/dailyReport'

import addPersonneVue from '@/components/projectManage/addPersonne.vue'
import uploadFileVue from '@/components/projectManage/uploadFile.vue'
import updatePassWordProps from '@/components/projectManage/updatePassWord.vue'
import zTreeVue from '@/components/ztree/index.vue'
import { fetchComponentsAction } from '@/api/dailyReport'
export default {
  props:{
    editPersonProps:''
  },
  components:{
    addPersonneVue , uploadFileVue , updatePassWordProps,
    zTreeVue
  },
  data(){
    return{
      frontend:[],//权限
      treesOptions:[],
      departments:[],
      searchs:{
        name:null,
        // department:null,
        departmentid:null,
        groups:null,
        roles:null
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
      // roles:[
      //   '部门成员','项目经理','部门负责人'
      // ],
      roles: [
        { name: 'user', cn_name: '普通用户' },
        { name: 'manager', cn_name: '项目经理' },
        { name: 'depmanager', cn_name: '部门经理' },
        { name: 'presalemanager', cn_name: '售前经理' },
        { name: 'rdvp', cn_name: 'BU经理' }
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
        // console.log(this.departments,'xxx');
      },
      deep: true
    },
  },
  created(){
    // 日报和标注 获取权限
    const data = {
      LDProject: encodeURI('dailyReport')
    }
    fetchComponentsAction(data).then(res=>{
      // this.managers = res.data
      console.log(res,'人员管理');
      this.frontend = res.frontend
    })
    // 老版本部门功能 getDepartments函数替代
    // for(let key in this.func_reviewers_info.departments){
    //   this.departments.push(key)
    // }



    // 部门 groups
    this.getDepartments()

    this.getList()
  },
  mounted(){
    // 获取带有 "el-card" 类的元素
  var cardElement = document.querySelector('.el-card');

    // 移除 "is-always-shadow" 类
    if (cardElement) {
      cardElement.classList.remove('is-always-shadow');
    }
  },
  methods:{
    btnFrontend(btn){
      return !this.frontend.includes(btn)

    },


    synchronization() {
      // this.$message({
      //   message: '同步中'
      // })
      // 人员同步
      func_users_synchronous().then((res)=>{

        console.log(res.data.message);
        this.$message({
          type: 'success',
          message: res.data.message
      })
        // alert('人员同步')
      })
    },
    handleCommand(command, row) {
      console.log(command, row)
      // const row = this.tableTreeData.filter(it => it.id === rowdata.parentId)[0]
      if (!row) return;
      if (command == '编辑'){
        this.editPersonne(row)

      } else if (command == '删除'){
        this.deletePersonne(row)
      } else if (command == '修改密码'){
        this.updatePassWord(row)
      } else if (command == '归档'){

        this.remove_user_roles(row)
      }
    },
    remove_user_roles(row){
      this.$confirm('此操作将归档该人员，非组织架构调整请谨慎操作, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        func_remove_user_roles(row).then((res)=>{
        // alert('归档')
        // console.log(res);
        this.$message({
            type: 'success',
            message: res.data.message||res.data.msg
          });
          this.getList()

      })

      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消归档'
        });
      });



    },
    handleClickDropdown(e){
      this.activeRow = e
    },
    //
    headerCellClassName({row, column, rowIndex, columnIndex}) {
      if (column.label === '状态' || column.label === '描述') {
        return "headerCelldefault withBorder"
      } else if (column.label === '任务' || column.label === '项目') {
        return "headerCelldefault textLeft"
      }
      return "headerCelldefault"
    },
    cellClassName({row,column,rowIndex,columnIndex}){
      // if(columnIndex === 0){
      //   return "columnIndex0"
      // }
      // if(columnIndex === 1 || column.label === '操作'){
      //   return "columnIndex1"
      // }
      return "columnIndex0"
    },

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

        // if (this.func_reviewers_info.user_department.department =='rdvp') {
        //   this.departments = departments
        //   console.log(departments,'departments');
        // }else{
        //   this.departments = departments.filter((item) => item.name ==this.func_reviewers_info.user_department.department);
        //   this.searchs.departmentid = this.departments[0].departmentid
        // }


        // this.total = res.count;

      })


      // this.$api['findAll']('groups')
      // .then(res=>{
      //   console.log(res,'groups');
      //   // this.tableData = res.data;
      //   // this.total = res.count;
      // })


      // 部门
      func_user_projects({'dailytype':'dailyStatistics'}).then( res=>{
          console.log(res.data,'data---');
          let list=res.data.departments

          // const accounts = Array.from(new Set(res.data.projects.map(it => it.manager))).filter(it => it).toString()
          // await this.getUserNames(accounts)
          // this.tableData = res.data.projects;
          // this.departments = list.map(item => item.name);
          this.departments = list
          console.log(list,'func_user_projects');
          this.department = list.filter((item) => item.level =='2')
          console.log(this.department,'func_user_projects');
          this.searchs.departmentid = list.filter((item) => item.level =='2')[0].id

          // this.total = res.count


      })

    },
    updatePassWord(row){
      // this.$message({
      //   showClose: true,
      //   duration:0,
      //   message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      // })

      // return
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

      // if(this.options.account && this.options.account !== ''){
      //   // 模糊查询
      //   this.options.fuzzyMatch = [
      //     'account',this.options.account
      //   ]
      //   delete this.options.account;
      // }else{
      //   delete this.options.fuzzyMatch
      // }

      if(this.options.name && this.options.name !== ''){
        // 模糊查询
        this.options.fuzzyMatch = [
          'name',this.options.name
        ]
        delete this.options.name;
      }else{
        delete this.options.fuzzyMatch
      }
      // 重置为页码
      // this.options.limit = 10;
      this.options.offset = 0;
      this.currentPage = 1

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
      this.currentPage = val
      this.options.offset = (val - 1) * this.options.limit;
      this.getList(this.searchInfo);
    },
    addPersonne(){
      // this.$message({
      //   showClose: true,
      //   duration:0,
      //   message: '请联系管理员进行操作,后期开发,请联系管理员张天阳tianyang.zhang@liangdao.ai'
      // })

      // return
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
  // padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  display: flex;
  background-color: #fff;
  .el-icon-more {
      color: #5a5e72;
  }
  .el-table {
    border-radius: 12px;
  }
  .jjj{
    display: flex;
  justify-content: center;
  // margin-top: 20px; /* 根据需要调整上边距 */
  }
  .title{
    font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          // font-size: 16px;
          font-size: 28px;
          line-height: 40px;
          color: #2d2f39;
          margin-left: 12px;
  }
  .el-card{
    width: 100%;
    height: calc(100vh - 85px);
    border: none;
    .el-card__body{
      height: 100%;
      display: flex;
      overflow: auto;
      flex-direction: column;
      // .header{
      //   display: flex;
      //   flex-wrap: wrap;
      //   .from-item{
      //     display: inline-block;
      //     margin-right: 15px;
      //     padding: 5px 0;
      //     display: flex;
      //     align-items: center;
      //     .el-input{
      //       width: 180px;
      //     }
      //   }
      // }
      .header{
        // margin-top: 8px;
        display: flex;
        flex-wrap: wrap;
        border-radius: 12px;
        background: #F9F9FB;
        padding: 12px;
        position: relative;
        top: -15px;
        // .from-item{
        //   display: inline-block;
        //   margin-right: 15px;
        //   padding: 5px 0;
        //   display: flex;
        //   align-items: center;
        //   .el-input{
        //     width: 180px;
        //   }
        // }
        //
        .from-item{
          // display: inline-block;
          display: flex;
          flex-direction: column;
          margin-right: 15px;
          padding: 5px 0;

          b {
            color: #8D91A5;
            font-size: 12px;
            margin-bottom: 4px;
          }
        }
        //
      }
    }
  }
  //
  .headerCelldefault {
    color: #8D91A5 !important;
    background: #f3f4f7 !important;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    border-right: none !important;
    // text-align: left;
  }
  .withBorder {
    border-right: 1px solid #dfe6ec !important;
  }
  .textLeft {
    text-align: left !important;
  }

}

.button-normal:hover, .button-normal:active, .button-normal:focus {
    color: #FF7900;
    border-radius: 4px;
    border-color: #FF7900;
    background: white;
  }

  .complete-btn {
    width: 100px;
    padding: 7px 30px 7px 15px;
    margin-right: -14px;
  }
  .columnIndex0 {
    // background-color: red;
    border-right: none !important;
    vertical-align: top !important;
    text-align: center;
  }
  .columnIndex1 {
    // background-color: red;
    // border-left: none !important;
    vertical-align: top !important;
  }
</style>
