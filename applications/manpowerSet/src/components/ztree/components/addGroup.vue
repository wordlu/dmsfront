<template>
  <div id="addUser">
    <el-dialog
      :title="addGropProps.type?$t(`overview['编辑二级用户组']`):$t(`overview['添加二级用户组']`)"
      :visible.sync="addGropProps.dialogVisible"
      width="488px"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="small" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`overview['用户组名称']`)" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`overview['指定组长']`)" prop="owner">
            <el-select v-model="ruleForm.owner" filterable clearable :placeholder="$t(`common['请选择']`)">
              <el-option
                v-for="item in users"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t(`overview['指定成员']`)" prop="users" style="width: 100%;">
            <el-select v-model="ruleForm.users" multiple filterable clearable :placeholder="$t(`common['请选择']`)">
              <el-option
                v-for="item in users"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item class="submit">
            <el-button class="cancel-btn" @click="cancel">{{ $t(`common['取消']`) }}</el-button>
            <el-button class="create-btn" @click="submitForm('ruleForm')" :loading="loading">{{ addGropProps.type?$t(`overview['修改组信息']`):$t(`overview['立即创建']`) }}</el-button>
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
        type:'group',
        users: []
      },
      loading:false,
      rules: {
        owner: [
          { required: true, message: this.$t(`overview['请选择组长']`), trigger: 'blur' }
        ],
        name: [
          { required: true, message: this.$t(`overview['请输入用户组名称']`), trigger: 'blur' }
        ],
        users: [
          { required: true, message: this.$t(`overview['请选择成员']`), trigger: 'blur' }
        ]
      },
      users:[]
    };
  },
  created(){
    this.getUsers()
    console.log(this.addGropProps,'this.addGropProps')
    // this.ruleForm.name = this.addGropProps.type?'':this.ruleForm.name
  },
  methods: {
    getUsers(){
      let params={
        sort:'-created',
        role:'general'
      }
      this.$labelApi['findAll']('users',params)
      .then(res=>{
        this.users = res.data
        if(this.addGropProps.type){
          this.ruleForm.owner = this.addGropProps.row.owner
          this.ruleForm.name = this.addGropProps.row.name
          // this.ruleForm.users = this.addGropProps.row.relationships.users
          const users = this.addGropProps.row.relationships.users
          const usersArr = users ? users.data.map(it => it.id) : []
          this.ruleForm.users = Array.from(new Set(this.ruleForm.users.concat(usersArr))) 
        }
      })
    },
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`)+'？',this.$t(`common['系统提示']`), {
          confirmButtonText: this.$t(`common['确定']`),
          cancelButtonText: this.$t(`common['取消']`),
        })
        .then(_ => {
          this.cancel()
        })
        .catch(_ => {});
    },
    cancel(){
      this.addGropProps.parentId = null
      delete this.addGropProps.type
      this.addGropProps.row = null
      this.addGropProps.dialogVisible = false
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          this.ruleForm.parent = this.addGropProps.parentId
          const usersArr = [this.ruleForm.owner]
          this.ruleForm.users = Array.from(new Set(this.ruleForm.users.concat(usersArr))) 

          if (this.ruleForm.users.length ==1&&this.ruleForm.users[0] ==usersArr[0]) {
            this.$notify({
              title: this.$t(`overview['请修改成员']`),
              message: this.$t(`overview['必须有非组长成员']`),
              type: 'info'
            });

            this.loading = false
            return
          }

          if(this.addGropProps.type){
            this.$labelApi['updateItem']('groups', this.ruleForm.parent, {
              owner: this.ruleForm.owner,
              name: this.ruleForm.name,
              users: this.ruleForm.users
            }).then(res=>{
              this.$emit('getGroups')
              this.loading = false
              this.$notify({
                title: this.$t(`overview['修改成功']`),
                message: `${this.$t(`overview['用户组']`)} ${this.ruleForm.name} ${this.$t(`overview['修改成功']`)}`,
                type: 'success'
              });
              // 更新列表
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
                title: this.$t(`overview['创建成功']`),
                message: `${this.$t(`overview['用户组']`)} ${this.ruleForm.name} ${this.$t(`overview['创建成功']`)}`,
                type: 'success'
              });
              // 更新列表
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

<style lang="scss">
#addUser{
  .el-dialog__body{
    padding-bottom: 4px;
  }
  .submit{
    .el-form-item__content{
      float: right;
    }
    .create-btn{
      border-radius: 8px;
      background: var(--02-brand-p-400, #FF7900);
      color: #ffffff;
    }
    .cancel-btn{
      border-radius: 8px;
      background: var(--01-netural-n-040, #F3F4F7);
    }
  }
}
</style>