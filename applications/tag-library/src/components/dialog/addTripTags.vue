<template>
  <div >
    <!-- v-model="innerVisible" -->
    <el-dialog
      id="addTags"
      width="30%"
      :title="$t(`common['新增标签']`)"
      v-model="innerVisible"
      :before-close="handleClose"
      append-to-body>
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`common['标签名称']`)" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`common['标签分类']`)" prop="category">
            <el-select v-model="ruleForm.category" :placeholder="$t(`common['请选择标签分类']`)" @change="getIcons()">
              <el-option label="trip" value="trip"></el-option>
              <el-option :label="$t(`common['项目']`)" value="项目"></el-option>
              <el-option :label="$t(`common['批次']`)" value="批次"></el-option>
              <el-option :label="$t(`common['自定义']`)" value="自定义"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t(`common['tag标签样式']`)" prop="pattern">
            <tags :icons="tripIcons" style="min-height: 34px;width:100%;padding-bottom:2px;margin-bottom:12px;border-bottom:1px solid #dad5d5"/>
          </el-form-item>
          <el-form-item :label="$t(`common['备注']`)" prop="notes">
            <el-input type="textarea" v-model="ruleForm.notes"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')"> {{ $t(`common['立即创建']`) }} </el-button>
            <el-button @click="resetForm('ruleForm')">{{ $t(`common['重置']`) }}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const dialogVisible = ref(false)

const handleClose = (done) => {
  ElMessageBox.confirm(t(`common['确认关闭']`)+'？',t(`common['系统提示']`), {
    confirmButtonText: t(`common['确定']`),
    cancelButtonText: t(`common['取消']`),
    type: 'warning'
  })
  .then(() => {
    done()
  })
  .catch(() => {
    // catch error
  })
}
</script>

<script>
import tags from '@/components/dialog/tags.vue';//
// import addTripTags from '@/components/dialog/addTripTags.vue'

export default {
  components:{
    tags
  },
  props:{
    innerVisible:Boolean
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
          { required: true, message: i18n.global.t(`common['请输入标签名称']`), trigger: 'blur' },
          // { min: 1, max: 12, message: "名称长度在1到12个字符", trigger: "change" }
        ],
        category: [
          { required: true, message: i18n.global.t(`common['请选择标签分类']`), trigger: 'change' }
        ],
        // pattern: [
        //   { required: true, message: '请选择标签样式' }
        // ],
        notes: [
          { required: true, message: i18n.global.t(`common['请填写备注']`), trigger: 'blur' }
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
           this.$api['addItem']('tags',this.ruleForm).then(res=>{
            this.$emit('setAddTagsInnerVisible')
            this.$message({
              message: `${i18n.global.t(`common['标签']`)} ${this.ruleForm.name} ${i18n.global.t(`common['创建成功']`)}`,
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
      this.$confirm(i18n.global.t(`common['确认关闭']`)+'？',i18n.global.t(`common['系统提示']`), {
            confirmButtonText: i18n.global.t(`common['确定']`),
            cancelButtonText: i18n.global.t(`common['取消']`),
            type: 'warning'
        })
        .then(_ => {
          this.$emit('setAddTagsInnerVisible')
        })
        .catch(_ => {});
    },
    getIcons(){
      // project:this.$route.params.id,
      this.$api['findAll']('tags',{category: this.ruleForm.category, name: this.ruleForm.category}).then(res=>{
        this.ruleForm.pattern = res.data[0].pattern
        this.ruleForm.color = res.data[0].color
        this.tripIcons = res.data
      })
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