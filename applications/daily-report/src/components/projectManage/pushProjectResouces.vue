<template>
  <div id="push-resource">
    <el-dialog
      :title='calTitle'
      :visible.sync="pushProps.dialogVisible"
      width="850px"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-select v-model="sbu" placeholder="人员所在BU">
          <el-option v-for="(item,index) in bus" :key="index" :label="item.name" :value="item.id"></el-option>
        </el-select>
        
        <el-select v-model="sdt" placeholder="人员所在部门">
          <el-option key="---" label="---" value="---"></el-option>
          <el-option v-for="(item,index) in departments" :key="index" :label="item.name" :value="item.relationships.department.data.id"></el-option>
        </el-select>

        <el-transfer
          :titles="['待调入', '调入']"
          :button-texts="['调出', '调入']"
          filter-placeholder="请输入人名拼音"
          v-model="value"
          :data="data">

        </el-transfer>

        <el-form :model="ruleForm" :rules="rules" size="mini" clearable ref="ruleForm" label-width="120px" class="demo-ruleForm">
          <el-row>
            <el-col :span="12">
              <el-form-item label="计划开始日期" prop="planjoindate">
                <el-date-picker
                  v-model="ruleForm.planjoindate"
                  align="right"
                  type="date"
                  placeholder="选择日期" />
              </el-form-item>
            </el-col>
              
            <el-col :span="12">
              <el-form-item label="计划结束时间" prop="planleavedate">
                <el-date-picker
                  v-model="ruleForm.planleavedate"
                  align="right"
                  type="date"
                  placeholder="选择日期">
                </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item label="描述" prop="notes">
            <el-input type="textarea" v-model="ruleForm.notes"></el-input>
          </el-form-item>
        </el-form>
        
      </span>
      <el-button size="small" @click="handleClose">取消</el-button>
      <el-button size="small" type="primary" @click="confirmPush('ruleForm')" >确定</el-button>
    </el-dialog>
  </div>
</template>
  
  <script>
// import ElementUI from "element-ui";//这里是引入 element 
// import { ElNotification } from 'element-ui'

  // todo
  export default {
    props:{
      pushProps: {
        type: Object
      }
    },
    data() {
      return {
        bus: [],
        departments: [],
        sbu: null,
        sdt: null,
        data: [],
        value: [],
        ruleForm: {
          planjoindate: null,
          planleavedate: null,
          notes: ''
        },
        rules: {
          planjoindate: [
            { required: true, message: '计划开始时间必填', trigger: 'change' }
          ],
          planleavedate: [
            { required: true, message: '计划结束时间必填', trigger: 'change' }
          ],
          notes: [
            { required: true, message: '描述必填', trigger: 'change' }
          ],
        }
      };
    },
    async mounted(){
      this.bus = (await this.$api['findAll']('structures', { 'filter[level]': 2 })).data
      console.log(this.bus)
    },
    computed: {
      calTitle() {
        return `向项目${this.pushProps.project}添加人员`
      }
    },
    watch: {
      sbu: async function(n, o) {
        this.departments = (await this.$api['findAll']('structures', { 'filter[level]': 3, 'filter[parent]': n })).data
        console.log("this.departments",this.departments)
      },
      sdt: async function(n, o) {
        let tmp = n
        if (n === '---') {
          tmp = this.sbu
        }
        
        const users = (await this.$api['findAll']('users', { 'filter[departmentid]': tmp, 'filter[isdeleted]': false })).data
        console.log(users)

        this.data = []
        users.forEach((x) => {
          this.data.push({
            label: x.name,
            key: x.account,
            pinyin: x.account
          })
        })
      }
    },
    methods: {
      handleClose(done) {
        console.log(this.value)
        this.pushProps.dialogVisible = false
        // this.emit('reList')
      },
      confirmPush(formName) {
        if (this.value.length === 0) {
          this.$message({
            message: '请选择需要调入的人员',
            type: 'error'
          });
          return;
        }
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            const res = this.value
            this.$emit('confirmPush', res, this.ruleForm.planjoindate, this.ruleForm.planleavedate, this.ruleForm.notes, this.data)
            this.handleClose()
          }
        })
      }
    }
  }
  
  </script>
  <style scoped>
  </style>
  
  <style>
  
  #addProject .el-form-item__label {
    color:rgba(141, 145, 165, 1) !important; /* 修改为你想要的颜色 */
  }
  
  
  #peopleEditP input.el-input__inner {
      width: 135px !important;
  }
  </style>
  