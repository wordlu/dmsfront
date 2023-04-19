<template>
  <div id="createCustomScene">
    <el-dialog
      :title="$t('sceanrioBank.Create_user_defined_scenario_search')"
      :visible.sync="createdProps.dialogVisible"
      width="35%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t('sceanrioBank.Scenario_Name')" prop="display_name">
            <el-input v-model.trim="ruleForm.display_name" size="mini">
              <template slot="append">{{lang == 'zh'?'_搜索条件':'_Query'}}</template>
            </el-input>
          </el-form-item>
          <div style="margin-left:20px;display: none;">
            <el-checkbox v-model="checked">将每次挖掘结果自动添加到场景组</el-checkbox>
            <el-select v-model="ruleForm.scene_group_id" placeholder="请选择场景组" size="mini" :disabled="!checked" style="margin-left:15px">
              <el-option
                v-for="item in groupList"
                :key="item.scene_group_id"
                :label="item.scene_group_name"
                :value="item.scene_group_id">
              </el-option>
            </el-select>
          </div>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="createdProps.dialogVisible = false">{{$t('table.cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="submitForm('ruleForm')">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { created_custom_search_scene , simple_scene_group } from '@/api/scenario'
export default {
  props:{
    createdProps:Object
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  data() {
    let arr = ['全部','all','All','ALl','ALL','aLl','aLL','alL'];
    return {
      ruleForm: {
        display_name: null,
        scene_group_id:null,
        search_condition:null
      },
      groupList:[],
      checked:false,
      rules: {
        display_name: [
          { required: true, message: this.$store.getters.language === 'zh'?'请输入场景名称':'Please enter a scene name', trigger: 'blur' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' },
          {
            validator: this.handleConfirmMoney,    //正则校验不用字符串
            message: `禁止输入${arr}`, trigger: "blur"
          }
        ]
      }
    };
  },
  created(){
    simple_scene_group().then(res=>{
      this.groupList = res.results
    }).catch(err=>{
      console.log(err,'err')
    })
  },
  methods: {
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if(!this.checked){
            this.ruleForm.scene_group_id = null
          }

          this.ruleForm.search_condition = this.createdProps.search_condition
          let ruleForm = {
            display_name:this.ruleForm.display_name +''+ (this.lang == 'zh'?'_搜索条件':'_Query'),
            search_condition:this.createdProps.search_condition
          }
          created_custom_search_scene(ruleForm).then(res=>{
            this.createdProps.dialogVisible = false
            this.$message({
              message: this.$store.getters.language === 'zh'?'创建成功，请稍后查看':'Created successfully, please check back later',
              type: 'success'
            });
            this.$emit('createCustomSceneOk',true)
          }).catch(err=>{
            this.$message({
              message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
              type: 'warning'
            });
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    handleConfirmMoney(rule, value, callback) {
      if (value) {
        let z_reg = /全部|all/gi
        if (!z_reg.test(value)) {
          callback()
        } else {
          callback('请输入正确的格式')
        }
      }
    }
  }
}
</script>

<style>

</style>
