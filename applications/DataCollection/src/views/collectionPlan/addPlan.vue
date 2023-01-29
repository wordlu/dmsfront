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
import { collection_plan_create } from '@/api/collection'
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
            collection_plan_create(this.formInline).then(res=>{
              console.log(res)
              if(res.message == 'Add succeeded'){
                this.addPlanProps.dialogVisible = false
                this.$emit('addsucceeded',true)
              }
            }).catch((err)=>{
              this.$notify({
                title: this.$t('cutIn.warning'),
                message: this.$t('new.Please_check_if_the_plan_name_is_duplicate'),
                type: 'warning'
              });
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
