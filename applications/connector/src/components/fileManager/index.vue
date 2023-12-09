<template>
  <div id="fileManager">
    <el-dialog
      :title="$t(`connector['文件管理器']`)"
      :visible.sync="fileManagerProps.dialogVisible"
      width="40%"
      :before-close="handleClose"
      append-to-body>
      <span>
        <div class="searchBox">
          <input type="text" id="key" value="" class="empty" placeholder="Please enter key words"/>
        </div>
        <div style="height:500px;overflow:auto">
          <div id="treeDemo" class="ztree"></div>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="fileManagerProps.dialogVisible = false">{{ $t(`connector['取消']`) }}</el-button>
        <el-button size="mini" type="primary" @click="fileManagerProps.dialogVisible = false">{{ $t(`connector['确认']`) }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import $ from 'jquery'
// tree
import '@/components/ztree/js/jquery.ztree.all.min.js'
import '@/components/ztree/js/jquery.ztree.exhide.min.js'
import '@/components/ztree/demo/js/fuzzysearch.js'
import '@/components/ztree/css/zTreeStyle/zTreeStyle.css'
import { func_file_tree } from '@/api/dataset'
export default {
  props:{
    fileManagerProps:{
      type:Object
    }
  },
  data() {
    return {
      setting:{
        check: {
          chkStyle: 'radio',
          enable: true,
          nocheckInherit: false ,
          chkboxType: { "Y": "ps", "N": "ps" },
          radioType:'all'
        },
        data: {
          simpleData: {
            enable: true,
            removeTitle: "删除节点",
            renameTitle: "编辑节点名称"
          },
          key:{
            name:'name'
          }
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
    };
  },
  created(){
    func_file_tree(this.fileManagerProps.path).then(res=>{
      this.zNodes = res.data
      res.data.nocheck = true
      res.data.iconOpen = require('@/components/ztree/css/zTreeStyle/img/diy/3.png')
      res.data.name = res.data.path
      res.data.children.forEach((item,index)=>{
        if(item.type == 'dir'){
          item.children = []
        }
      })
      this.setNocheck(res.data.children)
      $.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      this.fuzzySearch('treeDemo','#key',null,false);
    })
  },
  methods: {
    processCharacter( obj ) {
      for(var i in obj ) {
        if(obj['node_type'] == "valueE"){
          obj['icon'] = require('@/components/ztree/css/zTreeStyle/img/diy/3.png')
        }
        for(let j=0;j<obj['children'].length;j++){
          this.processCharacter(obj['children'][j])
        }
      }
    },
    setNocheck(arg) {
      arg.forEach((item, index) => {
        if (item.type == 'dir') {
          item.nocheck = true
          this.setNocheck(item.children)
        }
      })
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    freshArea:function(){
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },
    zTreeOnCheck:function(event, treeId, treeNode) {
      this.$emit('setPath',treeNode.path,this.fileManagerProps.type)
    },
    zTreeBeforeExpand(treeId,treeNode){
      if(treeNode.path !== '/mnt/NAS/dms_ptv/kpi'  && treeNode.children.length == 0){
        getKpiFileTree({dir_path:treeNode.path}).then(res=>{
          let newZNodes = res.data.children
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
      // var aObjsiz = $("#" + treeNode.tId + " ");
      // aObjsiz.append(
      //   `<div class="scene_total">
      //     <div class="scene_total_item" style="width:150px">
      //       ${treeNode.scene_info_count.scene_count  !== undefined ? treeNode.scene_info_count.scene_count : "" }
      //     </div>
      //     <div class="scene_total_item" style="width:100px">
      //       ${treeNode.scene_info_count.duration  == undefined ?'': treeNode.scene_info_count.duration   == null ?'':treeNode.scene_info_count.duration }
      //     </div>
      //     <div class="scene_total_item" style="width:180px">
      //       ${treeNode.scene_info_count.f_per_100  !== undefined ? treeNode.scene_info_count.f_per_100 : "" }
      //     </div>
      //     <div class="scene_total_item" style="width:100px">
      //       ${treeNode.scene_info_count.version  == undefined ? '' :treeNode.scene_info_count.version  == null ? '' :treeNode.scene_info_count.version  }
      //     </div>

      //   </div>`
      // );

      // 以上为暂时剪切的 后四个不显示内容
        // <div class="scene_total_item" style="width:100px">
        //     ${treeNode.scene_info_count.accuracy  == undefined ? '' : treeNode.scene_info_count.accuracy  == null ? "" : parseFloat(treeNode.scene_info_count.accuracy * 100).toFixed(2)+'%' }
        //   </div>
        //   <div class="scene_total_item" style="width:100px">
        //     ${treeNode.scene_info_count.recall  == undefined ? '' : treeNode.scene_info_count.recall  == null ? "" : parseFloat(treeNode.scene_info_count.recall*100).toFixed(2)+' %' }
        //   </div>
        //   <div class="scene_total_item" style="width:100px">
        //     ${treeNode.scene_info_count.far  == undefined ? '' : treeNode.scene_info_count.far  == null ? "" : parseFloat(treeNode.scene_info_count.far*100).toFixed(2)+' %' }
        //   </div>
        //   <div class="scene_total_item" style="width:100px">
        //     ${treeNode.scene_info_count.fnr  == undefined ? '' : treeNode.scene_info_count.fnr  == null ? "" : parseFloat(treeNode.scene_info_count.fnr*100).toFixed(2)+' %' }
        //   </div>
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
      his.$confirm(this.$store.getters.language === 'zh'?'此操作将永久删除该文件, 是否继续?':'This operation will delete the file permanently. Do you want to continue? ', this.$store.getters.language === 'zh'?'提示':'tips', {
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
      if(treeNode.isParent == false){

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
      his.$confirm(this.$store.getters.language === 'zh'?'此操作将永久删除该文件, 是否继续?':'This operation will delete the file permanently. Do you want to continue? ', this.$store.getters.language === 'zh'?'提示':'tips', {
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
#fileManager{
  .searchBox{
    width: 100%;
    #key{
      padding: 5px;
    }
  }
  .el-dialog__body{
    padding: 15px 20px;
  }
}
</style>
