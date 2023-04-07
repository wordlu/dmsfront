<template>
  <div>
    <el-dialog
      title="场景-文件配对"
      top="50px"
      :visible.sync="SetScenarioFileMatchingData.dialogVisible"
      width="45%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="采集任务" prop="task">
            <el-select v-model="ruleForm.task" placeholder="请选择采集任务" size="mini">
              <el-option v-for="(item,index) in task_list" :key="index" :label="item.task_desc" :value="item.trip_id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="场景类" prop="scenairosKey">
            <el-select v-model="ruleForm.scenairosKey" placeholder="请选择场景类" size="mini" @change="getTopicValue()">
              <el-option v-for="(item,index) in tocpic_key" :key="index" :label="item.scenariotopic_keylabel" :value="item.scenariotopic_key"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="场景" prop="scenairosValue">
            <el-select v-model="ruleForm.scenairosValue" placeholder="请选择场景" size="mini">
              <el-option v-for="(item,index) in tocpic_value" :key="index" :label="item.scenariotopic_valuelabel" :value="item.scenariotopic_value"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')" size="mini">提交</el-button>
            </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { collection_task_search , scenariotopic_key_label , scenariotopic_value_label } from '@/api/documentRetrieval'
export default {
  props:{
    SetScenarioFileMatchingData:{
      type:Object
    }
  },
  data(){
    return{
      task_list:[],
      tocpic_key:[],
      tocpic_value:[],
      ruleForm: {
        task: '',
        scenairosKey:'',
        scenairosValue:''
      },
      date:new Date(),
      rules: {
        task: [
          { required: true, message: '请选择采集任务', trigger: 'change' }
        ],
        scenairosKey: [
          { required: true, message: '请选择场景类', trigger: 'change' }
        ],
        scenairosValue: [
          { required: true, message: '请选择场景', trigger: 'change' }
        ],
      }
    }
  },
  created(){
    let params = {
      pair:0,
      is_finished:1
    }
    collection_task_search(params).then(res=>{
      console.log(res)
      this.task_list = res.message
    }).catch(err=>{
      console.log(err)
    })
    scenariotopic_key_label().then(res=>{
      this.tocpic_key = res.message
    }).catch(err=>{
      console.log(err)
    })
  },
  mounted(){

  },
  methods:{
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
          let date=new Date(this.date);
          let year=date.getFullYear();
          let month= date.getMonth()+1<10 ? "0"+(date.getMonth()+1) : date.getMonth()+1;
          let day=date.getDate()<10 ? "0"+date.getDate() : date.getDate();
          let hours=date.getHours()<10 ? "0"+date.getHours() : date.getHours();
          let minutes=date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
          let seconds=date.getSeconds()<10 ? "0"+date.getSeconds() : date.getSeconds();
          let scenario_committime = year+"-"+month+"-"+day+" "+hours+":"+minutes+":"+seconds;
          let data ={
            scenario:{
              trip:ruleForm.task,
              scenariotopic_key:this.ruleForm.scenairosKey,
              scenariotopic_value:this.ruleForm.scenairosValue,
              scenario_comment:"场景文件路径配对",
              scenario_committime:scenario_committime,
              scenario_committer:sessionStorage.getItem('corporation')
            },
            data_location:1,
            data:SetScenarioFileMatchingData.data
          }
          this.$axios.post('/api.liangdao.com/metadata/add_scenario2file',data).then(res=>{
            console.log(res)
          }).catch(err=>{
            this.$message.error(err);
          })
        } else {
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    getTopicValue(){
      scenariotopic_value_label(this.ruleForm.scenairosKey).then(res=>{
        this.tocpic_value = res.message
      }).catch(err=>{
        console.log(err)
      })
    }
  }
}
</script>
