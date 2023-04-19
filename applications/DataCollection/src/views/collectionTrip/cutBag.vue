<template>
  <div id="cutBag">
    <el-dialog
      :title="$t('new.Manually_specify_period_to_cut_bag')"
      :visible.sync="cutBagProps.dialogVisible"
      width="50%"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm" size="mini">
          <!-- 地址 -->
          <div>
            <div class="radio_item">
              <el-radio v-model="radio1" label="1">{{$t('new.Default_address')}}:</el-radio>
              <b>{{target_path}}</b>
            </div>
            <div class="radio_item">
              <el-radio v-model="radio1" label="2">{{$t('new.User_specified_address')}}:</el-radio> <el-input size="mini" :disabled="isDefault" v-model.trim="input"></el-input>
            </div>
          </div>
          <!-- 场景组名称 -->
          <el-form-item :label="$t('new.Scenario_group_name')" prop="scene_group_name">
            <el-input v-model="ruleForm.scene_group_name"></el-input>
          </el-form-item>

          <div style="margin-bottom:10px">
            <el-checkbox-group v-model="checkList">
              <el-checkbox label="1" style="padding:7px 0">
                {{$t('new.Cut_bag_every')}}
                <el-input-number
                  v-model="ruleForm.split_gap"
                  @change="handleChange"
                  :min="1"
                  size="mini"
                  @blur=" (e, name) => {blurNumber(e, 'split_gap'); } "></el-input-number> {{$t('new.seconds_in_a_scenario')}}
              </el-checkbox>
              <br>
              <el-checkbox label="2" style="padding:7px 0">
                {{$t('new.Register_to_the_perception_set')}}: <el-input v-model.trim="ruleForm.perception_set_name" size="mini" style="width:200px"></el-input>
              </el-checkbox>
              <br/>
              <el-checkbox label="3" style="padding:7px 0">
                {{$t('new.Register_to_the_labelling_platform')}}: <el-input v-model="labelContentProps.label_names" style="width:200px" size="mini" :disabled="true"></el-input>
                <el-button type="primary" @click="openLabelContent" size="mini" plain>{{$t('new.choose')}}</el-button>
              </el-checkbox>
            </el-checkbox-group>
          </div>

          <div class="radioBox">
            <el-radio v-model="radio2" label="1" style="display:flex">
              <el-form-item :label="$t('new.Source_file_address')" required>
                <el-input v-model="ruleForm.tagging_file_path" style="width:400px"></el-input>
              </el-form-item>
            </el-radio>
          </div>

          <div class="radioBox">
            <el-radio v-model="radio2" label="2" style="display:flex;">
              <el-form-item :label="$t('new.Scenario_period')" required>
                <el-input
                  type="textarea"
                  :rows="6"
                  style="width:400px"
                  :placeholder="textareaPlaceholder"
                  v-model="textarea">
                </el-input>
              </el-form-item>
            </el-radio>
          </div>

          <div style="padding:10px 20px;line-height: 25px;margin-bottom:15px">
            <!-- <b>
              注：您可以指定亮道 TaggingTool输出的 CSV或 JSON 文件地址。<br>
              &ensp;&ensp;&ensp;&ensp;也可以直接在文本框中录入场景时间段。<br>
              &ensp;&ensp;&ensp;&ensp;您在页面手动录入的场景时间段，默认场景类型一律为“用户指定的片段”
            </b> -->
            <b>
              {{$t('trip.CutBagNotes')}}
            </b>
          </div>

          <el-form-item>
            <el-button @click="cutBagProps.dialogVisible = false">{{$t('new.Cancel')}}</el-button>
            <el-button type="primary" @click="submitForm('ruleForm')">{{$t('trip.Submit')}}</el-button>
          </el-form-item>

        </el-form>
      </span>
    </el-dialog>
    <labelContent :labelContentProps="labelContentProps" @setlabel="setlabel" v-if="labelContentProps.dialogVisible" />
  </div>
</template>

<script>
import labelContent from './labelContent.vue'
import { export_split_scene_data , get_trip_target_path } from '@/api/trip'
export default {
  components:{
    labelContent
  },
  props:{
    cutBagProps:Object
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch:{
    lang(newVal){

    },
    radio1(newVal){
      if(newVal == '1'){
        this.isDefault=true
      }else{
        this.isDefault=false
      }
    }
  },
  data(){
    return{
      textareaPlaceholder:`begin_time	end_time
16:25:15	        17:33:25
17:33:35	        18:33:35`,
      textarea:'',
      checkList:[],
      num:0,
      radio1:'1',
      radio2:'1',
      ruleForm: {
        scene_group_name: null,
        export_path:null,
        split_gap:1,
        tagging_file_path:null,
        scene_time_slot:null,
        trip_id:null,
        mark_tags:[],
        perception_set_name:null
      },
      labelContentProps:{
        dialogVisible:false
      },
      rules: {
        scene_group_name: [
          { required: true, message: this.$t('new.Please_enter_a_scene_group_name'), trigger: 'blur' },
          { min: 3, max: 128, message: this.$t('new.charactersLength3'), trigger: 'blur' }
        ]
      },
      input:'',
      isDefault:true,
      checked:false,
      target_path:''
    }
  },
  created(){
    get_trip_target_path(this.cutBagProps.trip_id).then(res=>{
      console.log(res,'res')
      this.target_path = res.target_path
    })
  },
  methods:{
    blurNumber(e, name) {
      if (!e.target.value) {
        this.ruleForm[name] = 1;
      }
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let ruleForm = JSON.parse(JSON.stringify(this.ruleForm))
          console.log(ruleForm,'ruleForm')
          //用户指定地址校验
          if(this.radio1 == '1'){
            ruleForm.export_path = this.target_path
          }else{
            if(this.input == '' || this.input == null){
              this.$message({
                message: this.$t('new.Please_fill_in_the_file_address'),
                type: 'warning'
              });
              return;
            }else{
              ruleForm.export_path = this.input
            }
          }
          //时间段校验
          if(!this.checkList.some(ele => ele === '1')){
            delete ruleForm.split_gap
          }
          //感知集合名称校验
          if(!this.checkList.some(ele => ele === '2')){
            delete ruleForm.perception_set_name
          }else{
            if(ruleForm.perception_set_name == '' || ruleForm.perception_set_name == null || ruleForm.perception_set_name == undefined){
              this.$message({
                message: this.$t('new.Please_fill_in_the_perceptual_collection_name'),
                type: 'warning'
              });
              return;
            }
          }
          //标注平台校验
          if(!this.checkList.some(ele => ele === '3')){
            delete ruleForm.mark_tags
          }else{
            if(ruleForm.mark_tags.length == 0){
              this.$message({
                message: this.$t('new.Please_select_labelling_platform'),
                type: 'warning'
              });
              return;
            }
          }
          //源文件地址校验
          if(this.radio2 == '1'){
            if(ruleForm.tagging_file_path == null){
              this.$message({
                message: this.$t('new.Please_fill_in_the_file_address'),
                type: 'warning'
              });
              return;
            }
            delete ruleForm.scene_time_slot
          }else{
            this.setTextArea()
            ruleForm.scene_time_slot = this.matrix
            delete ruleForm.tagging_file_path
          }
          ruleForm.trip_id = this.cutBagProps.trip_id
          // 翻译待定
          export_split_scene_data(ruleForm).then(res=>{
            this.$message({
              message: this.$t('new.Createdsuccessfully'),
              type: 'success'
            });
            this.cutBagProps.dialogVisible = false
          }).catch(err=>{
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
    },
    setTextArea(){
      let str = this.textarea.replace(/\s+/g, ',')
      let arr = str.split(',')
      let is_even = ((arr.length%2)===0)?true:false;
      this.matrix = []
      if(!is_even){
        this.$message({
          message: this.$t('new.Format_error2'),
          type: 'warning'
        });
        return;
      }
      for(let i=0;i<(arr.length / 2);i++){
        if(i>0){
          let start = []
          arr[(i+i)].split(':').forEach(item => {
            start.push(item.replace(/\b(0+)/gi,""))
          });
          let end = []
          arr[(i+i+1)].split(':').forEach(item => {
            end.push(item.replace(/\b(0+)/gi,""))
          });
          start = start.filter(i=>i && i.trim())
          end = end.filter(i=>i && i.trim())
          console.log(start,end)
          if(isNaN(eval(start.join("+"))) || isNaN(eval(end.join("+")))){
            this.$message({
              message: this.$t('new.Format_error'),
              type: 'warning'
            });
            return;
          }
          this.matrix.push({
            begin:arr[(i+i)],
            end:arr[(i+i+1)]
          })
        }
      }
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    handleChange(value) {

    },
    handleClose(){
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          this.cutBagProps.dialogVisible = false
        })
        .catch(_ => {});
    },
    openLabelContent(){
      this.labelContentProps.dialogVisible = true
    },
    setlabel(e,l){
      this.labelContentProps.label_content_ids = e;
      this.labelContentProps.label_names = l.toString()
      let mark_tags = []
      e.forEach((item,index)=>{
        mark_tags.push({
          id:item,
          name:l[index]
        })
      })
      console.log(mark_tags,'mark_tags')
      this.ruleForm.mark_tags = mark_tags
    }
  }
}
</script>

<style lang="scss">
#cutBag{
  width: 100%;
  .radio_item{
    padding: 10px 0;
    display: flex;
    align-items: center;
  }
  // .el-radio{
  //   width: 150px;
  // }
  .radioBox{
    display: flex;
    width: 100%;
    .el-radio{
      margin-right:5px;
    }
    .el-radio__input{
      margin-top: 6px;
    }
  }
  // .el-radio__label{
  //   display: none;
  // }
  .el-form-item__label{
    width: 150px!important;
  }
  .el-form-item__content{
    margin-left: 150px!important;
  }
}
</style>
