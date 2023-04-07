<!--
 * @Author: your name
 * @Date: 2021-09-29 09:15:41
 * @LastEditTime: 2022-03-01 14:49:28
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\scenario\sceneTree.vue
-->
<template>
  <div id="sceneTree">
    <el-card class="box-card">
      <div id="header_title">
        <div class="header_title_left">
          <!-- 节点 -->
          {{$t('sceanrioBank.node')}}
        </div>
        <div class="header_title_right">
          <div style="width:150px">
            <!-- 已挖掘场景数量 -->
            {{$t('sceanrioBank.Scenarios')}}
          </div>
          <div style="width:100px">
            <!-- 平均时长 -->
            {{$t('sceanrioBank.Avg_Spent')}}
          </div>
          <div style="width:180px">
            <!-- 频率（次/千公里） -->
            {{$t('sceanrioBank.Frequency')}}

          </div>
          <div style="width:100px">
            <!-- 当前版本 -->
            {{$t('sceanrioBank.version')}}
          </div>
          <!-- 需要可配置，暂时隐藏以下四个 zyc20220724 -->
          <!-- <div style="width:100px">
            准确率
          </div>
          <div style="width:100px">
            召回率
          </div>
          <div style="width:100px">
            误识别率
          </div>
          <div style="width:100px">
            漏识别率
          </div> -->
        </div>
      </div>
      <div class="tree_container">
        <div id="treeDemo" class="ztree" style="margin-bottom: 20px!important;"  ></div>
      </div>
    </el-card>
  </div>
</template>

<script>
import './ztree/js/jquery.ztree.all.min.js'
import './ztree/js/jquery.ztree.exhide.min.js'
import './ztree/demo/js/fuzzysearch.js'
import './ztree/css/zTreeStyle/zTreeStyle.css'

import { tree_scene_info } from '@/api/scenario'

export default {
  data(){
    return{
      filterText: '',
      data: [],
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
      zNodes:[
        {
          name:'亮道跟节点',
          path:'c:\\liangdao\\scene',
          isParent:true,
          children:[
            {
              name:'单车行为',
              path:'c:\\liangdao\\scene',
              total:40,
              isParent:true,
              children:[
                {
                  name:'物体换道',
                  path:'c:\\liangdao\\scene',
                  isParent:false,
                  total:25,
                  type:'folder'
                },{
                  name:'前方无车',
                  path:'c:\\liangdao\\scene',
                  isParent:false,
                  total:115,
                  type:'folder'
                }
              ]
            },{
              name:'多车被动交互',
              path:'c:\\liangdao\\scene',
              isParent:true,
              children:[

              ]
            },{
              name:'环境大类',
              path:'c:\\liangdao\\scene',
              isParent:true,
              children:[
                {
                  name:'周围物体密度',
                  path:'c:\\liangdao\\scene',
                  isParent:true,
                  children:[
                    {
                      name:'15.[0,5]',
                      path:'c:\\liangdao\\scene',
                      isParent:false,
                      type:'folder',
                      icon:require('./ztree/css/zTreeStyle/img/diy/3.png')
                    },{
                      name:'16.[0-10]',
                      path:'c:\\liangdao\\scene',
                      isParent:false,
                      type:'folder',
                      icon:require('./ztree/css/zTreeStyle/img/diy/3.png')
                    }
                  ]
                },{
                  name:'行人密度',
                  path:'c:\\liangdao\\scene',
                  isParent:true,
                  children:[
                    {
                      name:'17.[0,5]',
                      path:'c:\\liangdao\\scene',
                      isParent:false,
                      type:'folder',
                      icon:require('./ztree/css/zTreeStyle/img/diy/3.png')
                    },{
                      name:'18.[0-10]',
                      path:'c:\\liangdao\\scene',
                      isParent:false,
                      type:'folder',
                      icon:require('./ztree/css/zTreeStyle/img/diy/3.png')
                    }
                  ]
                },
              ]
            },
          ]
        }
      ]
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
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
      }else{
        this.setting.data.key.name = 'name'
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
      }
    },
    filterText(val) {
      this.$refs.tree.filter(val);
    }
  },
  created(){
    tree_scene_info().then(res=>{
      this.processCharacter(res.message)
      if(this.lang !== 'zh'){
        this.setting.data.key.name = 'code_name'
      }
      this.zNodes = this.replaceNullWithEmpty(res.message);


      // this.zNodes = res.message
      let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      treeObj.expandAll(true);
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    //
    replaceNullWithEmpty(obj) {
      if (Array.isArray(obj)) { // 如果是数组
        obj.forEach((item, index) => { // 遍历数组中的每一项
          obj[index] = this.replaceNullWithEmpty(item); // 递归处理当前项
        });
      } else if (typeof obj === 'object' && obj !== null) { // 如果是对象
        Object.keys(obj).forEach(key => { // 遍历对象的每一个属性
          obj[key] = this.replaceNullWithEmpty(obj[key]); // 递归处理当前属性
        });
      } else if (obj === null) { // 如果当前值是 null，则替换为空字符串
        obj = '';
      }
      return obj; // 返回处理后的对象或数组
    },
    //
    processCharacter( obj ) {
      for(var i in obj ) {
        if(obj['node_type'] == "valueE"){
          obj['icon'] = require('./ztree/css/zTreeStyle/img/diy/3.png')
          delete obj['children']
        }
        if(obj['node_type'] == "leaveE"){
          obj.isParent = false
          delete obj['children']
        }
        if(obj['children']){
          for(let j=0;j<obj['children'].length;j++){
            this.processCharacter(obj['children'][j])
          }
        }
      }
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
      // if(treeNode.path !='/mnt/nas_data' && treeNode.children == undefined){
      //   let path = treeNode.path
      //   datadir(path).then(res=>{
      //     let newZNodes = []
      //     if(res.dir.length !=0){
      //       res.dir.forEach((item,index)=>{
      //         newZNodes.push({
      //           name:item,
      //           path:treeNode.path+'/'+item,
      //           isParent:true,
      //           type:'folder',
      //           index:index
      //         })
      //       })
      //     }
      //     if(res.file.length !=0){
      //       res.file.forEach((item,index)=>{
      //         newZNodes.push({
      //           name:item.name,
      //           path:treeNode.path+'/'+item.name,
      //           isParent:false,
      //           size:item.size,
      //           type:'file',
      //           modified_time:item.modified_time,
      //           index:index
      //         })
      //       })
      //     }
      //     if(res.dir.length ==0 && res.file.length ==0){
      //       this.$message({
      //         message: '没有下级文件',
      //         type: 'warning'
      //       });
      //     }
      //     var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      //     zTree.addNodes(treeNode, newZNodes);
      //   })
      // }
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
      aObjsiz.append(
        `<div class="scene_total">
          <div class="scene_total_item" style="width:150px">
            ${treeNode.scene_info_count.scene_count  !== undefined ? treeNode.scene_info_count.scene_count : "" }
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.duration  == undefined ?'': treeNode.scene_info_count.duration   == null ?'':treeNode.scene_info_count.duration }
          </div>
          <div class="scene_total_item" style="width:180px">
            ${treeNode.scene_info_count.f_per_100  !== undefined ? treeNode.scene_info_count.f_per_100 : "" }
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.version  == undefined ? '' :treeNode.scene_info_count.version  == null ? '' :treeNode.scene_info_count.version  }
          </div>

        </div>`
      );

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
      console.log(treeNode,'treeNode')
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
#sceneTree{
  padding:10px;
  font-size:14px;
  height: calc(100vh - 85px);
  background-color:rgb(240, 242, 245);
  overflow: hidden;
  .el-card{
    height: calc(100% - 10px);
    .el-card__body{
      height: calc(100% - 30px);
      .tree_container{
        height: 100%;
        overflow: auto;
        #treeDemo{
          margin-bottom: 25px !important;
        }
      }
    }
  }
  .level2{
    position: relative;
  }
  #treeDemo li{
    position: relative;
  }
  .scene_total{
    display: flex;
    div{
      text-align: center;
    }
    position: absolute;
    left: 300px;
    top: 2px;
  }
  .level1{
    position: relative;
    .scene_total{
      display: flex;
      div{
        text-align: center;
      }
      position: absolute;
      left: 282px;
      top: 2px;
    }
  }
  .level2{
    position: relative;
    .scene_total{
      display: flex;
      div{
        text-align: center;
      }
      position: absolute;
      left: 264px;
      top: 2px;
    }
  }
  .center_docu:hover{
    background: rgb(176, 176, 177);
  }
  // .scene_total_item{
  //   height: 18px;
  //   border-right: 1px solid #cccccc;
  // }
  .level3{
    position: relative;
    .scene_total{
      display: flex;
      div{
        text-align: center;
      }
      position: absolute;
      left: 246px;
      top: 2px;
    }
  }
  .level3:hover{
    background: rgb(176, 176, 177);
  }
  .level4{
    position: relative;
    .scene_total{
      display: flex;
      div{
        text-align: center;
      }
      position: absolute;
      left: 228px;
      top: 2px;
    }
  }
  .level5{
    position: relative;
    .scene_total{
      display: flex;
      div{
        text-align: center;
      }
      position: absolute;
      left: 208px;
      top: 2px;
    }
  }
  #header_title{
    display: flex;
    justify-content: space-between;
    color: rgb(105, 104, 104);
    // border-bottom: solid 1px rgba(175, 174, 174,.5);
    .header_title_left{
      width: 310px;
      padding: 2px 15px;
      text-align: center;
      border-left: 2px solid rgba(175, 174, 174,.2);
    }
    .header_title_right{
      display: flex;
      flex: 1;
      div{
        border-right: 2px solid rgba(175, 174, 174,.2);
        padding: 2px 15px;
        text-align: center;
      }
      div:first-child{
        border-left: 2px solid rgba(175, 174, 174,.2);
      }
    }

  }
}
</style>
