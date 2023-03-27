<template>
  <div id="algorithm">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span> {{$store.getters.language === 'zh'?'查询算法':'Query algorithm'}}</span>
      </div>
      <div>
        <el-form :model="ruleForm" ref="ruleFormsearch" label-width="75 px" class="demo-ruleForm" style="width: 300px">
          <el-form-item :label="$store.getters.language === 'zh'? '算法版本:':'Algorithm version:'" prop="name_version" width="120">
            <el-input v-model="search.name_version"></el-input>
          </el-form-item>
        </el-form>
        <el-button @click="getalgorithms()" type="primary" size="mini"> {{$t('table.search')}} </el-button>
      </div>
    </el-card>
    <!-- 算法列表显示 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{ $t('KPI_management.Algorithm_registration_information') }}</span>
      </div>
      <div>
        <el-button @click="handleDelete()" type="danger" plain size="mini">{{$t('table.delete')}}</el-button>
        <el-button @click="handleEdit()" type="primary" size="mini">{{$t('table.edit')}}</el-button>
        <el-button @click="handleAdd()" type="success" size="mini">{{$t('table.add')}}</el-button>
        <br>
        <br>
        <el-table :data="tableData" border style="width: 100%" @selection-change="handleSelectionChange" :header-cell-style="{ background: '#eef1f6', color: '#606266' }">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column prop="id" :label="$t('KPI_management.AlgorithmID')" width="120">
          </el-table-column>
          <template>
            <el-table-column prop="class_name_cn" v-if="$store.getters.language === 'zh'" :label="$t('KPI_management.AlgorithmType')" width="180">
          </el-table-column>
          <el-table-column prop="class_name" v-else  :label="$t('KPI_management.AlgorithmType')" width="180">
          </el-table-column>
          </template>
          <el-table-column prop="name_version" :label="$t('KPI_management.algoVersion')" width="200">
          </el-table-column>
          <el-table-column :prop="$store.getters.language === 'zh'?'source_cn':'source'" :label="$t('Perception_training.Algorithm_source')" width="150">
          </el-table-column>
          <el-table-column :prop="$store.getters.language === 'zh'?'pub_type_cn':'pub_type'" :label="$t('Perception_training.Publish_type')" width="150">
          </el-table-column>
          <el-table-column prop="executable_file" :label="$t('KPI_management.Executablefile')">
          </el-table-column>
          <el-table-column prop="args_template" :label="$t('KPI_management.DefaultParameters')" width="180">
          </el-table-column>
          <el-table-column prop="desc_str" :label="$t('Perception_training.Description')" width="180"></el-table-column>
          <el-table-column prop="create_time" :label="$t('TableListName.CreateDate')" width="180">
          </el-table-column>
        </el-table>
        <!-- 页码 -->
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[50]" :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper" :total="total">
        </el-pagination>
      </div>
    </el-card>
    <!-- dialog 新建 -->
    <el-dialog :title="$t('Perception_training.addAlgorithm')" :visible.sync="add.dialogVisible" width="650px" :before-close="handleClose" v-if="add.dialogVisible">
      <!-- 表单 -->
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        style="width: 600px">
        <el-form-item :label="$store.getters.language === 'zh'?'算法类型':'Algorithm type'" prop="class_name">
          <el-select v-model="ruleForm.class_name" style="width:480px">
            <el-option v-for="(item,index) in algorithms_enums.class_name.choices" :key="index" :label="$store.getters.language === 'zh'?item.label:item.value" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '算法版本':'Algorithm version'" prop="name_version">
          <el-input v-model="ruleForm.name_version"></el-input>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '发布类型':'Publish type'" prop="pub_type">
          <el-select v-model="ruleForm.pub_type" style="width:480px">
            <el-option v-for="(item,index) in algorithms_enums.pub_type.choices"
              :key="index" :label="$store.getters.language === 'zh'?item.label:item.value"
              :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '可执行文件':'Executable file'" prop="executable_file">
          <el-input v-model="ruleForm.executable_file"></el-input>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '默认参数':'Default parameter'" prop="args_template">
          <el-input v-model="ruleForm.args_template"></el-input>
        </el-form-item>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="closeDialog()">{{$t('table.cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="submitForm('ruleForm')">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
    <!-- 编辑 -->
    <el-dialog :title="$t('Perception_training.editAlgorithm')" :visible.sync="edit.dialogVisible" width="650px" :before-close="handleClose" v-if="edit.dialogVisible">
      <!-- 表单 -->
      <el-form :model="editRuleForm" :rules="rules" ref="editRuleForm" label-width="120px" class="demo-ruleForm"
        style="width: 600px">
        <el-form-item :label="$store.getters.language === 'zh'?'算法类型':'Algorithm type'" prop="class_name">
          <el-select v-model="editRuleForm.class_name" style="width:480px">
            <el-option v-for="(item,index) in algorithms_enums.class_name.choices" :key="index" :label="$store.getters.language === 'zh'?item.label:item.value" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '算法版本':'Algorithm version'" prop="name_version">
          <el-input v-model="editRuleForm.name_version"></el-input>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '发布类型':'Publish type'" prop="pub_type">
          <el-select v-model="editRuleForm.pub_type" style="width:480px">
            <el-option v-for="(item,index) in algorithms_enums.pub_type.choices"
              :key="index" :label="$store.getters.language === 'zh'?item.label:item.value"
              :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '可执行文件':'Executable file'" prop="executable_file">
          <el-input v-model="editRuleForm.executable_file"></el-input>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'? '默认参数':'Default parameter'" prop="args_template">
          <el-input v-model="editRuleForm.args_template"></el-input>
        </el-form-item>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="edit.dialogVisible = false">{{$t('table.cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="editSubmitForm('editRuleForm')">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { algorithms_list ,delete_algorithms_list,add_algorithms_list,edit_algorithms_list} from '@/api/kpi.js'
import { training_algorithms_enums } from '@/api/perception_training'

export default {
  data() {
    return {
      tableData: [

      ],
      currentPage: 1,
      pageSize: 50,
      total: 0,
      multipleSelection:[],
      add:{
        dialogVisible:false,
      },
      edit:{
        dialogVisible:false,
      },
      ruleForm: {
        class_name:'vehicle',
        pub_type:'Base',
      },
      editRuleForm: {
        args_template:"-d {in_path} {out_path}",
        class_name:"vehicle",
        class_name_cn:"车端",
        create_time:"2022-09-14 11:13:25",
        executable_file:"/home/lz/compass_app/App/compass_app",
        id:1,
        pub_type:'',
        name_version:"compass_app_RTX20_v1.2.1"
      },
      search: {
        name_version:''
      },
      rules: {
        class_name: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        pub_type:[
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        name_version: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
        ],
        executable_file: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
        ],
        args_template: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
        ]
      },
      algorithms_enums:{}
    }
  },
  created() {
    // 获取算法注册表
    this.getalgorithms()
    training_algorithms_enums().then(res=>{
      this.algorithms_enums = res
    })
  },
  methods: {
    // 提交表单
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 新建任务
          add_algorithms_list(this.ruleForm).then(res => {
            this.$message({
              message: this.$store.getters.language === 'zh' ? '新建成功' : 'Successfully created',
              type: 'success'
            });
            this.getalgorithms()
            this.closeDialog()
          }).catch(err=>{
            console.log(err.error_message);
            this.$message({
              type: 'error',
              message:this.$store.getters.language === 'en'?err.error_message:err.error_message_cn||err.error_message
            });
          })
        } else {
          return false;
        }
      });
    },
    // 编辑
    editSubmitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          edit_algorithms_list(this.editRuleForm).then(res => {
            this.$message({
              message: this.$store.getters.language === 'zh' ? '编辑成功' : 'Edit Successfully',
              type: 'success'
            });
            this.getalgorithms()
            this.edit.dialogVisible = false
          })
        } else {
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    closeDialog() {
      this.add.dialogVisible = false
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
          this.closeDialog()
        })
        .catch(_ => { });
    },
    handleDelete() {
      let data = JSON.parse(JSON.stringify(this.multipleSelection))

      if (!data.length) {
        this.$message({
          message: this.$store.getters.language === 'zh' ? '请选择删除的选项' : 'Please select the delete option',
          type: 'info'
        });
        return
      }
      let arrnew = data.map((obj, index) => {
        return obj.id;
      }).join(",")

      this.$confirm(this.$store.getters.language === 'zh'?'此操作将永久删除该文件, 是否继续?':'This operation will delete the file permanently. Do you want to continue? ', this.$store.getters.language === 'zh'?'提示':'tips', {
        confirmButtonText: this.$store.getters.language === 'zh'?'确定':'confirm',
        cancelButtonText: this.$store.getters.language === 'zh'?'取消':'cancel',
          type: 'warning'
        }).then(() => {
          delete_algorithms_list({ ids: arrnew }).then(res => {
        this.$message({
            type: 'success',
            message: this.$store.getters.language === 'zh'?'删除成功!':'Delete successfully'
          });
        // 获取算法注册表
        this.getalgorithms()
      })

        }).catch(() => {
          this.$message({
            type: 'info',
             message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
          });
        });
    },

    handleEdit() {
      let data = JSON.parse(JSON.stringify(this.multipleSelection))
      if (data.length!=1) {
        this.$message({
          message: this.$store.getters.language === 'zh' ? '编辑时只能选择一个选项' : 'Only one option can be selected when editing',
          type: 'info'
        });
        return
      }
      this.edit.dialogVisible = true
      this.editRuleForm = JSON.parse(JSON.stringify(this.multipleSelection))[0]
    },
    handleAdd() {
      this.ruleForm = {
        class_name:'vehicle',
        pub_type:'Base',
      }
      this.add.dialogVisible = true
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;

      console.log(this.multipleSelection);
    },
    getalgorithms() {
      algorithms_list({ offset: (this.currentPage - 1) * this.pageSize, limit: this.pageSize ,name_version:(this.search.name_version?this.search.name_version:undefined)}).then(res => {
        this.tableData = res.results
        this.total = res.count
        this.$message({
              message: this.$store.getters.language === 'zh' ? `数据加载成功` : 'Data loaded successfully',
              type: 'success'
            });
      }).catch(err => {
        console.log(err)
      })
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getalgorithms()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getalgorithms()
    },
  }
}
</script>

<style lang="scss">
#algorithm {
  width: 100%;
  height: calc(100vh - 90px);
  box-sizing: border-box;
  padding: 5px;
  overflow: auto;
}
</style>
