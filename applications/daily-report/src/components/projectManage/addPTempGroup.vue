<template>
  <div id="addPTempGroup">
    <el-dialog
      :title="addPTempGroupProps.type == 'edit'?'修改临时组':'新建临时组'"
      :visible.sync="addPTempGroupProps.dialogVisible"
      width="50%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="临时组名称" prop="name">
            <el-input v-model="name" ></el-input>
          </el-form-item>
          <el-form-item label="参与人员" >
            <el-select v-model="checkedUsers" placeholder="请选择参与人员" multiple filterable>
              <el-option v-for="(item,index) in userList" :key="index" :label="item.account" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="参与项目" >
            <el-select v-model="checkedProjects" placeholder="请选择参与项目" multiple filterable>
              <el-option v-for="(item,index) in projectList" :key="index" :label="item.name" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="addPTempGroupProps.dialogVisible = false;delete addPTempGroupProps.row;delete addPTempGroupProps.type">取 消</el-button>
        <el-button size="mini" :loading="loading" type="primary" @click="submitForm('ruleForm')">录 入</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { func_report_user } from '@/api/dailyReport'
export default {
  props:{
    addPTempGroupProps:{
      type:Object
    }
  },
  data() {
    return {
      projectList:[],
      userList:[],
      checkedProjects:[],
      checkedUsers:[],
      name:'',
      // departments:[],
      ruleForm: {
        account: '',
        department: '',
        departmentid:'',//新增
        role: ''
      },
      roles:[
        '部门成员','项目经理','部门负责人'
      ],
      rules: {
        name: [
          { required: true, message: '请输入临时组名称', trigger: 'blur' }
        ],
        user1: [
          { required: true, message: '请输入临时组名称', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入临时组名称', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入临时组名称', trigger: 'blur' }
        ],

        department: [
          { required: true, message: '请选择部门', trigger: 'change' }
        ],
        role: [
          { required: true, message: '请选择角色', trigger: 'change' }
        ]
      },
      loading:false
    };
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    this.getUserList()
    this.getProjectList()


    // for(let key in this.func_reviewers_info.departments){
    //   this.departments.push(key)
    // }
    if(this.addPTempGroupProps.type == 'edit'){
      console.log();

      this.$api['findAll']('projects',{level:1,groups:this.addPTempGroupProps.row.level2groupid}).then(res=>{
        const idArray = res.data.map(obj => obj.id);
        this.checkedProjects = idArray
        console.log(this.checkedProjects,'checkedProjects');

        // this.total = res.count
      })

      this.$api['findAll']('users',{sort:'-created',groups:this.addPTempGroupProps.row.level2groupid}).then(res=>{
        const idArray = res.data.map(obj => obj.id);
        this.checkedUsers = idArray
        // this.checkedUsers = res.data;
        // this.total = res.count;
      })
      this.name = this.addPTempGroupProps.row.name
      this.ruleForm = {
        name: this.name,
        users:this.checkedUsers,
        participants:this.checkedProjects
      }
    }
  },
  methods: {
    getProjectList(){
      this.$api['findAll']('projects',{level:1}).then(res=>{
        this.projectList = res.data;
        // this.total = res.count
      })
    },
    getUserList(){
      this.$api['findAll']('users',{sort:'-created',}).then(res=>{
        this.userList = res.data;
        // this.total = res.count;
      })
    },

    handleClose(done) {
      this.addPTempGroupProps.dialogVisible = false
          delete this.addPTempGroupProps.row
          delete this.addPTempGroupProps.type
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     this.addPTempGroupProps.dialogVisible = false
      //     delete this.addPTempGroupProps.row
      //     delete this.addPTempGroupProps.type
      //   })
      //   .catch(_ => {});
    },
    // 提交
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading=true
          // 编辑
          if(this.addPTempGroupProps.type == 'edit'){
            this.ruleForm = {
              name: this.name,
              users:this.checkedUsers,
              participants:this.checkedProjects
            }


            this.$api['updateItem']('groups',this.addPTempGroupProps.row.level2groupid,this.ruleForm).then(res=>{
              this.$message({
                message: `${ this.ruleForm.name } 信息修改成功`,
                type: 'success'
              });
              // delete this.addPTempGroupProps.row
              // delete this.addPTempGroupProps.type
              this.loading=false
              this.$emit('reList')
              this.addPTempGroupProps.dialogVisible =false
            }).catch(err=>{
              this.loading=false
            })


            // this.$api['updateItem']('users',this.addPTempGroupProps.row.id,this.ruleForm).then(res=>{
            //   this.addPTempGroupProps.dialogVisible = false;
            //   this.$message({
            //     message: `${ this.ruleForm.name } 信息修改成功`,
            //     type: 'success'
            //   });
            //   delete this.addPTempGroupProps.row
            //   delete this.addPTempGroupProps.type
            //   this.loading=false
            //   this.$emit('reList')
            // }).catch((err)=>{
            //   this.loading=false
            // })
          }else{
            // 新建

            func_report_user(this.ruleForm)
            .then(res=>{
              this.addPTempGroupProps.dialogVisible = false;
              this.$message({
                message: `人员 ${ this.ruleForm.account } 创建成功`,
                type: 'success'
              });
              this.$emit('reList')
              this.loading=false
            }).catch((err)=>{
              this.loading=false
              this.$message.error(err.errors[0].detail);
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
#addPTempGroup{

}
</style>
