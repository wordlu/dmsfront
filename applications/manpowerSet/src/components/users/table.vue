<template>
  <div class="script_table">
    <!-- task -->
    <div class="addUser" >
      <el-button type="success" @click="addUser" icon="el-icon-plus" size="small">新增用户</el-button>
    </div>
    <!-- 列表 -->
    <el-table 
      ref="multipleTable"
      :data="tableData"
      stripe
      style="width: calc(100%-56px);height: calc(100% - 0px);overflow: auto;">
      <!-- 公司名称 -->
      <el-table-column
        label="taskname" >
        <template slot-scope="scope">
        {{scope.row?.tenant}}
        </template>
      </el-table-column>
      <!-- 用户名称 -->
      <el-table-column
        label="用户名称" >
        <template slot-scope="scope">
        {{scope.row?.name}}
        </template>
      </el-table-column>
      <el-table-column
        prop="id"
        label="id" >
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>
      <!-- 数据集名称 -->
      <el-table-column >
        <template slot-scope="scope">
          <span v-for="(item2,index) in (scope.row.relationships.groups?.data?scope.row.relationships.groups?.data:[])" :key="index">{{groupsMap[item2.id]}} </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="name"
        label="操作"
        width="50">
        <template slot-scope="scope">
          <el-dropdown @command="(val) => handleCommand(val, scope.row)">
            <span class="el-dropdown-link">
              <el-button type="text" size="small" icon="el-icon-more"></el-button>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item  command="changePwd" icon="el-icon-more">修改密码</el-dropdown-item>
              <el-dropdown-item  command="edit" icon="el-icon-more">编辑</el-dropdown-item>
              <el-dropdown-item  command="del" icon="el-icon-more">删除</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <!-- 翻页 -->
    <div class="paging">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage"
        :page-size="10"
        layout="prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
    <!-- dialog -->
    <el-dialog title="新建用户" width="500px" :visible.sync="addDialog">
      <el-input v-model="addData.name" placeholder="姓名" style="margin-bottom: 10px;"></el-input>
      <br>
      <el-input v-model="addData.tenant" placeholder="公司"></el-input>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addDialog = false">取 消</el-button>
        <el-button type="primary" @click="addUserhandle">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 编辑 -->
    <el-dialog title="编辑用户" width="500px" :visible.sync="editDialog">
      <el-input v-model="editData.name" placeholder="姓名" style="margin-bottom: 10px;"></el-input>
      <el-input v-model="editData.tenant" placeholder="公司" style="margin-bottom: 10px;"></el-input>
      <el-select v-model="editDataGroups" multiple  placeholder="用户组">
        <el-option
          v-for="item in treesOptions"
          @change="$forceUpdate()"
          :key="item.id"
          :label="item.name"
          :value="item.id">
        </el-option>
      </el-select>
      <span slot="footer" class="dialog-footer">
        <el-button @click="editDialog = false">取 消</el-button>
        <el-button type="primary" @click="editHandle()">确 定</el-button>
      </span>
    </el-dialog>
    <changePasswordVue :changePasswordProps="changePasswordProps" v-if="changePasswordProps.dialogVisible" />
    <addUserProps @setList="getList" :addUserProps="addUserProps" v-if="addUserProps.dialogVisible"/>
  </div>
</template>
<script>
import { label_tasks_user_remove , deleteUser } from '@/api/label_dms'
import tags from '@/components/tags/tags.vue'
import changePasswordVue from '../manpower/changePassword.vue'
import addUserProps from './components/addUser.vue'
export default {
  components:{
    tags , changePasswordVue , addUserProps
  },
  props:{
    search:Object,
    iconsall:Array,
    dataFromZTREE:Object
  },
  data(){
    return{
      editDataGroups:[],
      editDataGroupsold:[],
      editDataGroupsUserId:'',
      treesOptions:[],
      addDialog:false,
      editDialog:false,
      addData:{

      },
      editData:{},
      runArridList:[],//标记已执行的 id列表
      tableData:[],
      currentPage:0,
      total:0,
      params:{
        offset:0,
        limit:10
      },
      groupsMap:{},
      changePasswordProps:{
        dialogVisible:false
      },
      addUserProps:{
        dialogVisible:false
      }
    }
  },
  watch:{
    search:{
      handler(newVal){

        // this.params = newVal
        // let tags = []
        // newVal.icons.forEach(item => {
        //   tags.push(item.id)
        // });
        if(newVal.name !== '' || newVal.name){
          this.params.name = newVal.name
        }else{
          if (this.params.name) {
            delete this.params.name
          }
          
        }

        if(newVal.tenant !== '' || newVal.tenant){
          this.params.tenant = newVal.tenant
        }else{
          if (this.params.tenant) {
            delete this.params.tenant
          }
        }
        if(newVal.groups !== '' || newVal.groups){
          this.params.groups = newVal.groups
        }else{
          if (this.params.groups) {
            delete this.params.groups
          }
        }
        // this.params.tags = tags.toString()
        this.getListInit()
        this.getList()
      },
      deep: true
    },
    dataFromZTREE(newValue, oldValue) {
      console.log('dataFromZTREE:', newValue);
      
    },
    treesOptions(newValue, oldValue){
      console.log('treesOptions:', newValue);
    }
  },
  created(){
    this.getList()
    this.getgroups1()
  },
  methods: {
    arraysHaveCommonElements(array1, array2) {
      return array1.every(element => array2.includes(element));
    },
    compareArrays(array1, array2) {
      const added = array2.filter(item => !array1.includes(item));
      const removed = array1.filter(item => !array2.includes(item));
      return { added, removed };
    },
    getgroups1(){
      this.$labelApi['findAll']('groups',{index:2}).then(res=>{
  
        this.treesOptions = res.data;
        
        console.log(this.treesOptions,'所有二级')
      })
    },
    editHandle(){
      // if (this.arraysHaveCommonElements(this.editDataGroups, this.editDataGroupsold)) {
        
      // }else{
      //   const diff = this.compareArrays(this.editDataGroups, this.editDataGroupsold);
      //   let Added = diff.added
      //   let Removed = diff.removed
      //   Added.forEach(number => {
      //     alert(number,'Added')
      //     this.$labelApi['updateItem']('groups',number,{

      //     }).then(res=>{
      //      console.log(res,'gggg');
      //       // this.getList(this.searchInfo)
      //     }).catch(err=>{
      //       console.log(ree,'err');
      //     })

      //   });

      //   Removed.forEach(number => {

      //     alert(number,'Removed')

      //     this.$labelApi['findAll']('groups',number,{
      //     }).then(res=>{
      //     console.log(res,'gggg');
      //       // this.getList(this.searchInfo)
      //     }).catch(err=>{
      //       console.log(ree,'err');
      //     })
      //     return
      //     this.$labelApi['updateItem']('groups',number,{

      //     }).then(res=>{
      //     console.log(res,'gggg');
      //       // this.getList(this.searchInfo)
      //     }).catch(err=>{
      //       console.log(ree,'err');
      //     })
          
      //   });

      // }

      // console.log(this.editDataGroups,'editHandle');
      this.editData.groups = this.editDataGroups
      // return
      this.$labelApi['updateItem']('users',this.editData.id,this.editData).then(res=>{
          this.getList()
          this.$message({
            message: '编辑成功',
            type: 'success'
          });
        }).catch(err=>{
          this.getList()
          // console.log(err);
          // this.$message({
          //   message: '编辑失败',
          //   type: 'warning'
          // });
        })
        this.editDialog = false


        // this.$labelApi['addItem']('users',this.editData).then(res=>{
        // // this.getGroups()
        // this.getList()
        // this.$message({
        //     message: '编辑用户成功',
        //     type: 'success'
        //   });
        //   this.editDialog= false

        // })
    },
    addUserhandle(){
      this.addData
      this.$labelApi['addItem']('users',this.addData).then(res=>{
        this.getList()
        this.$message({
          message: '新增用户成功',
          type: 'success'
        });
        this.addDialog= false
      })
    },
    editUserhandle(){
       // alert('添加用户')
        this.$labelApi['addItem']('users',this.addData).then(res=>{
        // this.getGroups()
        this.getList()
        this.$message({
            message: '新增用户成功',
            type: 'success'
          });
          this.addDialog= false

      })
    },
    addUser(){
      this.addUserProps.dialogVisible = true

      // this.addDialog=true
      // this.addData={
      //   name:'',
      //   tenant:''
      // }
    },
    toggleSelection(rows) {
      console.log(rows);
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    formatter(thistime, fmt) {
      if (!thistime) return 'null'
      const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
      let $this = new Date(thistime)
      let o = {
        'M+': $this[`get${isUTC}Month`]() + 1,
        'd+': $this[`get${isUTC}Date`](),
        'h+': $this[`get${isUTC}Hours`](),
        'm+': $this[`get${isUTC}Minutes`](),
        's+': $this[`get${isUTC}Seconds`](),
        'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
        'S': $this[`get${isUTC}Milliseconds`]()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    getListInit(){
      this.params.limit = 10
      this.params.offset = 0
    },
    getList(){
      let params={
        'limit':this.params.limit,        
        'offset':this.params.offset,
        'filter[name][fuzzy-match]':this.params.name,
        'filter[tenant][fuzzy-match]':this.params.tenant,
        'filter[groups]':this.params.groups,
        'sort':'-created',
        'include':'groups'//附加组信息
      }
      this.$labelApi['findAll']('users',params)
      .then(res=>{
        let data =  JSON.parse(JSON.stringify(res))
        this.total = res.meta?.count||res.count
        this.tableData = data.data
        const resultObject = JSON.parse(JSON.stringify(res.included)).reduce((acc, current) => {
          acc[current.id] = current.name;
          return acc;
        }, {});
        this.groupsMap = resultObject
      }).catch(err=>{

      })
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      this.getList()
    },
    handleClick(){
      
    },
    byteToTB(e){
        let byte = e
        if(byte > 0){
            let kb = byte / 1024
            if(kb >= 1024){
                let mb = kb / 1024
                if(mb >= 1024){
                    let gb = mb / 1024
                    if(gb >= 1024){
                      let tb = gb / 1024
                      return tb.toFixed(1) + 'TB'
                    }else{
                      return gb = gb.toFixed(1)+'GB'
                    }
                }else{
                  return mb = mb.toFixed(1)+'MB'
                }
            }else{
              return kb = kb.toFixed(1)+'KB'
            }
        }else{
            return '0KB'
        }
    },
    handleCommand(command, row) {
      if (command === 'changePwd') {
        //修改密码
        this.changePasswordProps.row = row
        this.changePasswordProps.dialogVisible = true
      } else if(command == 'edit'){
        this.editDataGroups = []
        this.editDataGroups = []
        this.editDataGroupsUserId = ''
        // edit
        this.editDialog = true
        this.editData = row
        this.editDataGroupsold = [...JSON.parse(JSON.stringify(row.relationships.groups?.data?row.relationships.groups?.data:[])).map(item => item.id)]
        this.editDataGroups = [...JSON.parse(JSON.stringify(row.relationships.groups?.data?row.relationships.groups?.data:[])).map(item => item.id)]
        this.editDataGroupsUserId = row.id
      }else if(command == 'del'){
        this.$confirm('此操作将会永久删除用户信息，是否删除？')
        .then(_ => {
          deleteUser(row.userid).then(res=>{
            label_tasks_user_remove(row)
            .then(res=>{
              this.getList()
              this.$message({
                message: '删除用户成功',
                type: 'success'
              });
            }).catch(err=>{
              this.$message({
                message: '删除用户失败',
                type: 'warning'
              });
            })
          })
        })
        .catch(_ => {});
      }
    },
  },
}
</script>

<style lang="scss">
.script_table{
  height: 100%;
  padding-top: 15px;
  position: relative;
  .el-dialog__body{
    .el-button--primary{
      color:#FF7900;
      border-color: #FF7900;
      background: #ffffff;
    }
    .el-button--primary:hover{
      background-color: rgba($color: #FF7900, $alpha: .1);
    }
  }
  
  .el-dialog__title{
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    color: #313235;
  }
  .el-form-item__label{
    color: #8D91A5;
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
  }
  .dialog-footer{
    .el-button--primary{
      background-color:#FF7900;
      border-color: #FF7900;
    }
  }
  .el-dialog{
    border-radius: 12px;
  }
  .addUser{
    position: absolute;
    top:-45px;
    right: 10px;
  }
  .el-table__header-wrapper{
    display: none;
  }
  .paging{
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 20px;
  }
  .cell{
    // width: 240px;
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    /* or 157% */

    /* 01 Netural/N700 */

    color: #2D2F39;


    /* Inside auto layout */

    flex: none;
    order: 0;
    flex-grow: 0;
  }
}
</style>