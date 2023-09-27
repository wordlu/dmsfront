<template>
  <div class="addUser">
    <el-dialog
      title="添加二级用户组"
      :visible.sync="addGropProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="small" label-width="100px" class="demo-ruleForm">
          <el-form-item label="用户组名称" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item label="指定组长" prop="owner">
            <el-select v-model="ruleForm.owner" filterable clearable placeholder="请选择">
              <el-option
                v-for="item in users"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')" :loading="loading">{{ addGropProps.type?'修改组信息':'立即创建' }}</el-button>
            <el-button @click="cancel">取 消</el-button>
          </el-form-item>
        </el-form>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    addGropProps:Object
  },
  data() {
    return {
      ruleForm: {
        owner: '',
        name: '',
        index:2,
        type:'group'
      },
      loading:false,
      rules: {
        owner: [
          { required: true, message: '请输入账户名称', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
      },
      users:[]
    };
  },
  created(){
    this.getUsers()
  },
  methods: {
    getUsers(){
      let params={
        sort:'-created'
      }
      this.$labelApi['findAll']('users',params)
      .then(res=>{
        this.users = res.data
        if(this.addGropProps.type){
          this.ruleForm.owner = this.addGropProps.row.owner
          this.ruleForm.name = this.addGropProps.row.name
        }
      })
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          this.cancel()
          done();
        })
        .catch(_ => {});
    },
    cancel(){
      this.addGropProps.parentId = null
      this.addGropProps.type = null
      this.addGropProps.row = null
      this.addGropProps.dialogVisible = false
    },
    setGroupLeader(id) {
      const userData = this.users.find(it => it.id === id)
      if (!userData) return;
      const groupData = userData.relationships.groups.data
      if (!groupData || groupData.length === 0) {
        this.csetGroupLeaderGroup(userData)
      }
    },
    csetGroupLeaderGroup(userData){
      userData.groups = [this.ruleForm.parent]
      this.$labelApi['updateItem']('users',userData.id,userData).then(res=>{
        this.$emit('reData')
        }).catch(err=>{
          console.log(err)
        })
        this.editDialog = false
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          this.ruleForm.parent = this.addGropProps.parentId
          if(this.addGropProps.type){
            this.$labelApi['updateItem']('groups',this.ruleForm.parent,{
              owner: this.ruleForm.owner,
              name: this.ruleForm.name
            }).then(res=>{
              this.$emit('getGroups')
              this.loading = false
              this.$notify({
                title: `修改成功`,
                message: `用户组 ${this.ruleForm.name} 修改成功`,
                type: 'success'
              });
              this.setGroupLeader(this.ruleForm.owner)
              this.$emit('reData')
              this.addGropProps.parentId = null
              this.addGropProps.type = null
              this.addGropProps.row = null
              this.addGropProps.dialogVisible = false
            })
          }else{
            this.$labelApi['addItem']('groups',this.ruleForm).then(res=>{
              this.$emit('getGroups')
              this.loading = false
              this.$notify({
                title: `创建成功`,
                message: `用户组 ${this.ruleForm.name} 创建成功`,
                type: 'success'
              });
              this.setGroupLeader(this.ruleForm.owner)
              this.$emit('reData')
              this.addGropProps.parentId = null
              this.addGropProps.dialogVisible = false
            })
          }
          
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    }
  }
}
</script>

<style>

</style>