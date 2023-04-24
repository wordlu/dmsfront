<template>
  <div id="addScene">
      <el-dialog
        v-loading="loading"
        :element-loading-text="$t('aware.longtime')"
        element-loading-spinner="el-icon-loading"
        element-loading-background="rgba(0, 0, 0, 0.8)"
        :title="$t('aware.add_perception_scenario')"
        :visible.sync="addNewSceneProps.dialogVisible"
        width="45%"
        :before-close="handleClose">
        <div>
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
            <el-form-item :label="$t('aware. SourceTripID')">
              <el-input v-model.trim="ruleForm.trip_id" @onkeyup="this.value=this.value.replace(/[^\d\,]/g,'')"></el-input>
            </el-form-item>
            <el-form-item :label="$t('aware.Sourc_scenario_ID')">
              <el-input v-model.trim="ruleForm.scene_id" type="number" @onkeyup="this.value=this.value.replace(/[^\d\,]/g,'')"></el-input>
            </el-form-item>
            <el-form-item :label="$t('aware. frames')">
              <el-input-number v-model.number="ruleForm.frames" :min="1" :step="1" step-strictly :label="$t('aware. frames')"></el-input-number>
            </el-form-item>
            <el-form-item :label="$t('aware. duration')">
              <!-- <el-input v-model.trim="ruleForm.ccc"></el-input> -->
              <div style="margin-bottom:3px">
                <el-input-number v-model="ruleForm.h" :min="1"  label="小时数"></el-input-number>
                <!-- 小时 -->
                {{$t('aware.hours')}}
              </div>
              <div style="margin-bottom:3px">
                <el-input-number v-model="ruleForm.m" :min="1" :max="59"  label="分钟"></el-input-number>
                <!-- 分钟 -->
                {{$t('aware.minutes')}}
              </div>
              <div>
                <el-input-number v-model="ruleForm.s" :min="1" :max="59" label="秒"></el-input-number>
                <!-- 秒 -->
                {{$t('aware.seconds')}}
              </div>
            </el-form-item>
            <el-form-item :label="$t('sceanrioBank.scenarioType')" prop="names"  v-if="$store.getters.language === 'zh'">
              <el-input v-model.trim="ruleForm.names" ref="sceneInput" disabled style="width:420px">
                <el-button slot="append" icon="el-icon-search" @click="selectScene()"></el-button>
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('sceanrioBank.scenarioType')" prop="names"  v-if="$store.getters.language === 'en'">
              <el-input v-model.trim="ruleForm.code_name" ref="sceneInput" disabled style="width:420px" >
                <el-button slot="append" icon="el-icon-search" @click="selectScene()"></el-button>
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('aware.label_content')">
              <el-input v-model.trim="ruleForm.label_content_names" disabled  style="width:420px">
                <el-button slot="append" icon="el-icon-search" @click="selectLabelTags()"></el-button>
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('aware. CatalogOfPerceptualCollections')">
              <el-input v-model.trim="ruleForm.path_perception_set"></el-input>
            </el-form-item>
            <el-form-item :label="$t('aware. ScenarioExportDirectory')">
              <el-input v-model.trim="ruleForm.path_scene_export"></el-input>
            </el-form-item>
            <el-form-item :label="$t('aware. describe')">
              <el-input v-model.trim="ruleForm.desc_str"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitForm('ruleForm')">
                <!-- 立即创建 -->
                {{$t('aware.create')}}
              </el-button>
              <el-button @click="resetForm('ruleForm')">{{$t('aware.cancel  ')}}</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-dialog>
      <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"></sceneTree>
      <labelContentVue :labelContentProps="labelContentProps" @setlabel="setlabel" v-if="labelContentProps.dialogVisible" />
  </div>
</template>

<script>
import { set_purpose , set_algorithm , add_perception_scene , get_label_content } from '@/api/PerceptionSet'
import sceneTree from './senceTree.vue'
import labelContentVue from './labelContent.vue';

export default {
  components:{ sceneTree , labelContentVue },
  props:{
    addNewSceneProps:{
      type:Object
    }
  },
  data() {
    return {
      sceneTreeProps:{
        dialogVisible:false
      },
      labelContentProps:{
        dialogVisible:false
      },
      loading:false,
      ruleForm: {
        names:null
      },
      label_content_list:[

      ],
      rules: {
        isShow:true,
        names: [
          { required: true, message: this.$t('aware.Please_select_scenario'), trigger: 'blur' }
        ],
        trip_id:[{
          validator: function(rule, value, callback) {
            //校验中文的正则：/^[\u4e00-\u9fa5]{0,}$/
            if (/[^\d\,]/g.test(value) == false) {
              callback(new Error("请输入中文"));
            } else {
              //校验通过
              callback();
            }
          },
          trigger: "blur"
        }]
      },
      set_purposeList:[],
      set_algorithmList:[],
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      }
    };
  },
  created(){
    let self = this;
    this.$nextTick(function() {
        document.addEventListener('keydown', function(e) {
            //此处填写你的业务逻辑即可
            if (e.keyCode == 27) {
              e.stopPropagation();
                if(self.loading){
                  self.loading = false
                  self.addNewSceneProps.dialogVisible = false
                  self.$notify.info({
                    title: this.$t('cutIn.news'),
                    message: this.$t('aware.Exited_waiting')
                  });
                }
            }
        });
    });
  },
  mounted(){
    this.$nextTick(()=>{
      set_purpose().then(res=>{
        res.results.forEach((item,index)=>{
          if(item.name == 'train'){
            item.cn_name = '训练'
          }else if(item.name == 'test'){
            item.cn_name = '测试'
          }
        })
        this.set_purposeList = res.results
      })

      get_label_content().then(res=>{
        this.label_content_list = res.results
        this.labelContentProps.label_content_list = res.results
      })

      set_algorithm().then(res=>{
        this.set_algorithmList = res.results
      })
    })
  },
  methods: {
    selectLabelTags(){
      this.labelContentProps.dialogVisible = true
    },
    selectScene(){
      this.sceneTreeProps.dialogVisible = true
    },
    setlabel(arg){
      let names = []
      this.ruleForm.label_content_ids = arg
      for(let i=0;i<this.label_content_list.length;i++){
        for(let j=0;j<arg.length;j++){
          if(this.label_content_list[i].id == arg[j]){
            // names.push(this.label_content_list[i].name)
            names.push(this.$store.getters.language === 'zh'?this.label_content_list[i].name:this.label_content_list[i].code_name)
          }
        }
      }
      this.labelContentProps.label_content_ids = arg
      this.ruleForm.label_content_names = names
    },

    setSceneIds(ids,names,type,code_name){
      this.ruleForm.tags = ids
      this.ruleForm.names = names.toString()
      this.ruleForm.code_name = code_name.toString()

      this.$refs.sceneInput.focus();
      this.$refs.sceneInput.blur();
      this.sceneTreeProps.ids = ids
    },
    selectChanged(){
      this.$forceUpdate()
    },
    getStartandEndTime(date){
      this.ruleForm.starttime = date[0]
      this.ruleForm.endtime = date[1]
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    formatHMStoS(params){
      var h, m, s = 0
      let value = `${params.h == undefined?0:params.h}时${params.m==undefined?0:params.m}分${params.s == undefined?0:params.s}秒`
      if (value.indexOf("时") != -1) {
        h = value.split("时")[0];
        m = value.split("时")[1].split('分')[0];
        s = value.split("时")[1].split('分')[1].split('秒')[0];
      } else if (value.indexOf("时") == -1) {
        if (value.indexOf("分") == -1) {
          h=0
          m=0
          s = value.split('秒')[0];
        } else {
          h=0
          m = value.split('分')[0];
          s = value.split('分')[1].split('秒')[0];
        }
      }
      var ss = h * 60 * 60 + m * 60 + s * 1;
      return ss;
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          if(this.addNewSceneProps.web_task_id){
            this.ruleForm.web_task_id = this.addNewSceneProps.web_task_id
          }
          this.ruleForm.perception_set_id = this.addNewSceneProps.perception_set_id
          this.ruleForm.duration_s = this.formatHMStoS(this.ruleForm)
          this.ruleForm.scene_tree_ids = this.ruleForm.tags
          if(this.ruleForm.scene_id == ''){
            this.ruleForm.scene_id = null
          }
          if(this.ruleForm.trip_id == ''){
            this.ruleForm.trip_id = null
          }
          add_perception_scene(this.ruleForm).then(res=>{
            this.loading = false
            this.$message({
              message: this.$t('aware.Createdsuccessfully'),
              type: 'success'
            });
            this.$emit('reInitList',true)
            this.addNewSceneProps.dialogVisible = false
          }).catch(err=>{
            if(this.loading){
              let error = !err.error_message?err:err.error_message
              this.$notify({
                title: this.$t('cutIn.warning'),
                message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
                // message: error == 'non_field_errors The fields set_name must make a unique set.'?
                // '集合名称重复':error.indexOf('timeout') !==-1?
                // '处理时间过长，自动转换为后台处理':error.indexOf('scene_id with value') !==-1?'场景id输入错误':error.indexOf('trip_id trip_id with value') !==-1?'trip id输入错误':error,
                type: 'warning'
              });
              if(error.indexOf('timeout') !==-1){
                this.addNewSceneProps.dialogVisible = false
              }
              this.loading = false
            }
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.addNewSceneProps.dialogVisible = false
      this.$emit('Destroyframe')
    }
  }
}
</script>

<style lang="scss">
#addScene{
  .el-form-item__label{
    width:150px!important
  }
  .el-form-item__content{
    margin-left: 150px!important;
  }
}

</style>
