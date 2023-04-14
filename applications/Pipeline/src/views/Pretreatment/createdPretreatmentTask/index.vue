<template>
  <div id="createdPretreatment">
    <el-dialog
      :title="$t('sceanrioBank.CreateNewTask')"
      :visible.sync="propsCreatedComputingTask.dialogVisible"
      v-dialogDrag
      width="45%"
      :before-close="handleClose">
      <div>
        <el-tabs v-model="radio" type="card" @tab-click="handleClick">
          <el-tab-pane :label="$store.getters.language === 'zh'?'从系统已有数据中选择':'Select from the existing data in the system'"  name="从系统已有数据中选择">
            <el-form :model="ruleFormTrip" :rules="rules" ref="ruleFormTrip" label-width="100px" class="demo-ruleForm create-condition">
              <el-form-item label="TripID" prop="trip_id">
                <el-select size="mini" v-model="ruleFormTrip.trip_id" @change="selectTrip" :disabled="radio == '从系统已有数据中选择'?false:true" clearable @clear="tripFIleInfo.path_recorder = ''" :placeholder="$t('sceanrioBank.chooseTrip')+ ' ID'">
                  <el-option
                    v-for="(item,index) in trip_list"
                    :key="index"
                    :label="item.trip_id"
                    :value="item.trip_id">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item :label="$store.getters.language === 'zh'?'前处理目录':'Preprocessing directory'" >
                <el-input v-model="tripFIleInfo.path_recorder" size="mini" disabled></el-input>
              </el-form-item>
              <el-form-item :label="$t('sceanrioBank.TargetPath')" prop="targetData">
                <el-input v-model="ruleFormTrip.targetData" size="mini"></el-input>
              </el-form-item>
              <!-- <div style="color:#67C23A;font-size: 12px;padding:0 20px">
                每次用户从trip id文本框中离开时,系统自动显示该Trip已经注册的前处理根目录
              </div> -->
            </el-form>
          </el-tab-pane>
          <el-tab-pane :label="$store.getters.language === 'zh'?'直接指定存储目录':'Directly specify the storage directory'" name="直接指定存储目录">
            <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm create-condition">
              <!-- 源数据目录 -->
              <el-form-item :label="$t('sceanrioBank.RawDataPath')" prop="mateData">
                <el-input v-model="ruleForm.mateData" size="mini" :disabled="radio == '直接指定存储目录'?false:true"></el-input>
              </el-form-item>
              <!-- 目标目录 -->
              <el-form-item :label="$t('sceanrioBank.TargetPath')" prop="targetData">
                <el-input v-model="ruleForm.targetData" size="mini"></el-input>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
        <div style="margin-top:40px">
          <el-button size="mini" type="success" @click="createdNewtask('ruleForm')">{{$t('sceanrioBank.create')}}</el-button>
          <el-button size="mini" @click="propsCreatedComputingTask.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { createPretreatmentTask } from '@/api/Pretreatment' //创建前处理
import { trip_simple_info } from '@/api/scenario'

export default {
  props:{
    propsCreatedComputingTask:{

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

        },
        ruleFormTrip:{
          targetData:'',
        },
        tripFIleInfo:{
          path_recorder:''
        },
        rules: {
          trip_id: [
            { required: true, message: this.$store.getters.language === 'zh'?'请选择tripID':'Please select tripID', trigger: 'change' }
          ],
          // 请输入源数据目录
          mateData: [
              { required: true, message:this.$t('sceanrioBank.RawDataPathMessage'), trigger: 'blur' }
          ],
          // 请输入目标目录
          targetData: [
              { required: true,  message:this.$t('sceanrioBank.TargetPathMessage'), trigger: 'blur' }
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
    this.getTripList()
    console.log(this.lang)
    console.log(this.propsCreatedComputingTask);

  },
  methods:{
    handleClick(tab, event) {
      console.log(tab, event);
    },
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
    selectTrip(){
      this.trip_list.forEach((item,index) => {
        if(item.trip_id == this.ruleFormTrip.trip_id){
          this.tripFIleInfo = item
          this.ruleFormTrip.targetData = item.target_dir_path
        }
      });
    },
    getTripList(){
      trip_simple_info({
        limit:0,
        offset:0,
        data_source_system:'RECORDER'
      }).then(res=>{
        this.trip_list = res.results
      }).catch(err=>{
        console.log(err)
      })
    },
    unique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.trip_id) && res.set(arr.trip_id, 1))
    },
    createdNewtask(formName){
      if(this.radio == '从系统已有数据中选择'){
        this.$refs['ruleFormTrip'].validate((valid) => {
          if (valid) {

            let options = {
              pipeline_name: this.propsCreatedComputingTask.pipeline_name,
              trip_id:this.ruleFormTrip.trip_id,
              src_path:this.tripFIleInfo.path_recorder,
              dest_path:this.ruleFormTrip.targetData
            }
            // 创建前处理任务
            createPretreatmentTask(options).then(res => {
              console.log(res,'创建前处理任务从系统已有数据中选择');
              this.$emit('getCreatedComputingTaskData',true)
                this.$message({
                  message: this.$store.getters.language === 'zh'?'创建成功，请稍后查看':'Created successfully, please check back later',
                  type: 'success'
                });

              // if(res.status_code == 201){
              //   this.$emit('getCreatedComputingTaskData',true)
              //   this.$message({
              //      message: this.$store.getters.language === 'zh'?'创建成功，请稍后查看':'Created successfully, please check back later',
              //     type: 'success'
              //   });
              // } else if (res.status_code == 500) {
              //   this.$message({
              //     message: '未找到ouster文件',
              //     type: 'warning'
              //   });
              // }
            }).catch(err => {
              console.log(err, 'err')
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
      }else{
        this.$refs['ruleForm'].validate((valid) => {
          if (valid) {
            let options = {
              pipeline_name: this.propsCreatedComputingTask.pipeline_name,
              src_path:this.ruleForm.mateData,
              dest_path:this.ruleForm.targetData
            }
            // 创建前处理任务
            createPretreatmentTask(options).then(res => {
              this.$emit('getCreatedComputingTaskData',true)
                this.$message({
                  message: this.$store.getters.language === 'zh'?'创建成功，请稍后查看':'Created successfully, please check back later',
                  type: 'success'
                });

              // if(res.status_code == 201){
              //   this.$emit('getCreatedComputingTaskData',true)
              //   this.$message({
              //      message: this.$store.getters.language === 'zh'?'创建成功，请稍后查看':'Created successfully, please check back later',
              //     type: 'success'
              //   });
              // } else if (res.status_code == 500) {
              //   this.$message({
              //     message: '未找到ouster文件',
              //     type: 'warning'
              //   });
              // }
            }).catch(err => {
              console.log(err, 'err')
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
      }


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
