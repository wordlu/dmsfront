<template>
  <div id="addPlan">
    <el-dialog
      :Ptitle="$t('new.NewPlan')"
      :visible.sync="addPlanProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-form :inline="true" :rules="rules" ref="formInline" :model="formInline" size="mini" class="demo-form-inline">
          <el-form-item :label="$t('new.name')" prop="plan_desc">
            <el-input v-model.trim="formInline.plan_desc" ></el-input>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addPlanProps.dialogVisible = false">{{$t('table.cancel')}}</el-button>
        <el-button type="primary" @click="addNewPlan('formInline')">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    addPlanProps:{
      type:Object
    }
  },
  data() {
    return {
      formInline: {

      },
      rules: {
        plan_desc: [
          { required: true, message: this.$t('new.Please_enter_the_plan_name'), trigger: 'blur' },
          { min: 1, max: 1024, message: this.$t('new.characters_in_length'), trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    handleClose(done) {
      done();
    },
    addNewPlan(formName){
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$api['addItem']('collect_plan',this.formInline).then(res=>{
            this.addPlanProps.dialogVisible = false
            this.$emit('addsucceeded',true)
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
