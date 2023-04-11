<template>
  <!-- file directory management -->
  <!-- file type: nas & hdfs -->
  <div id="documentRetrieval">
    <!-- <el-card class="box-card"> -->
      <div slot="header" class="clearfix" >
        <span>{{$t('DocumentRetrieval.File_directory_management')}}</span>
        <!-- <el-button class="Submit_btn" type="primary" size="mini" @click="openScenarioFileMatchingModel">{{$t('DocumentRetrieval.Scenario')}}</el-button> -->
      </div>
      <div>
        <!-- Search files by keyword -->
        <div class="searchBox">
          <input type="text" id="key" value="" class="empty" :placeholder="$t('DocumentRetrieval.PleaseEnterKeywords')"/>
        </div>
        <div id="treeDemo" class="ztree"></div>
        <!-- Right click to select Delete or add files -->
        <div id="rMenu">
          <span class="list-group-item" @click="addHoverDomrMenu(treeNode,treeNodeId)">{{$t('DocumentRetrieval.Add')}}</span>
          <span class="list-group-item" @click="removeHoverDomrMenu(treeNode,treeNodeId)">{{$t('DocumentRetrieval.Delete')}}</span>
        </div>
      </div>

    <scenarioFileMatching :SetScenarioFileMatchingData="scenarioFileMatchingData" @getScenarioFileMatchingData="getScenarioFileMatchingData" v-if="scenarioFileMatchingData.dialogVisible == true" />
  </div>
</template>

<script>

import '@/view/documentRetrieval/ztree/js/jquery.ztree.all.min.js'
import '@/view/documentRetrieval/ztree/js/jquery.ztree.exhide.min.js'
import '@/view/documentRetrieval//ztree/demo/js/fuzzysearch.js'
import '@/view/documentRetrieval//ztree/css/zTreeStyle/zTreeStyle.css'
import Cookies from 'js-cookie'
import { datadir } from '@/api/documentRetrieval'
import scenarioFileMatching from './model/scenarioFileMatching'
import { getArea } from '@/api/tagging'
export default {
  components:{ scenarioFileMatching },
  data(){
    return{
      filterText: '',
      data: [],
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      treeNodeId:'',
      treeNode:[],
      searchInput:'',
      hiddenNodes:[],
      chengeArr:[],
      scenarioFileMatchingData:{
        dialogVisible: false,
        data:[]
      },
      setting:{
        check: {
          enable: true,
          nocheckInherit: false ,
          chkboxType: { "Y": "ps", "N": "ps" }
        },
        data: {
          simpleData: {
            enable: true,
            removeTitle: "删除节点",
            renameTitle: "编辑节点名称",
          }
        },
        edit:{
          enable: true,
          showRemoveBtn:true,
          showRenameBtn:true,
          removeTitle:this.setRemoveTitle,
          renameTitle:this.setRenameTitle,
        },
        view:{
          addDiyDom:this.addDiyDom,
          addHoverDom:this.addHoverDom,
          removeHoverDom:this.removeHoverDom,
          selectedMulti:false
        },
        callback: {
          beforeClick:this.beforeClick,
          onCheck:this.zTreeOnCheck,
          onRightClick:this.onRightClick,
          beforeRemove:this.deleteNodeBefore,
          beforeEditName:this.zTreeBeforeEditName,
          beforeExpand: this.zTreeBeforeExpand
        },
      },
      datas:{},
      zNodes:[]
    }
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    }
  },
  created(){
    let self = this;
    let path ='/mnt/nas_data/'
    datadir(path).then(res=>{
      this.datas = res
      if(this.datas['.'] !== 'null' || this.datas['.'] != null){
        this.zNodes.push({
          name:this.datas['.'].substring(this.datas['.'].lastIndexOf('/') + 1),
          path:this.datas['.'],
          isParent:true,
          children:[]
        })
        if(this.datas.dir.length != 0){
          this.datas.dir.forEach((item,index)=>{
            this.zNodes[0].children.push({
              name:item,
              path:this.datas['.']+'/'+item,
              isParent:true,
              type:'folder',
              index:index
            })
          })
        }
        if(this.datas.file.length != 0){
          res.data.file.forEach((item,index)=>{
            newZNodes.push({
              name:item.name,
              path:this.datas['.']+'/'+item,
              isParent:false,
              size:item.size,
              type:'file',
              modified_time:item.modified_time,
              index:index
            })
          })
        }
        $.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        this.fuzzySearch('treeDemo','#key',null,true);
      }
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    freshArea:function(){
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },
    zTreeOnCheck:function(event, treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj("treeDemo"),
      checkCount = zTree.getCheckedNodes(true).length,
      nocheckCount = zTree.getCheckedNodes(false).length,
      chengeNode = zTree.getCheckedNodes(true),
      changeCount = zTree.getChangeCheckedNodes().length;
      var checkedNames = [],checkedIds = [];
      for(var i = 0; i <= zTree.getCheckedNodes(true).length - 1; i++){
        checkedIds.push(zTree.getCheckedNodes(true)[i].id);
        checkedNames.push(zTree.getCheckedNodes(true)[i].name);
      };
      this.chengeArr = []
      chengeNode.forEach(item=>{
        if(item.type == 'file'){
          this.chengeArr.push(item.path)
        }
      })
    },
    zTreeBeforeExpand(treeId,treeNode){
      if(treeNode.path !='/mnt/nas_data' && treeNode.children == undefined){
        let path = treeNode.path
        datadir(path).then(res=>{
          let newZNodes = []
          if(res.dir.length !=0){
            res.dir.forEach((item,index)=>{
              newZNodes.push({
                name:item,
                path:treeNode.path+'/'+item,
                isParent:true,
                type:'folder',
                index:index
              })
            })
          }
          if(res.file.length !=0){
            res.file.forEach((item,index)=>{
              newZNodes.push({
                name:item.name,
                path:treeNode.path+'/'+item.name,
                isParent:false,
                size:item.size,
                type:'file',
                modified_time:item.modified_time,
                index:index
              })
            })
          }
          if(res.dir.length ==0 && res.file.length ==0){
            this.$message({
              message: '没有下级文件',
              type: 'warning'
            });
          }
          var zTree = $.fn.zTree.getZTreeObj("treeDemo");
          zTree.addNodes(treeNode, newZNodes);
        })
      }
    },
    onRightClick:function(event,treeId,treeNode){
      $("#rMenu").show()
      if (!treeNode && event.target.tagName.toLowerCase() != "button" && $(event.target).parents("a").length == 0) {
        this.showRMenu("root", event.clientX, event.clientY);
      } else if (treeNode && !treeNode.noR) {
        this.showRMenu("node", event.clientX, event.clientY);
      }
      this.treeNodeId = treeNode.tId
      this.treeNode = treeNode
    },
    showRMenu:function(type, x, y) {
      $("#rMenu ul").show();
      const isToken = Cookies.get('sidebarStatus')
      if(isToken == 1 || isToken == null){
        $("#rMenu").css({"top":y-80+"px", "left":x - 205+"px", "visibility":"visible"});
      }else{
        $("#rMenu").css({"top":y-80+"px", "left":x - 40+"px", "visibility":"visible"});
      }
      $("body").bind("mousedown", this.onBodyMouseDown);
    },
    hideRMenu:function(){
      if ($("#rMenu")) $("#rMenu").css({"visibility": "hidden"});
      $("body").unbind("mousedown", this.onBodyMouseDown);
    },
    onBodyMouseDown:function(event){
      if (!(event.target.id == "rMenu" || $(event.target).parents("#rMenu").length>0)) {
        $("#rMenu").css({"visibility" : "hidden"});
      }
    },
    addDiyDom:function(treeId, treeNode) {
      var aObjsiz = $("#" + treeNode.tId + " ");
      if(treeNode.isParent == false){
        aObjsiz.append('<span class="size_text"><span class="sizeBox">size:'+ treeNode.size +'kb</span><span class="timeBox"> modified time:'+treeNode.modified_time +'</span></span>');
      }
    },
    beforeClick:function(treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      zTree.checkNode(treeNode, !treeNode.checked, true, true);
      return false;
    },
    addHoverDomrMenu:function(treeNode,treeNodeId){
      var sObj = $("#" + treeNodeId)
      var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      zTree.addNodes(treeNode, {id:(100), pId:treeNodeId, name:"新建节点"});
      $("#rMenu").hide()
    },
    removeHoverDomrMenu:function(treeNode,treeNodeId) {
      this.$confirm(this.$store.getters.language === 'zh'?'此操作将永久删除该文件, 是否继续?':'This operation will delete the file permanently. Do you want to continue? ', this.$store.getters.language === 'zh'?'提示':'tips', {
        confirmButtonText: this.$store.getters.language === 'zh'?'确定':'confirm',
        cancelButtonText: this.$store.getters.language === 'zh'?'取消':'cancel',
        type: 'warning'
      }).then(() => {
        $("#" + treeNodeId).unbind().remove();
        this.$message({
          type: 'success',
          message: this.$store.getters.language === 'zh'?'删除成功!':'Delete successfully'
        });
        return true
      }).catch(() => {
        this.$message({
          type: 'info',
           message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
        });
        return false
      });
      return false
      $("#rMenu").hide()
    },
    addHoverDom:function(treeId,treeNode){
      let newCount = 1;
      var sObj = $("#" + treeNode.tId + "_span");
      if (treeNode.editNameFlag || $("#addBtn_" + treeNode.tId).length > 0) return;
      var addStr = "<span class='button add' id='addBtn_" + treeNode.tId
          + "' title='add node' οnfοcus='this.blur();' ></span>";
      sObj.after(addStr);
      var btn = $("#addBtn_" + treeNode.tId);
      if(btn){
        btn.bind("click", function () {
          var sObj = $("#" + treeNode.tId)
          var zTree = $.fn.zTree.getZTreeObj("treeDemo");
          var newOrder = zTree.addNodes(treeNode, {id:(100 + newCount), pId:treeNode.id, name:"新文件" + (newCount++)});
          zTree.editName(newOrder[0]);
          return false;
        })
      }
    },
    removeHoverDom:function(treeId,treeNode){
      $("#addBtn_" + treeNode.tId).unbind().remove();
    },
    setRemoveTitle:function(treeId, treeNode) {
      return treeNode.isParent ? "删除父节点":"删除叶子节点";
    },
    setRenameTitle:function(treeId, treeNode) {
      return treeNode.isParent ? "编辑父节点名称":"编辑叶子节点名称";
    },
    deleteNodeBefore:function(treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj(treeId);
      this.$confirm(this.$store.getters.language === 'zh'?'此操作将永久删除该文件, 是否继续?':'This operation will delete the file permanently. Do you want to continue? ', this.$store.getters.language === 'zh'?'提示':'tips', {
        confirmButtonText: this.$store.getters.language === 'zh'?'确定':'confirm',
        cancelButtonText: this.$store.getters.language === 'zh'?'取消':'cancel',
        type: 'warning'
      }).then(() => {
        this.$message({
          type: 'success',
          message: this.$store.getters.language === 'zh'?'删除成功!':'Delete successfully'
        });
        zTree.removeNode(treeNode)
      }).catch(() => {
        this.$message({
          type: 'info',
           message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
        });
        return false
      });
      return false
    },
    //自定义业务逻辑 暂定
    zTreeBeforeEditName:function(treeId, treeNode) {

    },
    filter(searchInput){
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },
    openScenarioFileMatchingModel(){
      if(this.chengeArr.length != 0){
        this.scenarioFileMatchingData.dialogVisible = true
        this.scenarioFileMatchingData.data = this.chengeArr
      }else{
        this.$notify({
          title: this.$store.getters.language === 'zh'?'警告':'Warning',
          message: '您还未选中文件',
          type: 'warning'
        });
      }
    },
    getScenarioFileMatchingData(v){

    }
  }
}
</script>

<style lang="scss">
#documentRetrieval{
  padding: 10px;
  .el-card__header{
    padding: 15px;
    font-size: 14px;
    .clearfix{
      position: relative;
      .Submit_btn{
        position: absolute;
        right: 10px;
        top:-5px;
      }
    }
  }
  .el-card__body{
    height: 79.5vh;
    overflow: auto;
  }
  .addNode{
    width: 13px;
    height: 13px;
    margin-left: 10px;
  }
  .deleteNode{
    width: 13px;
    height: 13px;
    margin-left: 13px;
  }
  #rMenu {
    position:absolute;
    visibility:hidden;
    top:0;
    background-color: #555;
    text-align: left;
    padding: 4px;
    display: flex;
    flex-direction: column;
    width: 70px;

  }
  #rMenu span{
    width: 100%;
    padding: 5px;
    border-bottom: 1px solid rgb(49, 49, 49);
    background: #ffffff;
    cursor: pointer;
    list-style: none outside none;
  }
  #rMenu span:hover{
    background: #cccccc;
  }
  .searchBox{
    display: flex;
    .el-input{
      width: 200px;
    }
  }
  .empty{
    font-size: 14px;
    height: 30px;
    outline-color:#409EFF;
    color:#555
  }
  li{
    position: relative;
  }
  .size_text{
    position: absolute;
    right: 10px;
    top: 0;
    .sizeBox{
      margin-right: 15px;
    }
  }
}
</style>
