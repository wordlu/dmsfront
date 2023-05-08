<template>
  <div id="user">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>用户列表</span> -->
        <span>{{$t('home.userList')}}</span>
        <!-- <span style="padding-left:20px">{{$t('home.userList')}}</span> -->

        <!-- 公司名：
        姓名:
        搜索
        <el-button size="mini" @click="" type="primary">搜素</el-button> -->
      </div>

      <div>
        <div style="padding:10px">
          <el-button size="mini" type="danger" @click="deleteUsers">
          <!-- 删除 -->
          {{$t('delete')}}
          </el-button>
          <el-button size="mini" @click="updateUserinfoFunction" type="primary"> {{$t('edit')}}</el-button>
          <el-button size="mini" @click="addnewUserFunction" type="success"> {{$t('add')}}</el-button>
        </div>
        <!--  :height="tableHeight" -->
        <el-table
          :data="tableData"

          border
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          @selection-change="handleSelectionChange"
          style="width: 100%;padding-bottom:10px">
          <el-table-column
          fixed="left"
            type="selection"
            width="55">
          </el-table-column>
          <!-- 公司 -->
          <el-table-column
            :label="'公司'"
            width="150">
            <template slot-scope="scope">
              <!-- {{scope.row.name	}} -->
              <!-- <el-link @click="openroleInfo(scope.row.id)" type="primary">{{ scope.row.name }}</el-link> -->
            </template>
          </el-table-column>
          <!-- 姓名 -->
          <el-table-column
            :label="$t('name')"
            width="150">
            <template slot-scope="scope">
              {{scope.row.name	}}
              <!-- <el-link @click="openroleInfo(scope.row.id)" type="primary">{{ scope.row.name }}</el-link> -->
            </template>
          </el-table-column>
          <!-- 部门 -->
          <el-table-column
          :label="$t('department')"
            width="140">
            <template slot-scope="scope">
              {{scope.row.department	}}
              <!-- <el-link @click="openroleInfo(scope.row.id)" type="primary">{{ scope.row.name }}</el-link> -->
            </template>
          </el-table-column>
          <!-- 登录ID -->
          <el-table-column
          :label="$t('LoginID')"
            width="110">
            <template slot-scope="scope">
              {{scope.row.account	}}
              <!-- <el-link @click="openroleInfo(scope.row.id)" type="primary">{{ scope.row.name }}</el-link> -->
            </template>
          </el-table-column>
          <!-- 邮箱 -->
          <el-table-column
          :label="$t('email')"
            width="200">
            <template slot-scope="scope">
              {{scope.row.email	}}
              <!-- <el-link @click="openroleInfo(scope.row.id)" type="primary">{{ scope.row.name }}</el-link> -->
            </template>
          </el-table-column>
          <!-- 电话 -->
          <el-table-column
          :label="$t('phone')"
            width="140">
            <template slot-scope="scope">
              {{scope.row.phone	}}
              <!-- <el-link @click="openroleInfo(scope.row.id)" type="primary">{{ scope.row.name }}</el-link> -->
            </template>
          </el-table-column>
          <!-- 创建时间 -->
          <el-table-column
          :label="$t('createTime')"
            width="140">
            <template slot-scope="scope">
              {{ formatter(scope.row.create_time,"yyyy-MM-dd hh:mm:ss") }}
            </template>
          </el-table-column>
          <!-- 注销日期 -->
          <el-table-column
          :label="$t('cancellationDate')"
            width="140">
            <template slot-scope="scope">
              {{ scope.row.expire_time !=='' ?formatter(scope.row.expire_time,"yyyy-MM-dd hh:mm:ss"):'' }}
            </template>
          </el-table-column>
          <el-table-column
          :label="$t('operation')"
            fixed="right"
            >
            <template slot-scope="scope">
              <el-button type="text" @click="updatePasswordFunction(scope.row)">
                <!-- 修改密码 -->
                {{$t('ChangeThePassword')}}
              </el-button>
            </template>
          </el-table-column>
        </el-table>

        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[100]"
          :page-size="formInline.limit"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>

    <addNewUser :addNewUserProps="addNewUserProps" @updateNewList="updateNewList" v-if="addNewUserProps.dialogVisible"/>
    <updatePassword :updatePasswordProps="updatePasswordProps" v-if="updatePasswordProps.dialogVisible"/>
    <updateUserInfo :updateUserInfoProps="updateUserInfoProps" @updateNewList="updateNewList" v-if="updateUserInfoProps.dialogVisible" />
  </div>
</template>

<script>
import { getusers , deleteUsers } from '@/api/user'
import addNewUser from './addNewUser.vue'
import updatePassword from './updatePassword.vue'
import updateUserInfo from './updateUserInfo.vue'
export default {
  components:{
    addNewUser , updatePassword , updateUserInfo
  },
  data(){
    return{
      tableData: [],
      tableHeight:44.1 * 16,
      currentPage:1,
      formInline:{
        limit: 100,
        offset: 0,
        sort:'id-'
      },
      total:0,
      multipleSelection: [],
      addNewUserProps:{
        dialogVisible:false
      },
      updateUserInfoProps:{
        dialogVisible:false
      },
      updatePasswordProps:{
        dialogVisible:false,
        row:null
      }
    }
  },
  created(){
    this.getusersList()
  },
  methods:{
    getusersList(){
      getusers(this.formInline).then(res=>{
        console.log(res)
        this.tableData = res.data
        this.total = res.total
      }).catch(err=>{
        console.log(err)
      })
    },
    updateUserinfoFunction(){
      if(this.multipleSelection.length > 1){
        this.$message({
          message: '仅支持编辑单个用户',
          type: 'warning'
        });
      }else if(this.multipleSelection.length == 0){
        this.$message({
          message: '您未选择需要编辑的用户',
          type: 'warning'
        });
      }else{
        this.updateUserInfoProps.row = this.multipleSelection[0]
        this.updateUserInfoProps.dialogVisible = true
      }

    },
    deleteUsers(){
      if(this.multipleSelection.length > 0){
        this.$confirm('此操作会永久删除用户信息，请检查后点击确定?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.multipleSelection.forEach((item,index) => {
            deleteUsers(item.id).then(res=>{
              //获取列表 正常状态
              this.getusersList()

            }).catch(err=>{
               //获取列表 异常状态
              this.getusersList()
            })

          });
          this.$message({
            type: 'success',
            message: '删除成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });
        });
      }else{
        this.$message({
          message: '未选择需要删除的用户',
          type: 'warning'
        })
      }


    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.tableHeight = 45 * (val+1)
      this.getusersList()
    },
    handleCurrentChange(val) {
      this.formInline.offset = (val - 1) * this.formInline.limit
      this.getusersList()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours(),
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    addnewUserFunction(){
      this.addNewUserProps.dialogVisible = true
    },
    updateNewList(bool){
      if(bool){
        this.getusersList()
      }
    },
    updatePasswordFunction(row){
      this.updatePasswordProps.row=row
      this.updatePasswordProps.dialogVisible=true
    }
  }
}
</script>

<style lang="scss">
#user{
  width: 100%;
  max-height: calc(100vh - 84px);
  overflow: auto;
  padding: 10px;
}
</style>
