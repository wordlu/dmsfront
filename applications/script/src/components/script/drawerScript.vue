<template>
  <div id="addScript">
    <el-drawer
    :title="DrawerScriptProps.type == 'add'?$t(`script['新增算法']`):$t(`script['编辑算法']`)"
    :visible.sync="DrawerScriptProps.dialogVisible"
    direction="rtl"
    size="600px"
    :before-close="handleClose">
      <div style="padding: 0 15px 30px 15px;">
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`script['算法中文名称']`)" prop="title">
            <el-input v-model.trim="ruleForm.title"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`script['算法英文名称']`)" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`script['算法tag标']`)">
            <tags
              :icons="search.icons" 
              :hasClear="true" 
              @clearTag="clearTag" 
              style="min-height: 34px;width:100%;padding-bottom:2px;margin-bottom:12px;border-bottom:1px solid #dad5d5"/>
              <div class="tagsFromBtn">
                <filterTags
                :showFilterContent="showFilterContent" 
                :oneClearTag="oneClearTag" 
                :icons="search.icons"
                :reAllTags="reAllTags"
                @setAllTags="setAllTags"
                @reFilter="reFilter"
                @setShowFilterContent="setShowFilterContent" />
              </div>
          </el-form-item>
          <el-form-item :label="$t(`script['算法参数']`)">
            <br>
            <div class="script-input script-params"> 
              <div class="script-params-title">
                <span><span style="color: #F56C6C;">*</span> {{$t(`script['输入参数']`)}}</span> 
                <el-button type="primary" size="mini" icon="el-icon-plus" @click="addScriptInput"></el-button>
              </div>
              <div class="script-params-body">
                <el-form-item v-for="(item,index) in ruleForm.inputs" :key="index" :label="`${$t(`script['输入参数']`)} ${index+1}`">
                  <div class="script-params-body-item">
                    <el-input v-model.trim="ruleForm.inputs[index]"></el-input>
                    <el-button type="danger" icon="el-icon-remove-outline" size="mini" @click="deleteScriptInput(index)" style="margin-left: 8px;" plain></el-button>
                  </div>
                  <div class="scriptMessage" style="color: #F56C6C;font-size: 12px;" v-if="scriptRulesInput(item,index)">
                    {{$t(`script['名称仅支持大小写字母、数字及下划线(首位为字母)']`)}}
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="script-output script-params">
              <div class="script-params-title">
                <span><span style="color: #F56C6C;">*</span> {{$t(`script['输出参数']`)}}</span> 
                <el-button type="primary" size="mini" icon="el-icon-plus" @click="addScriptOutput"></el-button>
              </div>
              <div class="script-params-body">
                <el-form-item v-for="(item,index) in ruleForm.outputs" :key="index" :label="`${$t(`script['输入参数']`)} ${index+1}`">
                  <div class="script-params-body-item">
                    <el-input v-model.trim="ruleForm.outputs[index]"></el-input>
                    <el-button type="danger" icon="el-icon-remove-outline" size="mini" @click="deleteScriptOutput(index)" style="margin-left: 8px;" plain></el-button>
                  </div>
                  <div class="scriptMessage" style="color: #F56C6C;font-size: 12px;" v-if="scriptRulesOutput(item,index)">
                    {{$t(`script['名称仅支持大小写字母、数字及下划线(首位为字母)']`)}}
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="script-ego script-params">
              <div class="script-params-title">
                <span>{{$t(`script['算法自身参数']`)}} <i style="color: #F56C6C;">{{$t(`script['非必填']`)}}</i></span>
                <el-button type="primary" size="mini" icon="el-icon-plus" @click="addScriptegoParam"></el-button>
              </div>
              <div class="script-params-body">
                <div v-for="(item,index) in ruleForm.parameter" :key="index" style="margin-bottom: 4px;">
                  <div style="margin-bottom: 4px;">
                    {{$t(`script['参数']`)}} {{ index + 1 }} : <el-button type="danger" icon="el-icon-remove-outline" size="mini" @click="deleteScriptegoParam(index)" style="margin-left: 8px;" plain></el-button>
                  </div>
                  <div class="script-ego-params">
                    <el-input v-model.trim="item.title" :placeholder="`${$t(`script['参数']`)} ${index+1} ${$t(`script['中文名称']`)}`" style="margin-right: 4px;"></el-input>
                    <el-input v-model.trim="item.key" :placeholder="`${$t(`script['参数']`)} ${index+1} ${$t(`script['中文名称']`)}`" style="margin-right: 4px;"></el-input>
                    <el-input v-model.trim="item.value" :placeholder="`${$t(`script['参数']`)} ${index+1} ${$t(`script['值']`)}`"></el-input>
                  </div>
                  <el-input type="textarea" v-model="item.comment" :placeholder="`${$t(`script['参数']`)} ${index+1} ${$t(`common['描述']`)}`"></el-input>
                  <div class="egoMessage" style="color: #F56C6C;font-size: 12px;" v-if="scriptRulesEgo(item,index)">
                    {{$t(`script['名称仅支持大小写字母、数字及下划线(首位为字母)']`)}}
                  </div>
                </div>
              </div>
            </div>
          </el-form-item>
        </el-form>
        <span class="drawer-footer">
          <el-button size="mini" @click="DrawerScriptProps.dialogVisible = false">{{ $t(`script['取消']`) }}</el-button>
          <el-button size="mini" type="primary" @click="submitForm('ruleForm')">{{ DrawerScriptProps.type == 'add'?$t(`common['创建']`):$t(`common['编辑']`)}}{{ $t(`script['算法']`) }} </el-button>
        </span>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import filterTags from '../tags/filterTags.vue';
import tags from '../tags/tags.vue';
import { func_custom_script , get_func_custom_script } from '@/api/script'
export default {
  components:{
    filterTags , tags
  },
  props:{
    DrawerScriptProps:Object,
    iconsall:Array
  },
  data() {
    var checktags = (rule, value, callback) => {
      if (value.length == 0) {
        return callback(new Error(`tags ${this.$t(`script['不能为空']`)}`));
      }else {
        return callback()
      }
    };
    let validateInput = (rule, value, callback) => {
      if(!value){
        callback(new Error(this.$t(`script['请输入算法英文名称']`)));
      }else if (!this.checkSpecialKey(value)) {
        callback(new Error(this.$t(`script['名称仅支持大小写字母、数字及下划线(首位为字母)']`)));
      } else {
        callback();
      }
    };
    return {
      ruleForm: {
        name: '',
        title:'',
        tags:[],
        inputs:[''],
        outputs:[''],
        parameter:[
          {
            key: "",
            title: "",
            value: "",
            comment: ""
          }
        ]
      },
      rules: {
        name: [
          { required: true, validator:validateInput, trigger: 'blur' }
        ],
        title: [
          { required: true, message: this.$t(`script['请输入中文名称']`), trigger: 'blur' }
        ],
        tags: [
          { required: true, validator:checktags, trigger: 'blur' }
        ]
      },
      search:{
        input:'',
        icons:[]
      },
      reAllTags:0,
      oneClearTag:{},
      addTagsInnerVisible:false,
      addConnectorInnerVisible:false,
      iconsall:[],
      showFilterContent:false
    };
  },
  watch:{
    search:{
      handler(newVal){
        let tags = []
        newVal.icons.forEach(item => {
          tags.push(item.id)
        });
        this.ruleForm.tags = tags
      },
      deep: true
    }
  },
  created(){
    if(this.DrawerScriptProps.row){
      let row = this.DrawerScriptProps.row
      this.ruleForm.name = row.name
      this.ruleForm.title = row.title
      this.ruleForm.inputs = row.inputs
      this.ruleForm.outputs = row.outputs
      this.ruleForm.tags = row.tags
      this.ruleForm.id = row.id

      for(let i=0;i<this.iconsall.length;i++){
        for(let j=0;j<this.ruleForm.tags.length;j++){
          if(this.iconsall[i].id == this.ruleForm.tags[j]){
            let iconInfo = JSON.parse(JSON.stringify(this.iconsall[i]))
            iconInfo.hasItem = true
            this.search.icons.push(iconInfo)
          }
        }
      }

      get_func_custom_script({id:row.id}).then(res=>{
        this.ruleForm.parameter = res.data.attributes.parameter
      })
    }
  },
  methods: {
    scriptRulesInput(item,index){
      if(this.ruleForm.inputs[index]){
        let specialKey = this.ruleForm.inputs[index].replace(/^[a-z]([_a-z0-9]{0,30})$/g,'');
        return specialKey;
      }else{
        return false
      }
    },
    scriptRulesOutput(item,index){
      if(this.ruleForm.outputs[index]){
        let specialKey = this.ruleForm.outputs[index].replace(/^[a-z]([_a-z0-9]{0,30})$/g,'');
        return specialKey;
      }else{
        return false
      }
    },
    scriptRulesEgo(item,index){
      if(this.ruleForm.parameter[index]){
        let specialKey = this.ruleForm.parameter[index].key.replace(/^[a-z]([_a-z0-9]{0,30})$/g,'');
        return specialKey;
      }else{
        return false
      }
    },
    checkSpecialKey(str) {
      let specialKey = !str.replace(/^[a-z]([_a-z0-9]{0,30})$/g,'');
      return specialKey;
    },
    addScriptInput(){
      this.ruleForm.inputs.push('')
    },
    deleteScriptInput(index){
      if(this.ruleForm.inputs.length == 1){
        this.$notify({
          title: this.$t(`common['警告']`),
          message: this.$t(`script['最少填写一个输入参数']`),
          type: 'warning'
        });
      }else{
        this.ruleForm.inputs.splice(index, 1);
      }
    },
    addScriptOutput(){
      this.ruleForm.outputs.push('')
    },
    deleteScriptOutput(index){
      if(this.ruleForm.outputs.length == 1){
        this.$notify({
          title: this.$t(`common['警告']`),
          message: this.$t(`script['最少填写一个输出参数']`),
          type: 'warning'
        });
      }else{
        this.ruleForm.outputs.splice(index, 1);
      }
    },
    addScriptegoParam(){
      this.ruleForm.parameter.push({
        key: "",
        title: "",
        value: "",
        comment: ""
      })
    },
    deleteScriptegoParam(index){
      this.ruleForm.parameter.splice(index, 1);
    },
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`)+'？',i18n.global.t(`common['系统提示']`), {
            confirmButtonText: i18n.global.t(`common['确定']`),
            cancelButtonText: i18n.global.t(`common['取消']`),
            type: 'warning'
        })
        .then(_ => {
          done();
          this.DrawerScriptProps.dialogVisible = false
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let ruleForm = JSON.parse(JSON.stringify(this.ruleForm))
          
          // 检查输入参数是否填写
          if(ruleForm.inputs.length == 1 && ruleForm.inputs[0] == ''){
            this.$notify({
              title: this.$t(`common['警告']`),
              message: this.$t(`script['最少填写一个输入参数']`),
              type: 'warning'
            });
            return;
          }
          for(let i=0;i<ruleForm.inputs.length;i++){
            if(ruleForm.inputs[i] == ''){
              this.$notify({
                title: this.$t(`common['警告']`),
                message: this.$t(`script['请完善输入参数']`),
                type: 'warning'
              });
              return;
            }
            let rule = this.scriptRulesInput('',i)

            if(rule){
              this.$notify({
                title: this.$t(`common['警告']`),
                message: `${this.$t(`script['输入参数']`)} ${i+1} ${this.$t(`script['命名规范有误']`)}`,
                type: 'warning'
              });
              return;
            }

          }

          // 检查输出参数是否填写
          if(ruleForm.outputs.length == 1 && ruleForm.outputs[0] == ''){
            this.$notify({
              title: this.$t(`common['警告']`),
              message: this.$t(`script['最少填写一个输入参数']`),
              type: 'warning'
            });
            return;
          }
          for(let i=0;i<ruleForm.outputs.length;i++){
            if(ruleForm.outputs[i] == ''){
              this.$notify({
                title: this.$t(`common['警告']`),
                message: this.$t(`script['请完善输出参数']`),
                type: 'warning'
              });
              return;
            }

            let rule = this.scriptRulesOutput('',i)

            if(rule){
              this.$notify({
                title: this.$t(`common['警告']`),
                message: `${this.$t(`common['输出参数']`)} ${i+1} ${this.$t(`common['命名规范有误']`)}`,
                type: 'warning'
              });
              return;
            }
          }

          // 检查算法自身参数
          for(let i=0;i<ruleForm.parameter.length;i++){
            if(ruleForm.parameter[i].key == '' && 
              ruleForm.parameter[i].title == '' && 
              ruleForm.parameter[i].value == '' && 
              ruleForm.parameter[i].value == ''){
              ruleForm.parameter.splice(i,1)
            }else if(ruleForm.parameter[i].key !== '' && 
              ruleForm.parameter[i].title !== '' && 
              ruleForm.parameter[i].value !== '' && 
              ruleForm.parameter[i].value !== ''){
                let rule = this.scriptRulesEgo('',i)
                if(rule){
                  this.$notify({
                    title: this.$t(`common['警告']`),
                    message: `${this.$t(`script['自身参数']`)} ${i+1} ${this.$t(`script['命名规范有误']`)}`,
                    type: 'warning'
                  });
                  return;
                }
            }else{
              this.$notify({
                title: this.$t(`common['警告']`),
                message: `${this.$t(`script['请完善自身参数']`)}` + (i+1),
                type: 'warning'
              });
              return;
            }
          }
          if(this.DrawerScriptProps.type == 'add'){
            ruleForm.project = this.$route.params.id
          }else{
            ruleForm.id = this.ruleForm.id
          }
          
          func_custom_script(ruleForm,this.DrawerScriptProps.type == 'add'?'POST':'PATCH').then(res=>{
            this.$emit('closeDrawerScript')
            this.$notify({
              title: this.$t(`common['成功']`),
              message: `${this.$t(`common['算法']`)} ${ruleForm.name} ${this.DrawerScriptProps.type == 'add'?this.$t(`common['创建']`):this.$t(`common['修改']`)}${this.$t(`common['成功']`)}`,
              type: 'success'
            });
          })
        } else {
          return false;
        }
      });
    },
    reFilter(){
      this.search.icons = []
    },
    setShowFilterContent(bool){
      this.showFilterContent = bool
    },
    setAllTags(tags){
      this.iconsall = tags
    },
    clearTag(item){
      this.oneClearTag = {}
      this.oneClearTag = item
    },
    openAddtags(){
      const h = this.$createElement;
      contactMessageBox(h, (err) => console.log(err))
    },
  }
}
</script>

<style lang="scss">
#addScript{
  .tagsFromBtn{
    display: flex;
  }

  .scriptMessage{
    position: absolute;
    top: 80%;
    left: 0px;
  }

  .egoMessage{

  }
  .script-params{
    color: #8D91A5;
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    &-title{
      border-bottom: 1px solid #dad5d5;
      display: flex;
      justify-content: space-between;
      padding: 2px 0;
    }
    &-body{
      padding: 8px 0;
    }
    .script-ego-params{
      display: flex;
      margin-bottom: 6px;
    }
  }

  .script-params-body-item{
    display: flex;
  }

  .el-dialog__body{
    .el-button--primary{
      color:#FF7900;
      border-color: #FF7900;
      background: #ffffff;
    }
    .el-button--primary:hover{
      background-color: rgba($color: #FF7900, $alpha: .1);
    }
  }

  .el-drawer__header{
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    color: #313235;
  }

  .script-params-title{
    .el-button--primary{
      color:#FF7900;
      border-color: #FF7900;
      background: #ffffff;
    }
  }
  
  .el-dialog__title{
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    color: #313235;
  }
  .el-form-item__label{
    color: #8D91A5;
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
  }

  .el-radio__input.is-checked .el-radio__inner{
    border-color: #884DFF;
    background: #884DFF;
  }
  .el-radio__input.is-checked+.el-radio__label{
    color:#2D2F39
  }
  .drawer-footer{
    width: 100%;
    display: flex;
    justify-content: center;
    .el-button--primary{
      background-color:#FF7900;
      border-color: #FF7900;
    }
  }
  .el-dialog{
    border-radius: 12px;
  }
}
</style>