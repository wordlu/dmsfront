<template>
  <div id="addProject">
    <el-dialog
      :title="addProjectProps.type == 'edit'?'编辑项目':'新建项目'"
      :visible.sync="addProjectProps.dialogVisible"
      width="850px"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" size="mini" clearable ref="ruleForm" label-width="120px" class="demo-ruleForm">
          <el-row>
            <el-col :span="8">
              <el-form-item label="项目名称" prop="name">
                <el-input v-model="ruleForm.name"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目缩写" prop="shortname">
                <el-input v-model="ruleForm.shortname" :disabled="addProjectProps.type == 'edit'"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目编号" prop="projectnumber">
                <el-input v-model="ruleForm.projectnumber"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <!-- todo -->
            <el-col :span="8">
              <el-form-item label="项目归属部门" prop="source">
                <el-select v-model="ruleForm.source" placeholder="请选择项目归属部门">
                  <el-option v-for="(item,index) in sources" :key="index" :label="item" :value="item"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="人员所属部门" prop="department">
                <el-select v-model="ruleForm.department" placeholder="请选择部门" @change="setdepartments">
                  <el-option v-for="(item,index) in departments" :key="index" :label="item" :value="item"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目经理" prop="manager">
                <el-select v-model="ruleForm.manager" filterable placeholder="请选择项目经理">
                  <!-- .filter((item) => item.account) -->
                  <el-option v-for="(item,index) in managers" :key="index.account" :label="item.name" :value="item.account"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="8">
              <el-form-item label="项目类型" prop="projecttype">
                <el-select v-model="ruleForm.projecttype" placeholder="请选择项目类型">
                  <el-option v-for="(item,index) in projecttypes" :key="index" :label="item" :value="item"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="8">
              <el-form-item label="项目状态" prop="status">
                <el-select v-model="ruleForm.status" placeholder="请选择项目状态">
                  <el-option v-for="(item,index) in status" :key="index" :label="item" :value="item"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="公司是否已立项" prop="approve">
                <el-select v-model="ruleForm.approve" placeholder="请选择项目状态">
                  <el-option v-for="(item,index) in approves" :label="item.label" :value="item.value" :key="index"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
            </el-col>
          </el-row>

          <el-form-item label="起止日期" prop="dates">
            <el-date-picker
              v-model="ruleForm.dates"
              type="daterange"
              align="center"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              clearable
              :picker-options="pickerOptions"
              @input="$forceUpdate()">
              >
            </el-date-picker>
          </el-form-item>

          <el-row>
            <el-col :span="12">
              <el-form-item label="实际开始日期" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actualstartdate"
              align="right"
              type="date"
              placeholder="选择日期"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>
            </el-col>
            <el-col :span="12">

          <el-form-item label="实际结束时间" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actualenddate"
              align="right"
              type="date"
              placeholder="选择日期"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>
            </el-col>

          </el-row>

          <el-form-item label="项目实施等级" prop="projectlevel">
            <el-select v-model="ruleForm.projectlevel" placeholder="请选择项目实施等级">
              <el-option label="标准" value="标准"></el-option>
              <el-option label="简化" value="简化"></el-option>
              <el-option label="极简" value="极简"></el-option>
              <el-option label="敏捷" value="敏捷"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="工时类型(一类)" prop="worktype">
            <el-select v-model="ruleForm.worktype" placeholder="请选择工时类型（一类）">
              <el-option label="立项项目" value="立项项目"></el-option>
              <el-option label="部门售前项目" value="部门售前项目"></el-option>
              <el-option label="部门管理" value="部门管理"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="进展描述" prop="remark">
            <el-input type="textarea" v-model="ruleForm.remark"></el-input>
          </el-form-item>
          <el-form-item style="text-align: right;">
            <!-- <el-select v-model="checkedUsers" placeholder="请选择参与人员" multiple filterable  @change="userChange">
              <el-option v-for="(item,index) in userList" :key="index" :label="item.account" :value="item.id"></el-option>
            </el-select>
            <el-button type="primary" @click="editUser()">配置借调人员时间</el-button> -->
            <el-button v-if="addProjectProps.type == 'add'" type="primary" @click="submitForm('ruleForm')" class="addppp">新增</el-button>
            <!-- <el-button v-if="addProjectProps.type == 'add'" @click="resetForm('ruleForm')">重置</el-button> -->
            <el-button v-if="addProjectProps.type == 'edit'" size="mini" clearable type="primary" @click="submitForm('ruleForm')">确定修改</el-button>
            <!-- <el-button type="danger" size="mini" clearable @click="addProjectProps.dialogVisible = false" plain>取 消</el-button> -->
          </el-form-item>
        </el-form>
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
                                        clearable
                                     >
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
                                        :clearable="true"
                                     >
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
                                        clearable
                                     >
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

// todo
import { getProject_new ,addProject_new,addProject_new2,func_bu_dep_manager } from '@/api/dailyReport'
export default {
  props:{
    addProjectProps:{
      type:Object
    }
  },
  data() {
    return {
      projectId:'',
      get_bu_dep_managerData:[],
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
        worktype: '',
        remark:null,
        actualstartdate:null,
        actualenddate:null,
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
          { required: true, message: '请选择项目归属部门', trigger: 'change' }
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
        dates: [
          { required: true, message: '起止日期必填', trigger: 'change' }
        ],
        remark: [
          { required: true, message: '进展描述必填', trigger: 'change' }
        ],
        worktype: [
          { required: true, message: '进展描述必填', trigger: 'change' }
        ],
      },
      sources:[
        // '研发中心','新业务部','数据业务部'
      ],
      departments:[],
      projecttypes:[
        'SA-客户交付项目','RD-研发项目','MA-售前支持项目','MNG-内部管理项目', 'GA管理服务'
      ],
      status:[
        '售前',
        '实施',
        '暂停',
        '定点失败',
        '结项',
        '中止'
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
  watch: {
    // 监视 message 数据的变化
        // 监听 ruleForm.source 的变化
    'ruleForm.source': function(newValue, oldValue) {
      console.log('ruleForm.source 变化了，新值为:', newValue, '旧值为:', oldValue);
      return
      if (!newValue) {
        return
      }else{
        // 已经改变
        if(!oldValue){
          // 首次 或者插入

        }else{
          this.ruleForm.department = '';
          this.ruleForm.manager = ''
        }
      }
      if (this.ruleForm.department) {
        // this.ruleForm.department = ''
      }
      let departments = this.get_bu_dep_managerData.filter(item => item.bu_name === newValue);

      this.departments = departments[0].departments.map(item => item.children_department_name).filter(it => it !== "车端智能感知解决方案" && it !== "企划部门")

      // let departments2 = departments.departments.map(item => item.children_department_name)

      // this.departments = departments.departments.map(item => item.children_department_name);
      console.log(departments[0].departments.map(item => item.children_department_name),'表');
      // 在这里执行你想要的操作
    },
    'ruleForm.department': function(newValue, oldValue) {
      console.log('ruleForm.department 变化了，新值为:', newValue, '旧值为:', oldValue);
      if (!newValue) {

        return
      }else{

      }
      setTimeout(() => {
             // let departments = this.get_bu_dep_managerData.filter(item => item.bu_name === this.ruleForm.source);
            let mergedArray = [].concat(...this.get_bu_dep_managerData.filter(obj => obj.departments).map(obj => obj.departments));

            let manList = mergedArray.filter(obj => obj.children_department_name === newValue);

            // let manList = mergedArray.filter(item => item.children_department_name === newValue)
            this.managers = manList[0].manager
            console.log(manList,'部门变化');
            // 在这里执行你想要的操作
            if (this.ruleForm.manager&&oldValue) {
              this.ruleForm.manager = ''
            }
      }, 300)

    },
    'ruleForm.manager': function(newValue, oldValue) {
      console.log('ruleForm.source 变化了，新值为:', newValue, '旧值为:', oldValue);
      if (!oldValue) {
          setTimeout(() => {
              // let departments = this.get_bu_dep_managerData.filter(item => item.bu_name === this.ruleForm.source);
              let mergedArray = [].concat(...this.get_bu_dep_managerData.filter(obj => obj.departments).map(obj => obj.departments));

              let manList = mergedArray.filter(obj => obj.children_department_name === newValue);

              // let manList = mergedArray.filter(item => item.children_department_name === newValue)
              this.managers = manList[0].manager
              console.log(manList,'首次加载部门变化');
        }, 300)
      }
      // 在这里执行你想要的操作

    }
  },
  created(){


    // 项目来源、项目经理、所属部门应联动
    this.get_bu_dep_manager()
    this.editProject()
    // for(let key in this.func_reviewers_info.departments){
    //   if(key !== '售前部门'){
    //     this.departments.push(key)
    //   }
    // }

    // this.getManager()

    this.getUserList()//获取用户列表




  },
  mounted(){




      // 获取当前项目借调人员
      getProject_new({
      'project':this.projectId
    }).then(res=>{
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
  methods: {
    editProject(){
      if(this.addProjectProps.type == 'edit'){
        let row = JSON.parse(JSON.stringify(this.addProjectProps.row))
        this.projectId = row.id
        console.log(row,'rrr');
        this.ruleForm.shortname = row.shortname;
        this.ruleForm.projectnumber = row.projectnumber;
        this.ruleForm.name = row.name
        this.ruleForm.startdate = row.startdate
        this.ruleForm.enddate = row.enddate
        this.ruleForm.source = row.source
        this.ruleForm.department = row.department
        this.setdepartments(this.ruleForm.department)

        this.ruleForm.projecttype = row.projecttype
        this.ruleForm.manager = row.manager
        this.ruleForm.status = row.status
        this.ruleForm.level = 1
        this.ruleForm.approve = row.approve
        this.ruleForm.remark = row.remark
        this.ruleForm.worktype = row.worktype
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
    },
    get_bu_dep_manager(){
      func_bu_dep_manager().then((res)=>{

        let originalArray = res.data
        this.sources = originalArray.map(item => item.bu_name);

        this.get_bu_dep_managerData = res.data
        console.log(this.get_bu_dep_managerData,'func_bu_dep_manager11');




        let mergedArray = [].concat(...originalArray.filter(obj => obj.departments).map(obj => obj.departments));

        this.departments = mergedArray.map(item => item.children_department_name)



      })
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
    // getManager(){
    //   this.$api['findAll']('users',{
    //     role:'项目经理'
    //   }).then(res=>{
    //     this.managers = res.data
    //   })
    // },
    handleClose(done) {
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     this.addProjectProps.dialogVisible = false;
      //   })
      //   .catch(_ => {});
      this.addProjectProps.dialogVisible = false;
    },
    handleClose2(done) {
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     this.editUserProps.dialogVisible = false;
      //   })
      //   .catch(_ => {});
      this.editUserProps.dialogVisible = false;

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
            worktype: this.ruleForm.worktype,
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

          if(this.addProjectProps.type == 'add'){
            // console.log(this.ruleForm, 'ruleForm')
            if (this.users.length>=1) {
              // 新版提交
              addProject_new({
                project:options,
                users:this.users
              })
              .then(res=>{
                this.addProjectProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目创建成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })

            }else{
              // addProject_new2

              // 老版本新建提交
              // this.$api['addItem']('projects',options)
              // 天阳版本新建项目
              addProject_new2({
                data:{
                  'type':"projects",
                  attributes:options,
                }
              })
              .then(res=>{
                this.addProjectProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目创建成功`,
                  type: 'success'
                });
                this.$emit('reList')
              }).catch(err=>{
                this.$message({
                  message:err.detail=="Duplicate key."?'项目缩写重复':err.detail,
                  type: 'error'
                });
                console.log(err,'项目创建shibai');
                // this.addProjectProps.dialogVisible = false;


              })
            }

          }else if(this.addProjectProps.type == 'edit'){
            //
            if (this.users.length>=1||this.personNum>=1) {
              // 新版编辑
              addProject_new({
                project_id:this.addProjectProps.row.id,
                project:options,
                users:this.users
              })
              .then(res=>{
                this.addProjectProps.dialogVisible = false;
                this.$message({
                  message: `${ options.name } 项目编辑成功`,
                  type: 'success'
                });
                this.$emit('reList')
              })

            }else{
              // 老版本项目编辑
              // this.$api['updateItem']('projects',this.addProjectProps.row.id,options)
              // 天阳版本编辑项目
              addProject_new2({
                data:{
                  'type':"projects",
                  attributes:options,
                  "id": this.addProjectProps.row.id
                }
              })
              .then(res=>{
                this.addProjectProps.dialogVisible = false;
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
<style scoped>
</style>

<style>

#addProject .el-form-item__label {
  color:rgba(141, 145, 165, 1) !important; /* 修改为你想要的颜色 */
}


#peopleEditP input.el-input__inner {
    width: 135px !important;
}
</style>
