<template>
  <div id="createdPretreatment">
    <el-dialog
      title="新建前处理任务"
      :visible.sync="propsCreatedComputingTask.dialogVisible"
      v-dialogDrag
      width="45%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm create-condition">
            <el-form-item label="源数据目录" prop="mateData">
                <el-input v-model="ruleForm.mateData" size="mini"></el-input>
            </el-form-item>
            <el-form-item label="目标目录" prop="targetData">
                <el-input v-model="ruleForm.targetData" size="mini"></el-input>
            </el-form-item>
        </el-form>
        <div style="margin-top:40px">
          <el-button size="mini" type="success" @click="createdNewtask('ruleForm')">{{$t('sceanrioBank.create')}}</el-button>
          <el-button size="mini" @click="propsCreatedComputingTask.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { createPretreatmentTask } from '@/api/Pretreatment'
export default {
  props:{
    propsCreatedComputingTask:{
      type:Object
    }
  },
  data(){
    return{
        radio:'从系统已有数据中选择',
        plan_list:[],
        task_list:[],
        trip_list:[],
        plan_id:'',
        task_id:'',
        trip:'',
        ruleForm: {
            mateData: '',
            targetData: ''
        },
        rules: {
            mateData: [
                { required: true, message: this.$store.getters.language === 'zh'?'请输入源数据目录':'Please enter the source data directory', trigger: 'blur' }
            ],
            targetData: [
                { required: true, message: this.$store.getters.language === 'zh'?'请输入目标目录':'Please enter the target directory', trigger: 'blur' }
            ],
        }
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{
    lang(newVal){
      console.log(newVal,'newVal')
    }
  },
  created(){
    // collection_plan().then(res=>{
    //   this.plan_list = res.message
    // }).catch(err=>{
    //   console.log(err)
    // })
    console.log(this.lang)
  },
  methods:{
    handleClose(done) {
      this.propsCreatedComputingTask.dialogVisible = false
    },
    getTaskId(plan_id){
      plan2task(plan_id).then(res=>{
        this.task_id = ''
        this.trip = ''
        this.task_list = res.message
      }).catch(err=>{
        console.log(err)
      })
    },
    getTripId(task_id){
      task2data(task_id).then(res=>{
        this.trip_list = this.unique(res.message)
        if(this.trip_list.length !== 0){
          this.trip = this.trip_list[0].trip_id
        }else{
          this.trip = ''
        }
      }).catch(err=>{
        console.log(err)
      })
    },
    unique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.trip_id) && res.set(arr.trip_id, 1))
    },
    createdNewtask(formName){
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let options = {
            src_path:this.ruleForm.mateData,
            dest_path:this.ruleForm.targetData
          }
          createPretreatmentTask(options).then(res=>{
            if(res.status_code == 200){
              this.$emit('getCreatedComputingTaskData',true)
              this.$message({
                 message: this.$store.getters.language === 'zh'?'创建成功，请稍后查看':'Created successfully, please check back later',
                type: 'success'
              });
            }
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });

      // if(this.trip !== ''){
      //   let params = {
      //     trip_id:this.trip,
      //     user_id:1
      //   }
      //   computing_task(params).then(res=>{
      //     this.propsCreatedComputingTask.dialogVisible = false
      //     this.$emit('getCreatedComputingTaskData',1)
      //   }).catch(err=>{
      //     console.log(err)
      //     if(this.lang === 'zh'){
      //       this.$message({
      //         message: err,
      //         type: 'warning'
      //       });
      //     }else{
      //       this.$message({
      //         message: 'The selected data has been processed',
      //         type: 'warning'
      //       });
      //     }
      //   })
      // }else{
      //   this.$message({
      //     message: 'Please Choose the trip ID and then click Create.',
      //     type: 'warning'
      //   });
      // }
    }
  }
}
</script>

<style lang="scss">
#createdPretreatment{
    .create-condition{
        // padding: 15px;
    }
    .Existing-data{
        // display: flex;
    }
}
</style>
