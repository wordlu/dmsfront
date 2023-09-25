<template>
  <div id="addProject" style="height: 100%;">
    <el-dialog
      title="编辑人员"
      :visible.sync="editPersonProps.dialogVisible"
      width="900px"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
        <span style="height: 100%;">
          <el-table
          max-height="600px"
          :data="tableData"
          border
          style="width: 100%">
          <el-table-column
            fixed
            label="名称"
            >
            <template slot-scope="scope">
              {{ scope.row.attributes.account}}

            </template>

          </el-table-column>
          <el-table-column

            label="部门"
            >
            <template slot-scope="scope">
              {{ scope.row.attributes.userdepartment}}
            </template>
          </el-table-column>
          <el-table-column
            prop="role"
            label="状态"
            >
            <template slot-scope="scope">
              {{ scope.row.attributes.action}}
            </template>
          </el-table-column>
          <el-table-column
            fixed="right"
            label="操作"
            width="180">
            <template slot-scope="scope">
              <!-- <el-button type="text" size="small" @click="editPersonne(scope.row)">编辑</el-button> -->
              <el-link style="margin-left: 10px;" type="danger" size="small" @click="deletePersonne(scope.row)">删除</el-link>
            </template>
          </el-table-column>
          </el-table>
        </span>
        <span slot="footer" class="dialog-footer">
          <el-button size="mini"
                                          clearable @click="editPersonProps.dialogVisible = false">取 消</el-button>
          <el-button size="mini"
                                          clearable type="primary" @click="editPersonProps.dialogVisible = false">确 定</el-button>
        </span>
    </el-dialog>
    <!-- 配置人员 -->

    <!-- 配置项目时间 -->
    <el-dialog
      :title="'配置项目人员'"
      :visible.sync="editUserProps.dialogVisible"
      width="950px"
      top="50px"
      v-dialogDrag
      :before-close="handleClose2">
      <span id="peopleEditP">
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleFormUser" label-width="80px" class="demo-ruleForm">
                  <!-- 导入显示列表 -->
                  <div class="table_list">
                    <el-table :data="users" stripe width="100%">
                        <el-table-column   prop="user" label="人员">
                          <template #default="scope">
                                <span>
                                  <el-select v-model="scope.row.user" placeholder="请选择" disabled  size="mini">
                                    <el-option v-for="(item,index) in userList" :key="index" :label="item.account" :value="item.id"></el-option>
                                  </el-select>
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column    label="计划加入时间">
                            <template #default="scope">
                                <span>
                                    <el-date-picker
                                        v-model="scope.row.planjoindate"
                                        type="date"
                                        value-format="yyyy-MM-dd"
                                        placeholder="计划加入时间"

                                        size="mini"
                                        clearable
                                    >
                                  </el-date-picker>
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column    label="计划撤离时间">
                            <template #default="scope">
                                <span>
                                    <el-date-picker
                                        v-model="scope.row.planleavedate"
                                        type="date"
                                        value-format="yyyy-MM-dd"
                                        placeholder="计划撤离时间"

                                        size="mini"
                                        clearable>
                                  </el-date-picker>
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column    label="实际加入时间">
                            <template #default="scope">
                                <span>
                                    <el-date-picker
                                        v-model="scope.row.realjoindate"
                                        type="date"
                                        value-format="yyyy-MM-dd"
                                        placeholder="实际加入时间"

                                        size="mini"
                                        :clearable="true">
                                  </el-date-picker>
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column    label="实际撤离时间">
                            <template #default="scope">
                                <span>
                                    <el-date-picker
                                        v-model="scope.row.realleavedate"
                                        type="date"
                                        value-format="yyyy-MM-dd"
                                        placeholder="实际撤离时间"

                                        size="mini"
                                        clearable>
                                  </el-date-picker>
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column    label="备注">
                            <template #default="scope">
                                <span>
                                  <el-input v-model="scope.row.notes" placeholder="请输入内容" size="mini"
                                        clearable></el-input>
                                </span>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

          <!--  -->

        </el-form>
      </span>

      <span slot="footer" class="dialog-footer">
            <el-button size="mini"
                                        clearable type="primary" @click="editUserProps.dialogVisible = false">确 定</el-button>
          </span>
    </el-dialog>
    <!--  -->
  </div>
</template>

<script>

import { getProject_new ,addProject_new } from '@/api/dailyReport'
export default {
  props:{
    editPersonProps:{
      type:Object
    }
  },
  data() {
    return {
      tableData:'',
      personNum:'',//编辑项目
      users:[],//编辑项目用户情况
      checkedUsers:[],//选中用户列表
      userList:[],//用户列表
      editUserProps:{
        dialogVisible:false,
        type:'edit'
      },
      openEditUserProps:{
        dialogVisible:false,
        // type:'edit'
      },
      ruleForm: {
        shortname:null, // 缩写
        projectnumber: null, // 项目编号
        name: null, // 项目名称
        startdate: null, // 开始时间
        enddate: null, // 结束时间
        source: null, // 项目来源(业务部、研发内部)
        department: null, // 部门
        departmentid: null, // 部门
        projecttype: null, // 项目类型(交付项目、自研项目、售前项目、内部管理项目)
        manager: null, // 项目经理
        status: null, // 项目状态(进行中、暂停、已关闭）
        dates:[],
        actuaDates:[],
        level:1,
        approve:false,
        projectlevel:'',
        remark:null
      },
      rules: {
        name: [
          { required: true, message: '请输入项目名称', trigger: 'blur' },
        ],
        shortname: [
          { required: true, message: '请输入项目缩写', trigger: 'blur' },
        ],
        projectnumber: [
          { required: true, message: '请输入项目编号', trigger: 'blur' },
        ],
        source: [
          { required: true, message: '请选择项目来源', trigger: 'change' }
        ],
        department: [
          { required: true, message: '请选择部门', trigger: 'change' }
        ],
        projecttype: [
          { required: true, message: '请选择项目类型', trigger: 'change' }
        ],
        manager: [
          { required: true, message: '请选择项目经理', trigger: 'change' }
        ],
        status: [
          { required: true, message: '请选择项目状态', trigger: 'change' }
        ],
        // dates: [
        //   { type: 'date', required: true, message: '请选择日期', trigger: 'change' }
        // ]
      },
      sources:[
        '研发中心','新业务部','数据业务部'
      ],
      departments:[],
      projecttypes:[
        'SA-客户交付项目','RD-研发项目','MA-售前支持项目','MNG-内部管理项目'
      ],
      status:[
        '进行中',
        '暂停',
        '已关闭',
        '延期'
      ],
      approves:[
        {
          value:false,
          label:'否'
        },{
          value:true,
          label:'是'
        }
      ],
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      managers:[]
    };
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){

    let projectId =  ''
    if(this.editPersonProps.type == 'edit'){
      let row = JSON.parse(JSON.stringify(this.editPersonProps.row))
      projectId = row.id
      console.log(row,'rrr');
      this.ruleForm.shortname = row.shortname;
      this.ruleForm.projectnumber = row.projectnumber;
      this.ruleForm.name = row.name
      this.ruleForm.startdate = row.startdate
      this.ruleForm.enddate = row.enddate
      this.ruleForm.source = row.source
      this.ruleForm.department = row.department
      this.ruleForm.projecttype = row.projecttype
      this.ruleForm.manager = row.manager
      this.ruleForm.status = row.status
      this.ruleForm.level = 1
      this.ruleForm.approve = row.approve
      this.ruleForm.remark = row.remark
      this.ruleForm.departmentid = row.relationships.departmentid.data.id
      if (row.actualstartdate) {
        this.ruleForm.actualstartdate = row.actualstartdate
      }
      if (row.actualenddate) {
        this.ruleForm.actualenddate = row.actualenddate
      }

      if (row.projectlevel) {
        this.ruleForm.projectlevel = row.projectlevel
      }




      if(row.startdate){
        this.ruleForm.dates = [row.startdate,row.enddate]
      }

      // if(row.actualstartdate){
      //   this.ruleForm.actualstartdate = [row.actualstartdate,row.actualenddate]
      // }else{
      //   this.ruleForm.actuaDates = []
      // }
    }
    for(let key in this.func_reviewers_info.departments){
      if(key !== '售前部门'){
        this.departments.push(key)
      }
    }

    this.getManager()

    this.getUserList()//获取用户列表

    this.getProject_person()

  },
  methods: {
    getProject_person(){
      // 获取当前项目借调人员
      getProject_new({
        'project':projectId
      }).then(res=>{
        this.tableData = res.data //列表
        // this.users = res.data
        console.log(res,'获取当前项目借调人员');
        this.personNum = res.data.length


        this.checkedUsers = res.data.map(item => {

          return item.attributes.user
        });
        console.log(this.checkedUsers,'this.checkedUsers');

        this.users = res.data.map(item => {

          return {'user':item.attributes.user,
              "notes":item.attributes.notes,
              "planjoindate": item.attributes.planjoindate,
              "planleavedate": item.attributes.planleavedate,
              "realjoindate": item.attributes.realjoindate,
              "realleavedate": item.attributes.realleavedate,
          }; // 如果没有找到匹配的id，保持不变

        });
        console.log(this.users,'this.users');


      })
    },
    deletePersonne(row){
      let usrId = row.attributes.user

      MessageBox.confirm(+'确定要删除'+row.attributes.account+'吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(() => {
        // 用户点击了确定按钮，执行删除操作
        // this.deleteItem(); // 调用删除操作的方法
        this.tableData = this.tableData.filter(item => item.attributes.user !== usrId);
        this.checkedUsers = this.checkedUsers.filter(item => item !== usrId);
        this.userChange(this.checkedUsers)

        // 更新
        // 新版编辑
        addProject_new({
                project_id:this.editPersonProps.row.id,
                // project:options,
                users:this.users
              })
              .then(res=>{
                this.editPersonProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 人员编辑成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })


      })
      .catch(() => {
        // 用户点击了取消按钮，不执行任何操作
      });




    },
    openEditUser(){
      this.openEditUserProps.dialogVisible = true
    },
    userChange(list){
      console.log(list);
      const updatedArrayTwo = [...this.users];

    // 遍历新的数组一
    this.users=list.map(user => {
    // 检查是否在复制的数组二中已存在
      const existingIndex = updatedArrayTwo.findIndex(obj => obj.user === user);
      console.log(existingIndex,'nnn');

    // 如果不存在，添加一个新的对象到复制的数组二中
      if (existingIndex === -1) {

        return {
          user: user,
        }

      }else{
        return updatedArrayTwo[existingIndex]
      }
    });


      // this.users = list.map(userid => {

      //   return {'user':userid,
      //       // "notes": "tnotes",
      //       // "planjoindate": "2023-09-19",
      //       // "planleavedate": "2023-09-23",
      //       // "realjoindate": "2023-09-19",
      //       // "realleavedate": "2023-09-23"
      //  }; // 如果没有找到匹配的id，保持不变
      // });
      console.log(this.users);
    },
    getUserList(){
      this.$api['findAll']('users',{sort:'-created',}).then(res=>{
        this.userList = res.data;
        // this.total = res.count;
      })
    },
    editUser(){
      this.editUserProps.dialogVisible = true
    },
    // 设置部门id
    setdepartments(department){
      if (!department) {
        this.ruleForm.departmentid = ''
      }else{
        for(let key in this.func_reviewers_info.departments){
          if (department == key) {
            this.ruleForm.departmentid = this.func_reviewers_info.departments[key].id
            return this.ruleForm.departmentid
            console.log(this.func_reviewers_info.departments[key],'this.func_reviewers_info.departments[key]');
          }
        }
      }

    },
    getManager(){
      this.$api['findAll']('users',{
        role:'项目经理'
      }).then(res=>{
        this.managers = res.data
      })
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          this.editPersonProps.dialogVisible = false;
        })
        .catch(_ => {});
    },
    handleClose2(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          this.editUserProps.dialogVisible = false;
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let options = {
            shortname: this.ruleForm.shortname,
            projectnumber: this.ruleForm.projectnumber,
            name: this.ruleForm.name,
            startdate: this.ruleForm.dates[0],
            enddate: this.ruleForm.dates[1],
            source: this.ruleForm.source,
            department: this.ruleForm.department,
            projecttype: this.ruleForm.projecttype,
            manager: this.ruleForm.manager,
            status: this.ruleForm.status,
            level:1,
            approve:this.ruleForm.approve,
            projectlevel:this.ruleForm.projectlevel,
            remark:this.ruleForm.remark,
            actualstartdate:this.ruleForm.actualstartdate,
            actualenddate:this.ruleForm.actualenddate,
            departmentid:this.ruleForm.departmentid||this.setdepartments(this.ruleForm.department)
          }

          // if(this.ruleForm.actuaDates && this.ruleForm.actuaDates.length > 0){
          //   options.actualstartdate = this.ruleForm.actuaDates[0]
          //   options.actualenddate = this.ruleForm.actuaDates[1]
          // }else{
          //   options.actualstartdate = null
          //   options.actualenddate = null
          // }

          if(this.editPersonProps.type == 'add'){
            // console.log(this.ruleForm, 'ruleForm')
            if (this.users.length>=1) {
              // 新版提交
              addProject_new({
                project:options,
                users:this.users
              })
              .then(res=>{
                this.editPersonProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目创建成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })

            }else{
              // 老版本提交
              this.$api['addItem']('projects',options).then(res=>{
                this.editPersonProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目创建成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })
            }

          }else if(this.editPersonProps.type == 'edit'){
            //
            if (this.users.length>=1||this.personNum>=1) {
              // 新版编辑
              addProject_new({
                project_id:this.editPersonProps.row.id,
                project:options,
                users:this.users
              })
              .then(res=>{
                this.editPersonProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目编辑成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })

            }else{
              // 老版本编辑
              this.$api['updateItem']('projects',this.editPersonProps.row.id,options).then(res=>{
                this.editPersonProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目修改成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })
              //
            }
            //


          }
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    // 提交user
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style>
#peopleEditP input.el-input__inner {
    width: 135px !important;
}
</style>
