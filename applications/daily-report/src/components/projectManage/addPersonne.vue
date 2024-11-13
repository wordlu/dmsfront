<template>
  <div id="addPersonne">
    <el-dialog
      :title="addPersonneProps.type == 'edit'?'人员信息修改':'人员录入'"
      :visible.sync="addPersonneProps.dialogVisible"
      width="30%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="人员账号" prop="account">
            <el-input v-model="ruleForm.account" :disabled="addPersonneProps.type == 'edit'" @input="ruleForm.account = ruleForm.account.replace(/[\u4E00-\u9FA5]/g,'')"></el-input>
          </el-form-item>
          <el-form-item label="人员名称" prop="cn_name">
            <el-input v-model="ruleForm.cn_name"  ></el-input>
          </el-form-item>
          <el-form-item label="部门" prop="department">
            <el-select v-model="ruleForm.department" placeholder="请选择部门" @change="setdepartments">
              <el-option v-for="(item,index) in departments" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="角色" prop="role">
            <el-select v-model="ruleForm.roles" placeholder="请选择角色" multiple >
              <el-option v-for="(item,index) in roles" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="addPersonneProps.dialogVisible = false;delete addPersonneProps.row;delete addPersonneProps.type">取 消</el-button>
        <el-button size="mini" :loading="loading" type="primary" @click="submitForm('ruleForm')">录 入</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { func_report_user } from '@/api/dailyReport'
export default {
  props:{
    addPersonneProps:{
      type:Object
    }
  },
  data() {
    return {
      departments:[],
      // ruleForm: {
      //   account: '',
      //   department: '',
      //   departmentid:'',//新增
      //   role: ''
      // },
      ruleForm: {
      account: "",
      cn_name:"",
      password:"12345678",
      department:"",
      roles:['部门成员'],
      // roles:["项目经理","部门负责人"]
      },
      roles:[
        '部门成员','项目经理','部门负责人'
      ],
      rules: {
        account: [
          { required: true, message: '请输入人员账号', trigger: 'blur' }
        ],
        cn_name: [
          { required: true, message: '请输入人员名称', trigger: 'blur' }
        ],
        department: [
          { required: true, message: '请选择部门', trigger: 'change' }
        ],
        roles: [
          { required: true, message: '请选择角色', trigger: 'change' }
        ]
      },
      loading:false
    };
  },
  computed: {
    // func_reviewers_info() {
    //   return this.$store.getters.func_reviewers_info
    // }
  },
  created(){
    for(let key in this.func_reviewers_info.departments){
      this.departments.push(key)
    }
    if(this.addPersonneProps.type == 'edit'){
      this.ruleForm = {
        account: this.addPersonneProps.row.account,
        department: this.addPersonneProps.row.department,
        cn_name:this.addPersonneProps.row.name,
        //departmentid: this.addPersonneProps.row.departmentid?this.addPersonneProps.row.departmentid:undefined, //增加departmentid
        role: (this.addPersonneProps.row.roles&&this.addPersonneProps.row.roles.length>0)?this.addPersonneProps.row.roles:[this.addPersonneProps.row.role]
      }
    }else{
      this.ruleForm.roles = ['部门成员']
    }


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
    handleClose(done) {
      this.addPersonneProps.dialogVisible = false
          delete this.addPersonneProps.row
          delete this.addPersonneProps.type
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     this.addPersonneProps.dialogVisible = false
      //     delete this.addPersonneProps.row
      //     delete this.addPersonneProps.type
      //   })
      //   .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading=true
          if(this.addPersonneProps.type == 'edit'){
            func_report_user(this.ruleForm).then(res=>{
              this.addPersonneProps.dialogVisible = false;
              this.$message({
                message: `人员 ${ this.ruleForm.account } 编辑成功`,
                type: 'success'
              });
              this.$emit('reList')
              this.loading=false
            }).catch((err)=>{
              this.loading=false
              this.$message.error(err.errors[0].detail);
            }).finally(() => {
              this.loading=false
            });
            return

            this.$api['updateItem']('users',this.addPersonneProps.row.id,this.ruleForm).then(res=>{
              this.addPersonneProps.dialogVisible = false;
              this.$message({
                message: `${ this.ruleForm.account } 人员信息修改成功`,
                type: 'success'
              });
              delete this.addPersonneProps.row
              delete this.addPersonneProps.type
              this.loading=false
              this.$emit('reList')
            }).catch((err)=>{
              this.loading=false
            }).finally(() => {
              this.loading=false
              });
          }else{
            func_report_user(this.ruleForm).then(res=>{
              this.addPersonneProps.dialogVisible = false;
              this.$message({
                message: `人员 ${ this.ruleForm.account } 创建成功`,
                type: 'success'
              });
              this.$emit('reList')
              this.loading=false
            }).catch((err)=>{
              this.loading=false
              this.$message.error(err.errors[0].detail);
            }).finally(() => {
              this.loading=false
              });

            // this.$api['addItem']('users',this.ruleForm).then(res=>{
            //   this.addPersonneProps.dialogVisible = false;
            //   this.$message({
            //     message: `人员 ${ this.ruleForm.account } 创建成功`,
            //     type: 'success'
            //   });
            //   this.$emit('reList')
            // })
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

<style scoped>
#addPersonne .el-select,.el-select--mini {
    /* width: 600px; */
}
</style>
