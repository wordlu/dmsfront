<template>
    <div id="addProject">
      <el-dialog
        title='编辑项目'
        :visible.sync="addProjectProps.dialogVisible"
        width="850px"
        top="50px"
        v-dialogDrag
        :before-close="handleClose">
        <span>
          <el-form 
            v-loading="loading"
            element-loading-text="加载中"
            element-loading-spinner="el-icon-loading"
            element-loading-background="rgba(0, 0, 0, 0.8)"
            :model="ruleForm" 
            :rules="rules" 
            size="mini" clearable 
            ref="ruleForm" 
            label-width="120px" c
            lass="demo-ruleForm">
            <el-row>
              <el-col :span="8">
                <el-form-item label="项目编号" prop="projectnumber">
                  <el-input v-model="ruleForm.projectnumber" disabled ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目名称" prop="name">
                  <el-input v-model="ruleForm.name"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目缩写" prop="shortname">
                  <el-input v-model="ruleForm.shortname" disabled ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="项目来源部门" prop="source">
                  <el-select v-model="ruleForm.source" placeholder="项目执行部门">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.name"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="8">
                <el-form-item label="指派执行BU" prop="bu">
                  <el-select v-model="ruleForm.bu" placeholder="项目执行部门" @change="getDepartments">
                    <el-option v-for="(item,index) in sources" :key="index" :label="item.name" :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col :span="8">
                <el-form-item label="指派执行部门" prop="department">
                  <el-select v-model="ruleForm.department" placeholder="项目执行部门">
                    <el-option v-for="(item,index) in departments" :key="index" :label="item.name" :value="item.name"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
  
            <el-row>
              <el-col :span="8">
                <el-form-item label="项目类型" prop="projecttype">
                  <el-select v-model="ruleForm.projecttype" placeholder="请选择项目类型" disabled >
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
                <el-form-item label="工时类型(一类)" prop="worktype">
                  <el-select v-model="ruleForm.worktype" placeholder="请选择工时类型（一类）" disabled >
                    <el-option label="立项项目" value="立项项目"></el-option>
                    <el-option label="部门售前项目" value="部门售前项目"></el-option>
                    <el-option label="部门管理" value="部门管理"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目状态" prop="status">
                  <el-select v-model="ruleForm.status" placeholder="请选择项目状态">
                    <el-option v-for="(item,index) in status" :key="index" :label="item" :value="item"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="公司是否已立项" prop="approve" disabled >
                  <el-select v-model="ruleForm.approve" placeholder="请选择项目状态">
                    <el-option v-for="(item,index) in approves" :label="item.label" :value="item.value" :key="index"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
              </el-col>
            </el-row>
  
            <el-form-item label="计划起止日期" prop="dates">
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
                @input="$forceUpdate()" disabled >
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
                    :picker-options="pickerOptions" disabled >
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
                    :picker-options="pickerOptions" disabled >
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
            
            <el-form-item label="进展描述" prop="remark">
              <el-input type="textarea" v-model="ruleForm.remark"></el-input>
            </el-form-item>
            <el-form-item style="text-align: right;">
              <el-button size="mini" clearable type="primary" @click="submitForm('ruleForm')">确定修改</el-button>
              <el-button size="mini" clearable type="primary" @click="addProjectProps.dialogVisible = false">取消修改</el-button>
            </el-form-item>
          </el-form>
        </span>
      </el-dialog>
      <!-- 配置人员 -->
    </div>
  </template>
  
  <script>
  
  // todo
  export default {
    props:{
      addProjectProps:{
        type:Object
      }
    },
    data() {
      return {
        loading: false,
        projectId:'',
        personNum:'',//编辑项目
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
          'SA-客户交付项目','RD-研发项目','MA-售前支持项目','MNG-内部管理项目', 'GA管理服务', 'WP-在建项目'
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
    mounted() {
      this.ruleForm.name = this.addProjectProps.row.name
      this.ruleForm.shortname = this.addProjectProps.row.shortname
      this.ruleForm.projectnumber = this.addProjectProps.row.projectnumber
      this.ruleForm.dates[0] = this.addProjectProps.row.startdate
      this.ruleForm.dates[1] = this.addProjectProps.row.enddate
      this.ruleForm.source = this.addProjectProps.row.source
      this.ruleForm.department = this.addProjectProps.row.department
      this.ruleForm.departmentid = this.addProjectProps.row.departmentid
      this.ruleForm.projecttype =  this.addProjectProps.row.projecttype
      this.ruleForm.status =  this.addProjectProps.row.status
      this.ruleForm.level = this.addProjectProps.row.level ? this.addProjectProps.row.level : 1
      this.ruleForm.approve = this.addProjectProps.row.approve
      this.ruleForm.projectlevel = this.addProjectProps.row.projectlevel
      this.ruleForm.remark = this.addProjectProps.row.remark
      this.ruleForm.worktype = this.addProjectProps.row.worktype
      this.ruleForm.actualstartdate = this.addProjectProps.row.actualstartdate
      this.ruleForm.actualenddate = this.addProjectProps.row.actualenddate
    },
    methods: {
      handleClose(done) {
        this.addProjectProps.dialogVisible = false;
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
              status: this.ruleForm.status,
              level:2,
              approve:this.ruleForm.approve,
              projectlevel:this.ruleForm.projectlevel,
              remark:this.ruleForm.remark,
              worktype: this.ruleForm.worktype,
              actualstartdate:this.ruleForm.actualstartdate,
              actualenddate:this.ruleForm.actualenddate,
              departmentid:this.ruleForm.departmentid
            }
            this.loading = true
            this.$api['updateItem']('projects',this.addProjectProps.row.id,options).then(res=>{
              this.addProjectProps.dialogVisible = false;
              this.$emit('reList')
              this.loading = false
              this.$message({
                type: 'success',
                message: '编辑项目成功!'
              });
            }).catch(err => {
              this.loading = false
              this.$message({
                type: 'error',
                message: '编辑项目失败!'
              });
            })
          } else {
            console.log('error submit!!');
            return false;
          }
        })
      }
    },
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
  