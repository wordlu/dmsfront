<template>
  <div id="sceneTree">
    <el-dialog
    :title="$t('aware.sceneTree')"
      :visible.sync="sceneTreeProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <div style="height:500px;overflow:auto">
        <div id="treeDemo" class="ztree"></div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="sceneTreeProps.dialogVisible = false">
          <!-- 取 消 -->
          {{$t('table.cancel')}}
        </el-button>
        <el-button type="primary" @click="onSubmit">
          <!-- 确 定 -->
          {{$t('table.confirm')}}
        </el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { tree_scene_infos } from '@/api/trip'
import { tree_object_infos } from '@/api/scenario'
// tree
import '@/views/perceptionSet/ztree/js/jquery.ztree.all.min.js'
import '@/views/perceptionSet/ztree/js/jquery.ztree.exhide.min.js'
import '@/views/perceptionSet/ztree/demo/js/fuzzysearch.js'
import '@/views/perceptionSet/ztree/css/zTreeStyle/zTreeStyle.css'
export default {
  props:{
    sceneTreeProps:{
      type:Object
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    lang(val){
      if(val !== 'zh'){
        this.setting.data.key.name = 'code_name'
        tree_scene_infos().then(res=>{
          this.processCharacter(res.results)
          this.zNodes = res.results
          res.results.nocheck = true
          this.setNocheck(res.results.children)
          let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
          treeObj.expandAll(true);
          if(this.sceneTreeProps.ids){
            for(let i=0;i<this.sceneTreeProps.ids.length;i++){
              const treeId = this.sceneTreeProps.ids[i];
              var node = treeObj.getNodesByParam("scene_node_id", treeId, null)[0];//根据id获取节点
              // console.log(node);
              treeObj.checkNode(node, true, true,true);//选中节点  第四个参数触发oncheck
              treeObj.expandNode(node, true, true, true);//展开选中节点
            }
          }
        }).catch(err=>{
          console.log(err)
        })
      }else{
        this.setting.data.key.name = 'name'
        tree_scene_infos().then(res=>{
          this.processCharacter(res.results)
          this.zNodes = res.results
          res.results.nocheck = true
          this.setNocheck(res.results.children)

          let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
          treeObj.expandAll(true);
          if(this.sceneTreeProps.ids){
            for(let i=0;i<this.sceneTreeProps.ids.length;i++){
              const treeId = this.sceneTreeProps.ids[i];
              var node = treeObj.getNodesByParam("scene_node_id", treeId, null)[0];//根据id获取节点
              // console.log(node);
              treeObj.checkNode(node, true, true,true);//选中节点  第四个参数触发oncheck
              treeObj.expandNode(node, true, true, true);//展开选中节点
            }

          }
        }).catch(err=>{
          console.log(err)
        })
      }
    },
    filterText(val) {
      this.$refs.tree.filter(val);
    }
  },
  data(){
    return{
      setting: {
        check: {
          enable: true,
          chkStyle: this.sceneTreeProps.type=='scenario'?'radio':this.sceneTreeProps.type=='object'?'checkbox':'radio',
          radioType: "level",
          nocheckInherit: false,
          chkboxType: { "Y": "ps", "N": "ps" }
        },
        data: {
          simpleData: {
            enable: true,
            removeTitle: "删除节点",
            renameTitle: "编辑节点名称",
          },
          key:{
            name:'name'
          }
        },
        // edit:{
        //   enable: true,
        //   showRemoveBtn:true,
        //   showRenameBtn:true,
        //   removeTitle:this.setRemoveTitle,
        //   renameTitle:this.setRenameTitle,
        // },
        view: {
          addDiyDom: this.addDiyDom,
          addHoverDom: this.addHoverDom,
          removeHoverDom: this.removeHoverDom,
          selectedMulti: false
        },
        callback: {
          beforeClick: this.beforeClick,
          beforeCheck: this.zTreeBeforeCheck,//勾选前触发
          onCheck: this.zTreeOnCheck,
          onRightClick: this.onRightClick,
          beforeRemove: this.deleteNodeBefore,
          beforeEditName: this.zTreeBeforeEditName,
          beforeExpand: this.zTreeBeforeExpand
        },

      },
      checkedIds:[],
      checkedNames:[],
      checkedcode_name:[],
      datas: {},
      zNodes: [],
      // ztree end
      // tree 选项
      defaultProps: {
        children: 'children',
        label: 'name'
      },
    }
  },
  created(){
    if(this.lang !== 'zh'){
      this.setting.data.key.name = 'code_name'
    }
    if(this.sceneTreeProps.type == 'scenario' || this.sceneTreeProps.type == 'add'){
      tree_object_infos().then(res=>{
        this.processCharacter(res.results)
        this.zNodes = res.results
        res.results.nocheck = true
        this.setNocheck(res.results.children)
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
        if(this.sceneTreeProps.ids){
          for(let i=0;i<this.sceneTreeProps.ids.length;i++){
            const treeId = this.sceneTreeProps.ids[i];
            console.log(treeId,this.sceneTreeProps.ids.length,'treeId')
            let node = treeObj.getNodesByParam("scene_node_id", treeId, null)[0];//根据id获取节点
            console.log(node,'node')
            treeObj.checkNode(node, true, true);//选中节点  第四个参数触发oncheck
            // treeObj.expandNode(node, true, true, true);//展开选中节点
          }
        }
      }).catch(err=>{
        console.log(err)
      })
    }else if(this.sceneTreeProps.type == 'object'){
      tree_object_infos({code_name:'Object'}).then(res=>{
        this.processCharacter(res.results)
        this.zNodes = res.results
        res.results.nocheck = true
        this.setNocheck(res.results.children)
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
        if(this.sceneTreeProps.ids){
          for(let i=0;i<this.sceneTreeProps.ids.length;i++){
            const treeId = this.sceneTreeProps.ids[i];
            console.log(treeId,this.sceneTreeProps.ids.length,'treeId')
            let node = treeObj.getNodesByParam("scene_node_id", treeId, null)[0];//根据id获取节点
            console.log(node,'node')
            treeObj.checkNode(node, true, true);//选中节点  第四个参数触发oncheck
            // treeObj.expandNode(node, true, true, true);//展开选中节点
          }
        }
      }).catch(err=>{
        console.log(err)
      })
    }else {
      tree_object_infos().then(res=>{
        this.processCharacter(res.results)
        this.zNodes = res.results
        res.results.nocheck = true
        this.setNocheck(res.results.children)
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
        if(this.sceneTreeProps.ids){
          for(let i=0;i<this.sceneTreeProps.ids.length;i++){
            const treeId = this.sceneTreeProps.ids[i];
            console.log(treeId,this.sceneTreeProps.ids.length,'treeId')
            let node = treeObj.getNodesByParam("scene_node_id", treeId, null)[0];//根据id获取节点
            console.log(node,'node')
            treeObj.checkNode(node, true, true);//选中节点  第四个参数触发oncheck
            // treeObj.expandNode(node, true, true, true);//展开选中节点
          }
        }
      }).catch(err=>{
        console.log(err)
      })
    }

  },
  methods:{
    onSubmit(){
      this.$emit('setSceneIds',this.checkedIds,this.checkedNames,this.sceneTreeProps.type,this.checkedcode_name)
      this.sceneTreeProps.dialogVisible = false
    },
    setNocheck(arg) {
      arg.forEach((item, index) => {
        if (item.isParent) {
          item.nocheck = true
          this.setNocheck(item.children)
        }
      })
    },
    processCharacter( obj ) {
      for(var i in obj ) {
        if(obj['node_type'] == "valueE"){
          obj['icon'] = require('./ztree/css/zTreeStyle/img/diy/3.png')
        }
        for(let j=0;j<obj['children'].length;j++){
          this.processCharacter(obj['children'][j])
        }
      }
    },
    freshArea:function(){
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },
    zTreeOnCheck:function(event, treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj("treeDemo"),
      chengeNode = zTree.getCheckedNodes(true)
      var checkedNames = [],checkedIds = [],checkedcode_name=[];
      for(var i = 0; i <= zTree.getCheckedNodes(true).length - 1; i++){
        checkedIds.push(zTree.getCheckedNodes(true)[i].scene_node_id);
        checkedNames.push(this.lang == 'zh'?zTree.getCheckedNodes(true)[i].name:zTree.getCheckedNodes(true)[i].code_name);
        checkedcode_name.push(zTree.getCheckedNodes(true)[i].code_name);
      };
      this.chengeArr = []
      chengeNode.forEach(item=>{
        if(item.type == 'file'){
          this.chengeArr.push(item.path)
        }
      })
      // this.sceneTreeProps.ids = checkedIds
      this.checkedIds = checkedIds
      this.checkedNames = checkedNames
      this.checkedcode_name = checkedcode_name
      // this.checkedNames = 111
    },
    handleClose(done) {
      // 确认关闭？
      this.$confirm(this.$t('aware.close'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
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
      if(treeNode.isParent == false){

      }
      // console.log(treeNode,'treeNode')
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

<style>

</style>
