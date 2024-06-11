<template>
  <div id="addData">
    <el-dialog
      v-dialogDrag
      :title="$t(`common['编辑数据集']`)"
      :visible.sync="editDataProps.dialogVisible"
      width="480px"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <el-form-item :label="$t(`dataSet['数据集名称']`)" prop="name">
            <el-input v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`dataSet['数据位置']`)" prop="prefix">
            <el-input ref="input" disabled v-model="ruleForm.prefix" @focus="getPrefix" @blur="setPrefix"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`common['描述']`)" prop="prefix">
            <el-input ref="input" v-model="ruleForm.description" @focus="getPrefix" @blur="setPrefix"></el-input>
          </el-form-item>
          <el-form-item :label="$t(`dataSet['数据集tag标']`)" prop="tags">
            <tags :icons="filterTags(ruleForm.tags)" style="width:240px"/>
          </el-form-item>
        </el-form>
        <fileManager @setPath="getPath" :fileManagerProps="fileManagerProps" v-if="fileManagerProps.dialogVisible" />
        <addTagsVue @setAddTagsInnerVisible="setAddTagsInnerVisible" :innerVisible="addTagsInnerVisible" v-if="addTagsInnerVisible"/>
        <addConnector :connectorconfigs="connectorconfigs" @closeConnector="closeConnector" @setAddConnectorInnerVisible="setAddConnectorInnerVisible" :innerVisible="addConnectorInnerVisible" v-if="addConnectorInnerVisible"/>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="editDataProps.dialogVisible = false">{{$t(`common['取消']`)}}</el-button>
        <el-button size="mini" type="primary" @click="submitForm('ruleForm')">{{$t(`common['确认']`)}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import addTagsVue from '../tags/addTags.vue';
// import filterTags from '../tags/filterTags.vue';
import tags from '../tags/tags.vue';
import addConnector from './addConnector.vue';
import { func_gts_dataset_put } from '@/api/dataset'
import fileManager from '@/components/fileManager/fileManager.vue';
export default {
  components:{
    // filterTags ,
    tags , addTagsVue , addConnector , fileManager
  },
  props:{
    iconsall:Array,
    editDataProps:Object
  },
  data() {
    return {
      imgCodeUrl:'http://ca.dms.10.86.46.254.nip.io/icon/default/连接器.svg',
      fileManagerProps:{
        dialogVisible:false,
        path:''
      },
      reAllTags:0,
      oneClearTag:{},
      search:{
        input:'',
        icons:[]
      },
      addTagsInnerVisible:false,
      addConnectorInnerVisible:false,
      // iconsall:[],
      showFilterContent:false,
      loading: true,
      ruleForm: {
        name: '',
        connector: 'label-data-connector',
        tag_id: '',
        tagsTrip:[],
        prefix: '',
        description:'',
        id: '',
        tags: []
      },
      rules: {
        name: [
          { required: true, message: this.$t(`dataSet['请输入数据集名称']`), trigger: 'blur' }
        ]
      },
      connectorconfigs:[],
      connectors:[],
      activeConnectorCategory:'',
      activeConnectorConnecttype:'',
      initTags:false
    };
  },
  created(){
    let row = JSON.parse(JSON.stringify(this.editDataProps.row))
    this.ruleForm.connector = row.connector
    this.ruleForm.tag_id = row.tags[0]
    this.ruleForm.tags = row.tags
    this.ruleForm.prefix = row.prefix
    this.ruleForm.name = row.name
    this.ruleForm.id = row.id
    this.ruleForm.description = row.description
  },
  methods:{
    filterTags(tags){
      let tagsArr = []
      let iconsall = this.iconsall;
      for(let i=0;i<tags.length;i++){
        for(let j=0;j<iconsall.length;j++){
          if(iconsall[j].id == tags[i]){
            tagsArr.push(iconsall[j])
          }
        }
      }
      return tagsArr;
    },  
    getPath(path){
      this.ruleForm.prefix = path;
      this.$refs.input.blur();
    },
    getPrefix(){
      for(let i=0;i<this.connectorconfigs.length;i++){
        if(this.connectorconfigs[i].category == this.activeConnectorCategory){
          for(let j=0;j<this.connectorconfigs[i].connectors.length;j++){
            if(this.connectorconfigs[i].connectors[j].id == this.ruleForm.connector){
              this.fileManagerProps.dialogVisible = true
              this.fileManagerProps.path = this.connectorconfigs[i].connectors[j].params.path;
              this.fileManagerProps.connector = this.ruleForm.connector;
            }
          }
        }
      }
    },
    setPrefix(){
      
    },
    getConnectorConfig(){
      this.$api['findAll']('connectors').then(res=>{
        this.connectors = res.data
        this.connectorconfigs = []
        this.$api['findAll']('connectorconfigs').then(res=>{
          for(let i=0;i<res.data.length;i++){
            if(this.connectorconfigs.length == 0){
              this.connectorconfigs.push({
                category:res.data[i].category,
                params:res.data[i].params,
                connectors:this.filterConnectors(res.data[i].category)
              })
              
            }else{
              let hasItem = false
              for(let j=0;j<this.connectorconfigs.length;j++){
                if(res.data[i].category == this.connectorconfigs[j].category){
                  this.connectorconfigs[j].params.push(res.data[i].params[0])
                  hasItem = true
                }
              }
              if(!hasItem){
                this.connectorconfigs.push({
                  category:res.data[i].category,
                  params:res.data[i].params,
                  connectors:this.filterConnectors(res.data[i].category)
                })
              }
            }
          }
          this.activeConnectorCategory = this.connectorconfigs[0].category
          this.loading = false;
        })
      })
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
    changeActiveConnectorCategory(){
      for(let i=0;i<this.connectorconfigs.length;i++){
        if(this.connectorconfigs[i].category == this.activeConnectorCategory){
          if(this.connectorconfigs[i].connectors.length == 0){
            this.ruleForm.connector = ''
            this.ruleForm.prefix = ''
          }else{
            this.ruleForm.connector = this.connectorconfigs[i].connectors[0].id
            this.ruleForm.prefix = this.connectorconfigs[i].connectors[0].params.path
          }
        }
      }
    },
    changeConnector(){
      for(let i=0;i<this.connectorconfigs.length;i++){
        if(this.connectorconfigs[i].category == this.activeConnectorCategory){
          for(let j=0;j<this.connectorconfigs[i].connectors.length;j++){
            if(this.connectorconfigs[i].connectors[j].id == this.ruleForm.connector){
              this.ruleForm.prefix = this.connectorconfigs[i].connectors[j].params.path
            }
          }
        }
      }
    },
    handleClose(){
      this.$confirm(this.$t(`common['确认关闭']`),'',{
        confirmButtonText:this.$t(`common['确认']`),
        cancelButtonText:this.$t(`common['取消']`),
      })
        .then(_ => {
          this.editDataProps.dialogVisible = false
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // this.$api['updateItem']('datasets',this.editDataProps.row.id,this.ruleForm).then(res=>{
          //   this.$message({
          //     message: `${this.ruleForm.name} ${this.$t(`common['编辑成功']`)}`,
          //     type: 'success'
          //   });
          //   this.$emit('closeEditDataDom');
          // })
          func_gts_dataset_put({   
            "id": this.ruleForm.id,
            "name": this.ruleForm.name,
            "description": this.ruleForm.description,
            "tag_id": this.ruleForm.tag_id,
            "prefix": this.ruleForm.prefix,
          }).then(res => {
            this.$message({
              message: `${this.ruleForm.name} ${this.$t(`common['编辑成功']`)}`,
              type: 'success'
            });

            this.$emit('closeEditDataDom');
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
    },
    clearTag(item){
      this.oneClearTag = {}
      this.oneClearTag = item
    },
    reFilter(){
      this.search.icons = []
    },
    openAddtags(){
      this.addTagsInnerVisible = true
    },
    closeConnector(){
      this.addConnectorInnerVisible = false
    },
    openAddConnector(){
      this.addConnectorInnerVisible = true
    },
    setAddConnectorInnerVisible(){
      this.addConnectorInnerVisible = false
      this.getConnectorConfig()
    },
    setAddTagsInnerVisible(){
      this.addTagsInnerVisible = false
      this.reAllTags++
    }
  }
}
</script>

<style lang="scss">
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