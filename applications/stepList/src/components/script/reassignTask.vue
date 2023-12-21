<template>
  <div class="addUser">
    <el-dialog
      :visible.sync="reassignTaskProps.dialogVisible"
      width="450px"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="small" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`stepList['人员指定']`)" prop="operator">
            <el-select v-model="ruleForm.operator" filterable clearable :placeholder="$t(`stepList['请选择']`)">
              <el-option
                v-for="item in reassignTaskProps.group_member"
                :key="item._user_id"
                :label="item.name"
                :value="item._user_id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')" :loading="loading">{{$t(`stepList['重新分配']`)}}</el-button>
            <el-button @click="cancel">{{$t(`common['取消']`)}}</el-button>
          </el-form-item>
        </el-form>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    reassignTaskProps:Object
  },
  data() {
    return {
      ruleForm: {
        operator: '',
      },
      loading:false,
      rules: {
        operator: [
          { required: true, message: this.$t(`stepList['请选择工作人员']`), trigger: 'blur' }
        ]
      },
      activeUser:null
    };
  },
  created(){
    this.stateMatches()
    this.ruleForm.operator = this.reassignTaskProps.row.attributes.current.operator
  },
  methods: {
    stateMatches(){
      this.$api['findItem']('Assignment',this.reassignTaskProps.row.attributes.current._id).then(res=>{
        console.log(res,'Assignment')
        if(res.attributes.status !== '待开始'){
          this.$confirm(this.$t(`stepList['该任务已经开始，不能重新分配']`), this.$t(`common['系统提示']`), {
            confirmButtonText: this.$t(`common['确认']`),
            showCancelButton:false,
            type: 'warning'
          }).then(() => {
            this.$message({
              type: 'success',
              message: this.$t(`common['删除成功']`)+'!'
            });
          }).catch(() => {
            this.$message({
              type: 'info',
              message: this.$t(`common['已取消删除']`)
            });          
          });
        }
      })
    },
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`),'',{
        confirmButtonText:this.$t(`common['确认']`),
        cancelButtonText:this.$t(`common['取消']`),
      })
        .then(_ => {
          this.cancel()
          done();
        })
        .catch(_ => {});
    },
    cancel(){
      this.reassignTaskProps.dialogVisible = false
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          this.$api['updateItem']('Assignment',this.reassignTaskProps.row.attributes.current._id,this.ruleForm).then(res=>{
            this.$message({
              message: this.$t(`stepList['分配成功']`),
              type: 'success'
            });
            this.$emit('getList',this.reassignTaskProps.activeIndex)
            this.loading = false
            this.reassignTaskProps.dialogVisible = false
          })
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