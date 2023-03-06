<template>
  <div id="createArameterAdjustmentTask">
    <el-dialog  
      :title="$t('KPI_management.Add_release_of_parameter_adjustment_task')"
      :visible.sync="createTask.dialogVisible"
      width="40%"
      :before-close="handleClose"
      >
      <!-- 表单 -->
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm">
        <el-form-item :label="$store.getters.language === 'zh'?'初始算法名称':'Initial algorithm name'" prop="base_algorithm_id" >
          <el-select v-model="ruleForm.base_algorithm_id" style="width:480px">
            <el-option v-for="item in Algorithms_list_Data" :key="item.id" :label="item.name_version" :value="item.id">  </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'?'测试集':'Test set'" prop="test_dataset_name">
          <el-select v-model="ruleForm.test_dataset_name" style="width:480px">
            <el-option v-for="item in perception_simple_list_Data" :key="item.id" :label="item.set_name" :value="item.id+'-'+item.set_name"></el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item :label="$store.getters.language === 'zh'? '参数地址':'Parameter address'" prop="args_file_path">
          <el-input v-model="ruleForm.args_file_path"></el-input>
        </el-form-item> -->
        <el-form-item :label="$store.getters.language === 'zh'?'显卡数量':'Number of graphics cards'" prop="max_gpu_qty">
          <el-select v-model="ruleForm.max_gpu_qty" style="width:480px">
            <el-option v-for="item in 20" :key="item" :label="item" :value="item">  </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$store.getters.language === 'zh'?'优先级':'Priority'" prop="priority">
          <el-select v-model="ruleForm.priority" style="width:480px">
            <el-option  :label="$store.getters.language === 'zh'?'低':'Low'" value="Low"></el-option>
            <el-option  :label="$store.getters.language === 'zh'?'中':'Medium'" value="Medium"></el-option>
            <el-option  :label="$store.getters.language === 'zh'?'高':'High'" value="High">  </el-option>
          </el-select>
        </el-form-item>

        <el-radio-group v-model="tabPosition" style="margin-bottom: 30px;margin-left:50px" size="mini">
          <el-radio-button label="file">{{ $t('Perception_training.Parameter_file') }}</el-radio-button>
          <el-radio-button label="arg">{{ $t('Perception_training.Parameter_range') }}</el-radio-button>
        </el-radio-group>

        <div v-if="tabPosition == 'file'">
          <el-form-item :label="`${$t('Perception_training.file')}1`" prop="config_file_path1">
            <el-input v-model="ruleForm.config_file_path1"></el-input>
          </el-form-item>

          <el-form-item :label="`${$t('Perception_training.file')}2`" prop="config_file_path2">
            <el-input v-model="ruleForm.config_file_path2"></el-input>
          </el-form-item>
        </div>

        <div v-else style="margin-left:50px">
          <el-button type="success" @click="setParameterProps.dialogVisible = true" size="mini">{{ $t('Perception_training.Parameter_adjustment_setting') }}</el-button>
          <div v-for="(item,index) in argList" :key="index" style="padding: 25px 10px;">
            <span>
              <b>{{$t('Perception_training.file')}}{{ item.config_file_path }}:</b>
            </span>
            <el-table
              :data="item.parameter_list"
              style="width: 100%">
              <el-table-column
                prop="name"
                :label="$t('Perception_training.Parameter_name')"
                width="180">
              </el-table-column>
              <el-table-column
              :label="$t('Perception_training.Parameter_range')">
                <template slot-scope="scope">
                  <span v-if="scope.row.data_type == 'int' || scope.row.data_type == 'float'">
                    {{ scope.row.min }} ， {{ scope.row.max }}
                  </span>
                  <span v-else>
                    {{ scope.row.value }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column
                prop="address"
                :label="$t('Perception_training.Step')">
                <template slot-scope="scope">
                  <span v-if="scope.row.data_type == 'int' || scope.row.data_type == 'float'">
                    {{ scope.row.step }}
                  </span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </el-form>
      <!-- 表单结束 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeDialog()" size="mini">{{$t('table.cancel')}}</el-button>
        <el-button type="primary" size="mini"  @click="submitForm('ruleForm')">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
    <setParameter :setParameterProps="setParameterProps" @setArgList="getArgList" v-if="setParameterProps.dialogVisible" />
  </div>
</template>

<script>
import { addperception_training_tasks , perception_simple_list } from '@/api/perception_training.js'
import { algorithms_list } from '@/api/kpi.js'
import setParameter from './setParameter.vue'
export default {
  components:{
    setParameter
  },
  props:{
    createTask:{
      type:Object
    }
  },
  data(){
    return{
      // 新建任务表单
      ruleForm: {
      },
      //新建任务 规则
      rules: {
        base_algorithm_id: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        test_dataset_name: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        args_file_path: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
        ],
        max_gpu_qty: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        priority: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        config_file_path1:[
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
        ],
        config_file_path2:[
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'blur' }
        ]
      },
      Algorithms_list_Data:[],//算法列表
      perception_simple_list_Data:[],//测试集列表
      tabPosition: 'file',
      setParameterProps:{
        dialogVisible:false,
      },
      argList:[]
    }
  },
  created(){
    this.getAlgorithms_list()
    this.getPerception_simple_list()
  },
  methods:{
    getArgList(list){
      console.log(list,'list')
      this.argList = list
    },
    getAlgorithms_list() {
      algorithms_list({limit:0}).then(res => {
        this.Algorithms_list_Data = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    getPerception_simple_list(){
      perception_simple_list('test').then(res => {
        this.perception_simple_list_Data = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
          this.closeDialog()
        })
        .catch(_ => {});
    },
    closeDialog(){
      this.createTask.dialogVisible = false
    },
    // 提交表单
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addAlgorithm_exec_tasks()
        } else {
          return false;
        }
      });
    },
    addAlgorithm_exec_tasks(){
      let params = {}
      if(this.tabPosition == 'file'){
        params = this.ruleForm
        params.config_file_list=[
          {
            config_file_path:this.ruleForm.config_file_path1
          },
          {
            config_file_path:this.ruleForm.config_file_path2
          }
        ]
      }else{
        params = this.ruleForm
        params.config_file_list = []
        if(this.argList.length == 0){
          this.$confirm(this.$t('Perception_training.You_have_not_filled_in_any_parameters2'), this.$t('KPI_management.Tips'), {
            confirmButtonText: this.$t('KPI_management.confirm'),
            showCancelButton:true,
            type: 'warning'
          })
          return;
        }else{
          for(let key in this.argList){
            params.config_file_list.push(
              this.argList[key]
            )
          }
        }
      }
      addperception_training_tasks(params).then(res => {
        this.$message({
          message: this.$t('KPI_management.createdSuccessfully'),
          type: 'success'
        });
        this.closeDialog()
        this.$emit('getList')
      }).catch(err => {
        let tips =''
        if (this.$store.getters.language =='en') {
          tips = err.error_message
        }else{
          tips = err.error_message_cn
        }
        this.$message({
          message: tips,
          type: 'error'
        });
      })
    }
  }
}
</script>

<style>

</style>