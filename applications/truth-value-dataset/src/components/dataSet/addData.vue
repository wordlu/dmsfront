<template>
  <div id="addData">
    <el-dialog
      v-dialogDrag
      :title="$t(`dataSet['新增数据集']`)"
      v-loading="loading"
      :visible.sync="addDataProps.dialogVisible"
      width="480px"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`dataSet['数据集名称']`)" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`dataSet['数据位置']`)" prop="prefix">
            <el-input ref="input" v-model="ruleForm.prefix" @focus="getPrefix" @blur="setPrefix"></el-input>
          </el-form-item>
          <!-- 新增备注 -->
          <el-form-item :label="$t(`dataSet['备注']`)">
            <el-input
              type="textarea"
              :rows="2"
              :placeholder="$t(`dataSet['请填写备注']`)"
              v-model="ruleForm.description">
            </el-input>
          </el-form-item>
          <!-- 新增trip相关标签的筛选 -->
          <el-form-item :label="$t(`dataSet['数据集tag标']`)" prop="tagsTrip">
            <tags :icons="searchTrip.icons" :hasClear="true" @clearTag="clearTagTrip" style="min-height: 34px;width:100%;padding-bottom:2px;margin-bottom:12px;border-bottom:1px solid #dad5d5"/>
            <div class="tagsFromBtn">
              <filterTags 
              :showFilterContent="showFilterContentTrip" 
              :oneClearTag="oneClearTagTrip" 
              :icons="searchTrip.icons"
              :reAllTags="reAllTagsTrip"
              :categoryStr="'真值系统'"
              @setAllTags="setAllTagsTrip"
              @reFilter="reFilterTrip"
              @setShowFilterContent="setShowFilterContentTrip" />
              <el-button type="primary" @click="openAddtags" icon="el-icon-plus" style="margin-left:10px" size="mini" plain>{{$t(`dataSet['新增标签']`)}}</el-button>
            </div>
          </el-form-item>
        </el-form>
        <fileManager @setPath="getPath" :fileManagerProps="fileManagerProps" v-if="fileManagerProps.dialogVisible" />
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="addDataProps.dialogVisible = false">{{$t(`common['取消']`)}}</el-button>
        <el-button size="mini" type="primary" @click="submitForm('ruleForm')">{{$t(`common['立即创建']`)}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import addTagsVue from '../tags/addTags.vue';
import addTripTags from '../tags/addTripTags.vue';
import filterTags from '../tags/filterTags.vue';
import tags from '../tags/tags.vue';
import addConnector from './addConnector.vue';
import fileManager from '@/components/fileManager/fileManager.vue';
import { contactMessageBox } from "@/utils/messageBox";
import { func_reg_dataset , func_reg_dataset_post, func_gts_dataset_post } from '@/api/dataset'

export default {
  components:{
    filterTags , tags , addTagsVue , addConnector , fileManager, addTripTags
  },
  props:{
    addDataProps:Object
  },
  data() {
    var validatePrefix = (rule, value, callback) => {
      if (value === '') {
        callback(new Error(this.$t(`dataSet['请选择数据地址']`)));
      }
      if (this.connectorObj.connecttype=='本地' && value === this.connectorObj.params.path) {
        callback(new Error(this.$t(`dataSet['请选择基于连接器的数据地址']`)));
      } else {
        callback();
      }
    };
    return {
      activeTab:1,
      dataassts:[],
      dataasst:null,
      imgCodeUrl:'http://ca.dms.10.86.46.254.nip.io/icon/default/连接器.svg',
      fileManagerProps:{
        dialogVisible:false,
        path:''
      },
      reAllTags:0,
      oneClearTag:{},
      // search:{
      //   input:'',
      //   icons:[]
      // },
      addTagsInnerVisible:false,
      addConnectorInnerVisible:false,
      iconsall:[],
      customIconsall:[],
      showFilterContent:false,
      // 新增trip相关标签的筛选
      reAllTagsTrip:0,
      oneClearTagTrip:{},
      searchTrip:{
        input:'',
        icons:[]
      },
      addTagsInnerVisibleTrip:false,
      addConnectorInnerVisibleTrip:false,
      iconsallTrip:[],
      showFilterContentTrip:false,

      loading: true,
      ruleForm: {
        name: '',
        connector: 'label-data-connector',
        tag_id: '',
        tagsTrip:[],
        prefix: '',
        description:'',
      },
      rules: {
        name: [
          { required: true, message: this.$t(`dataSet['请输入数据集名称']`), trigger: 'blur' }
        ],
        prefix: [
          { required: true, message: this.$t(`dataSet['请选择数据位置']`), trigger: 'blur' },
        ],
        tagsTrip:[
          { type: 'array', required: true, message: this.$t(`dataSet['请选择一个标签']`) }
        ]
      },
      connectorconfigs:[],
      connectors:[],
      activeConnectorCategory:'',
      connectorObj:null,
      activeConnectorConnecttype:''
    };
  },
  watch:{
    // 'search.icons': {
    //   handler(newVal){
    //     if (newVal && newVal.length > 0) {
    //       this.$refs.ruleForm.clearValidate(['tags']);
    //     }
    //     this.ruleForm.tags = []
    //     for(let i=0;i<newVal.length;i++){
    //       this.ruleForm.tags.push(newVal[i].id)
    //     }
    //   },
    //   deep: true
    // },
    'searchTrip.icons': {
      handler(newVal){
        if (newVal && newVal.length > 0) {
          this.$refs.ruleForm.clearValidate(['tagsTrip']);
        }
        this.ruleForm.tagsTrip = []
        for(let i=0;i<newVal.length;i++){
          this.ruleForm.tagsTrip.push(newVal[i].id)
        }
      },
      deep: true
    },
    'ruleForm.prefix': {
      handler(newVal){
        if (newVal && newVal !== "") {
          this.$refs.ruleForm.clearValidate(['prefix']);
        }
      },
      deep: true
    }
  },
  created(){
    this.getConnectorConfig()
  },
  methods:{
    getPath(path){
      this.ruleForm.prefix = path;
      this.$refs.input.blur();
    },
    getPrefix(){
      this.fileManagerProps.dialogVisible = true;
      this.fileManagerProps.path = "/";
      this.fileManagerProps.connector = "label-data-connector";
    },
    setPrefix(){
      
    },
    getConnectorConfig(){
      this.activeConnectorCategory = "对象存储"
      // this.changeActiveConnectorCategory()
      this.loading = false;
    },
    filterConnectors(configCategory){
      let connectors = []
      for(let k=0;k<this.connectors.length;k++){
        if(configCategory == this.connectors[k].category) {
          connectors.push(this.connectors[k])
        }
      }
      return connectors;
    },
    // changeActiveConnectorCategory(){
    //   this.ruleForm.connector = "LDaefa11e0"
    //   this.connectorObj = {
    //     "name": "label-data-connector",
    //     "category": "对象存储",
    //     "connecttype": "s3",
    //     "params": {
    //         "host": "http://10.86.14.206:80",
    //         "accesskey": "ld_wj_minio",
    //         "secretkey": "3QTTobaNZ9T6jOvCZ05wSTb1SC5dFLjJ",
    //         "bucketname": "datasets",
    //         "region": null
    //     }
    //   }
    // },
    // changeConnector(){
    //   for(let i=0;i<this.connectorconfigs.length;i++){
    //     if(this.connectorconfigs[i].category == this.activeConnectorCategory){
    //       for(let j=0;j<this.connectorconfigs[i].connectors.length;j++){
    //         if(this.connectorconfigs[i].connectors[j].id == this.ruleForm.connector){
    //           this.ruleForm.prefix = this.connectorconfigs[i].connectors[j].params.path
    //           this.connectorObj = this.connectorconfigs[i].connectors[j]
    //         }
    //       }
    //     }
    //   }
    // },
    handleClose(){
      this.$confirm(this.$t(`common['确认关闭']`),'',{
        confirmButtonText:this.$t(`common['确认']`),
        cancelButtonText:this.$t(`common['取消']`),
      })
        .then(_ => {
          this.addDataProps.dialogVisible = false
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.ruleForm.prefix = this.ruleForm.prefix.charAt(0) == "/" ? this.ruleForm.prefix.substring(1) : this.ruleForm.prefix;  // 兼容s3不需要/开头
          this.ruleForm.tag_id = this.ruleForm.tagsTrip[0]
          // this.ruleForm.tags = this.ruleForm.tags.concat(this.ruleForm.tagsTrip)  // 把trip相关标签与环境标签合并
          // this.$api['addItem']('datasets',this.ruleForm).then(res=>{
          //   this.$message({
          //     message: `${this.ruleForm.name} ${this.$t(`common['创建成功']`)}`,
          //     type: 'success'
          //   });

          //   this.$emit('closeAddDataDom');
          // })
          func_gts_dataset_post(this.ruleForm).then(res => {
            this.$message({
              message: `${this.ruleForm.name} ${this.$t(`common['创建成功']`)}`,
              type: 'success'
            });

            this.$emit('closeAddDataDom');
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    setAllTags(tags){
      this.iconsall = tags
    },
    setShowFilterContent(bool){
      this.showFilterContent = bool
      this.showFilterContentTrip = false
    },
    clearTag(item){
      this.oneClearTag = {}
      this.oneClearTag = item
    },
    reFilter(){
      this.search.icons = []
    },
    openAddtags(){
      const h = this.$createElement;
      contactMessageBox(h, (err) => console.log(err))
    },
    closeConnector(){
      this.addConnectorInnerVisible = false
    },
    openAddConnector(){
      const h = this.$createElement;
      contactMessageBox(h, (err) => console.log(err))
    },
    setAddConnectorInnerVisible(){
      this.addConnectorInnerVisible = false
      this.getConnectorConfig()
    },
    setAddTagsInnerVisible(){
      this.addTagsInnerVisible = false
      this.reAllTags++
    },
    // 新增trip相关标签的筛选
    clearTagTrip(item){
      this.oneClearTagTrip = {}
      this.oneClearTagTrip = item
    },
    reFilterTrip(){
      this.searchTrip.icons = []
    },
    openAddtagsTrip(){
      const h = this.$createElement;
      this.addTagsInnerVisibleTrip = true
    },
    setAllTagsTrip(tags){
      this.iconsallTrip = tags
    },
    setShowFilterContentTrip(bool){
      this.showFilterContentTrip = bool
      this.showFilterContent = false  // 两个filter框不同时显示
    },
    setAddTagsInnerVisibleTrip(){
      this.addTagsInnerVisibleTrip = false
      this.reAllTagsTrip++
    }
  }
}
</script>

<style lang="scss">
.el-message-box{
  width: 480px;
  font-size: 14px;
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  border-radius: 12px!important;
  .el-message-box__title{
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 28px;
    color: #313235;
    width: 350px;
  }
  .el-message-box__btns{
    padding-top: 16px;
    .el-button--primary{
      background-color: #FF7900!important;
      border-color: #FF7900!important;
      color: #ffffff!important;
    }
    .el-button{
      background: #F3F4F7;
      color: #2D2F39;
    }
    .el-button:hover{
      color: #2D2F39;
      border-color: #DCDFE6;
    }
    .el-button--primary:hover{
      color: #ffffff;
    }
  }
}

.tagsFromBtn{
  display: flex;
}
.el-message-box{
  .el-button--primary{
    background-color:#FF7900!important;
    border-color: #FF7900!important;
  }
}
#addData{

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
  .dialog-footer{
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