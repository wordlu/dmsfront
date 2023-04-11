<template>
  <div id="ImportObjLib">
    <el-dialog
      title="导入至物体库"
      :visible.sync="ImportObjLibProps.dialogVisible"
      width="40%"
      :before-close="handleClose">
      <span>
        <el-button type="primary" icon="el-icon-plus" size="mini" @click="createNewObjGroup">新建物体库 </el-button>
        <el-button type="success" icon="el-icon-folder-add" size="mini" @click="ImportObjGroup">导入物体库</el-button>
        <el-table
          ref="multipleTable"
          :data="tableData"
          tooltip-effect="dark"
          style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column
            prop="group_id"
            label="group ID"
            width="120">
          </el-table-column>
          <el-table-column
            label="日期"
            width="200">
            <template slot-scope="scope">{{ scope.row.create_time }}</template>
          </el-table-column>
          <el-table-column
            prop="group_name"
            label="集合名称"
            show-overflow-tooltip>
          </el-table-column>
        </el-table>
        <el-pagination
          background
          :current-page="currentPage"
          @current-change="handleCurrentChange"
          :page-size="10"
          layout="prev, pager, next"
          :total="total">
        </el-pagination>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="ImportObjLibProps.dialogVisible = false" size="mini">退 出</el-button>
      </span>

      <el-dialog
        width="30%"
        title="新建物体组"
        :visible.sync="innerVisible"
        v-if="innerVisible"
        :before-close="handleCloseinnerVisible"
        append-to-body>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="集合名称" prop="group_name">
            <el-input v-model.trim="ruleForm.group_name"></el-input>
          </el-form-item>
          <el-form-item label="集合描述" >
            <el-input v-model.trim="ruleForm.dsc_str" :clearable="true" @clear="delete ruleForm.dsc_str"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')" size="mini">立即创建</el-button>
          </el-form-item>
        </el-form>
      </el-dialog>
    </el-dialog>
  </div>
</template>

<script>
import { object_group_list , importGroup , createObjGroup } from '@/api/objectLib'
export default {
  props:{
    ImportObjLibProps:{
      type:Object
    }
  },
  data(){
    return{
      formInline:{
        limit:10,
        offset:0
      },
      multipleSelection: [],
      tableData:[],
      total:0,
      currentPage:1,
      innerVisible:false,
      ruleForm: {},
      rules: {
        group_name: [
          { required: true, message: '请输入集合名称', trigger: 'blur' },
          { min: 4, max: 50, message: '长度在 4 到 50 个字符', trigger: 'blur' }
        ],
        dsc_str: [
          { required: true, message: '请输入集合描述', trigger: 'blur' },
          { min: 3, max: 50, message: '长度在 3 到 50 个字符', trigger: 'blur' }
        ]
      }
    }
  },
  created(){
    this.getObjectList()
  },
  methods:{
    handleCloseinnerVisible(){
      console.log('触发了')
      this.ruleForm = {}
      this.innerVisible = false
    },
    getObjectList(){
      object_group_list(this.formInline).then(res=>{
        this.tableData = res.results
        this.total = res.total
      })
    },
    handleClose(){
      this.ImportObjLibProps.dialogVisible = false
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.formInline.offset = 10 * (val - 1)
      this.getObjectList()
    },
    handleSelectionChange(val) {
      let group_ids = []
      val.forEach(item => {
          group_ids.push(item.group_id)
      });
      this.multipleSelection = group_ids;
    },
    createNewObjGroup(){
      this.innerVisible = true
    },
    ImportObjGroup(){
      if(this.multipleSelection.length > 0){
        importGroup({
          group_ids:this.multipleSelection,
          obj_ids:this.ImportObjLibProps.obj_ids
        }).then(res=>{
          this.$message({
            message: '导入成功',
            type: 'success'
          });
          this.ImportObjLibProps.dialogVisible = false
        }).catch((err)=>{
          this.$message.error('导入失败');
        })
      }else{
        this.$message({
          message: '请先选择需要导入的物体库',
          type: 'warning'
        });
      }

    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          createObjGroup(this.ruleForm).then(res=>{
            this.$notify({
              title: '成功',
              message: '物体组创建成功',
              type: 'success'
            });
            this.innerVisible = false
            this.getObjectList()
            this.ruleForm = {}
          }).catch(err=>{
            console.log(err)
            this.$notify.error({
              title: '错误',
              message: err.error_message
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
