<template>
  <div >
    <el-dialog
      id="addTags"
      width="30%"
      :title="$t(`dataSet['新增标签']`)"
      v-dialogDrag
      :visible.sync="innerVisible"
      :before-close="handleClose"
      append-to-body>
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`dataSet['标签名称']`)" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`dataSet['标签分类']`)" prop="category">
            <el-select v-model="ruleForm.category" :placeholder="$t(`dataSet['请选择标签分类']`)" @change="getIcons()">
              <el-option label="trip" value="trip"></el-option>
              <el-option :label="$t(`dataSet['项目']`)" value="项目"></el-option>
              <el-option :label="$t(`dataSet['批次']`)" value="批次"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="'tag'+$t(`dataSet['标签样式']`)" prop="pattern">
            <tags :icons="tripIcons" style="min-height: 34px;width:100%;padding-bottom:2px;margin-bottom:12px;border-bottom:1px solid #dad5d5"/>
          </el-form-item>
          <el-form-item :label="$t(`dataSet['备注']`)" prop="notes">
            <el-input type="textarea" v-model="ruleForm.notes"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">{{ $t(`common['立即创建']`) }}</el-button>
            <el-button @click="resetForm('ruleForm')">{{ $t(`common['重置']`) }}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import tags from '../tags/tags.vue';

export default {
  components:{
    tags
  },
  props:{
    innerVisible:Boolean,
    ip: String
  },
  data() {
    return {
      ruleForm: {
        name: '',
        category: '',
        notes: '',
        sub: 'custom',
        project:this.$route.params.id
      },
      rules: {
        name: [
          { required: true, message: this.$t(`dataSet['请输入标签名称']`), trigger: 'blur' },
          // { min: 1, max: 12, message: "名称长度在1到12个字符", trigger: "change" }
        ],
        category: [
          { required: true, message: this.$t(`dataSet['请选择标签分类']`), trigger: 'change' }
        ],
        // pattern: [
        //   { required: true, message: '请选择标签样式' }
        // ],
        notes: [
          { required: true, message: this.$t(`dataSet['请填写备注']`), trigger: 'blur' }
        ]
      },
      tripIcons: []
    };
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log(this.ruleForm)
            // this.ruleForm.project = [this.ruleForm.project] //标注需要
            this.$api['addItem']('tags',this.ruleForm).then(res=>{
              this.$emit('setAddTagsInnerVisible')
              this.$message({
                message: `${this.$t(`dataSet['标签']`)} ${this.ruleForm.name} ${this.$t(`common['创建成功']`)}`,
                type: 'success'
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
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`),'',{
        confirmButtonText:this.$t(`common['确认']`),
        cancelButtonText:this.$t(`common['取消']`),
      })
        .then(_ => {
          this.$emit('setAddTagsInnerVisible')
        })
        .catch(_ => {});
    },
    getIcons(){
      findAll(`${this.ip}/api/ca_dms/models/tags`, {"category": this.categoryStr}).then(res => {
        const data = res.data.map(it => {
          const item = it.attributes
          item.id = it.id
          return item
        })
        this.ruleForm.pattern = data[0].pattern
        this.ruleForm.color = data[0].color
        this.tripIcons = data
      })
      //project:this.$route.params.id,
      // this.$api['findAll']('tags',{ "sort": "-priority", category: this.ruleForm.category, name: this.ruleForm.category}).then(res=>{
      //   this.ruleForm.pattern = res.data[0].pattern
      //   this.ruleForm.color = res.data[0].color
      //   this.tripIcons = res.data
      // })
    },
  }
}
</script>

<style lang="scss">
#addTags{
  .el-form-item__content{
    .el-button--primary{
      background-color:#FF7900;
      border-color: #FF7900;
    }
  }
  .el-dialog{
    border-radius: 12px;
  }
}
</style>