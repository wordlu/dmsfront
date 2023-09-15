<template>
  <div id="addProject">
    <el-dialog
      :title="addProjectProps.type == 'edit'?'编辑项目':'新建项目'"
      :visible.sync="addProjectProps.dialogVisible"
      width="650px"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="项目名称" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item label="项目缩写" prop="shortname">
            <el-input v-model="ruleForm.shortname"></el-input>
          </el-form-item>
          <el-form-item label="项目编号" prop="projectnumber">
            <el-input v-model="ruleForm.projectnumber"></el-input>
          </el-form-item>
          <el-form-item label="项目来源" prop="source">
            <el-select v-model="ruleForm.source" placeholder="请选择项目来源">
              <el-option v-for="(item,index) in sources" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所属部门" prop="department">
            <el-select v-model="ruleForm.department" placeholder="请选择部门" @change="setdepartments">
              <el-option v-for="(item,index) in departments" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="项目经理" prop="manager">
            <el-select v-model="ruleForm.manager" placeholder="请选择项目经理">
              <el-option v-for="(item,index) in managers" :key="index" :label="item.account" :value="item.account"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="项目类型" prop="projecttype">
            <el-select v-model="ruleForm.projecttype" placeholder="请选择项目类型">
              <el-option v-for="(item,index) in projecttypes" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="项目状态" prop="status">
            <el-select v-model="ruleForm.status" placeholder="请选择项目状态">
              <el-option v-for="(item,index) in status" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="公司是否已立项" prop="approve">
            <el-select v-model="ruleForm.approve" placeholder="请选择项目状态">
              <el-option v-for="(item,index) in approves" :label="item.label" :value="item.value" :key="index"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="起止日期" prop="dates" required>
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
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>

          <el-form-item label="实际开始日期" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actualstartdate"
              align="right"
              type="date"
              placeholder="选择日期"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>

          <el-form-item label="实际结束时间" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actualenddate"
              align="right"
              type="date"
              placeholder="选择日期"
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item>

          <!-- <el-form-item label="实际起止日期" prop="actuaDates">
            <el-date-picker
              v-model="ruleForm.actuaDates"
              type="daterange"
              align="center"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="yyyy-MM-dd"
              clearable
              :picker-options="pickerOptions">
            </el-date-picker>
          </el-form-item> -->
          <el-form-item label="项目实施等级" prop="projectlevel">
            <el-select v-model="ruleForm.projectlevel" placeholder="请选择项目实施等级">
              <el-option label="标准" value="标准"></el-option>
              <el-option label="简化" value="简化"></el-option>
              <el-option label="极简" value="极简"></el-option>
              <el-option label="敏捷" value="敏捷"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input type="textarea" v-model="ruleForm.remark"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button v-if="addProjectProps.type == 'add'" type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
            <el-button v-if="addProjectProps.type == 'add'" @click="resetForm('ruleForm')">重置</el-button>
            <el-button v-if="addProjectProps.type == 'edit'" size="mini" type="primary" @click="submitForm('ruleForm')">确 定 修 改</el-button>
            <el-button type="danger" size="mini" @click="addProjectProps.dialogVisible = false" plain>取 消</el-button>
          </el-form-item>
        </el-form>
      </span>
      <!-- <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="addProjectProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="addProjectProps.dialogVisible = false">确 定</el-button>
      </span> -->
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    addProjectProps:{
      type:Object
    }
  },
  data() {
    return {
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
    if(this.addProjectProps.type == 'edit'){
      let row = JSON.parse(JSON.stringify(this.addProjectProps.row))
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
  },
  methods: {
    // 设置部门id
    setdepartments(department){
      if (!department) {
        this.ruleForm.departmentid = ''
      }else{
        for(let key in this.func_reviewers_info.departments){
          if (department == key) {
            this.ruleForm.departmentid = this.func_reviewers_info.departments[key].id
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
          this.addProjectProps.dialogVisible = false;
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
            this.$api['addItem']('projects',options).then(res=>{
              this.addProjectProps.dialogVisible = false;
              this.$message({
                message: `${ options.name } 项目创建成功`,
                type: 'success'
              });
              this.$emit('reList')
            })
          }else if(this.addProjectProps.type == 'edit'){
            this.$api['updateItem']('projects',this.addProjectProps.row.id,options).then(res=>{
              this.addProjectProps.dialogVisible = false;
              this.$message({
                message: `${ options.name } 项目修改成功`,
                type: 'success'
              });
              this.$emit('reList')
            })
          }
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style>

</style>
