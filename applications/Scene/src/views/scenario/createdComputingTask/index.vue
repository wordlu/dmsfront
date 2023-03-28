<template>
  <div>
    <el-dialog
      :title="$t('sceanrioBank.createNewTask')"
      :visible.sync="propsCreatedComputingTask.dialogVisible"
      v-dialogDrag
      width="45%"
      :before-close="handleClose">
      <div>
        <div>
          <el-radio v-model="radio" label="从系统已有数据中选择" style="margin:15px 0">{{$t('new.forSys')}}</el-radio>
          <el-form :model="ruleFormTrip" :rules="rules" ref="ruleFormTrip" label-width="100px" class="demo-ruleForm create-condition">
            <el-form-item label="TripID" prop="trip_id">
              <el-select size="mini" v-model="ruleFormTrip.trip_id" @change="selectTrip" :disabled="radio == '从系统已有数据中选择'?false:true" clearable @clear="tripFIleInfo.path_preprocess = ''" :placeholder="$t('sceanrioBank.chooseTrip')+ ' ID'">
                <el-option
                  v-for="(item,index) in trip_list"
                  :key="index"
                  :label="item.trip_id"
                  :value="item.trip_id">
                </el-option>
              </el-select>
            </el-form-item>
            <!-- 前处理目录 -->
            <el-form-item :label="$t('new.PreprocessingFile')">
              <el-input v-model="tripFIleInfo.path_preprocess" size="mini" disabled></el-input>
            </el-form-item>
            <!-- <div style="color:#67C23A;font-size: 12px;padding:0 20px">
              每次用户从trip id文本框中离开时,系统自动显示该Trip已经注册的前处理根目录
            </div> -->
          </el-form>
        </div>

        <div>
          <el-radio v-model="radio" label="直接指定存储目录" style="margin:15px 0">{{$t('new.forU')}}</el-radio>

          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm create-condition">
            <!-- 源数据目录 -->
            <el-form-item :label="$t('new.RawDataPath')" prop="source_dir">
              <el-input v-model="ruleForm.source_dir" size="mini" :disabled="radio == '直接指定存储目录'?false:true"></el-input>
            </el-form-item>
          </el-form>
        </div>
        <div style="margin-top:40px">
          <el-button size="mini" type="success" @click="createdNewtask">{{$t('sceanrioBank.create')}}</el-button>
          <el-button size="mini" @click="propsCreatedComputingTask.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { task2data , computing_task , trip_simple_info , smpprocess_create_task } from '@/api/scenario'
import { collection_plan , collection_task ,collection_trip_list } from '@/api/collection'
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
      ruleFormTrip:{

      },
      ruleForm: {

      },
      rules: {
        trip_id: [
          { required: true, message: this.$store.getters.language === 'zh'?'请选择tripID':'Please select tripID', trigger: 'change' }
        ],
        source_dir: [
          { required: true, message: this.$store.getters.language === 'zh'?'请输入源数据目录':'Please enter the source data directory', trigger: 'blur' }
        ]
      },
      tripFIleInfo:{
        path_preprocess:''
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
   this.get_trip_simple_info()
  },
  methods:{
    selectTrip(){
      this.trip_list.forEach((item,index) => {
        if(item.trip_id == this.ruleFormTrip.trip_id){
          this.tripFIleInfo = item
        }
      });
    },
    get_trip_simple_info(){
      trip_simple_info({
      limit:0,
      offset:0,
      data_source_system:'PRE_PROCESS'
    }).then(res=>{
      console.log(res,'resresres')
      this.trip_list = res.results
    }).catch(err=>{
      console.log(err)
    })

    },
    handleClose(done) {
      this.propsCreatedComputingTask.dialogVisible = false
    },
    getTaskId(plan_id){
      collection_task({limit:1000,offset:0,plan_id:plan_id}).then(res=>{
        this.task_id = ''
        this.trip = ''
        this.task_list = res.results

      }).catch(err=>{
        console.log(err)
      })
    },
    getTripId(task_id){
      collection_trip_list({limit:1000,offset:0,task_id:task_id}).then(res=>{
        this.trip_list = this.unique(res.results)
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
    createdNewtask() {
      if(this.radio == '从系统已有数据中选择'){
        this.$refs['ruleFormTrip'].validate((valid) => {
          if (valid) {
            // tripFIleInfo.path_preprocess
            let option ={
              trip_id:this.ruleFormTrip.trip_id,
              source_dir:this.tripFIleInfo.path_preprocess
            }
            smpprocess_create_task(option).then(res=>{
              this.$emit('getCreatedComputingTaskData')
              this.$notify({
                title:  this.$store.getters.language === 'zh'?'成功':'successfully',
                // message: res.message,
                message:this.$store.getters.language === 'zh'?(res.message_cn||res.message):res.message ,
                type: 'success'
              });
            }).catch(err=>{
              this.$notify({
                title: this.$store.getters.language === 'zh'?'警告':'Warning',
                message:this.$store.getters.language === 'zh'?err.error_message_cn:err.error_message ,
                type: 'warning'
              });
            })
          } else {
            return false;
          }
        });
      }else{
        this.$refs['ruleForm'].validate((valid) => {
          if (valid) {
            smpprocess_create_task(this.ruleForm).then(res=>{
              this.$emit('getCreatedComputingTaskData')
            }).catch(err=>{
              this.$notify({
                title: this.$store.getters.language === 'zh'?'警告':'Warning',
                message:this.$store.getters.language === 'zh'?err.error_message_cn:err.error_message ,
                type: 'warning'
              });
            })
          } else {

            return false;
          }
        });
      }
    }
  }
}
</script>

<style>

</style>
