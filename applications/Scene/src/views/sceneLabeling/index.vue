<template>
  <div id="scenelabeling">
    <div class="labeling-header">
      <el-card class="box-card">
        <span style="margin-right:10px">
          <label>trip ID:</label>
          <el-select v-model="isFromTrip" size="mini" @change="selectTrip" filterable :placeholder="$store.getters.language === 'zh'?'请选择':'Please select'">
            <el-option
              v-for="item in FromTripList"
              :key="item.trip_id"
              :label="item.trip_id"
              :value="item.trip_id">
            </el-option>
          </el-select>
        </span>
        <span style="margin-right:10px">
          <label>
            <!-- 文件名: -->
            {{$t('sceanrioBank.filename')}}
          </label>
          <el-select v-model="fileId" size="mini" @change="selectFile" :placeholder="$store.getters.language === 'zh'?'请选择':'Please select'">
            <el-option
              v-for="item in fileList"
              :key="item.file_id"
              :label="item.file_name"
              :value="item.file_name">
            </el-option>
          </el-select>
        </span>
        <span style="margin-right:10px">

          <label>
            <!-- 组名: -->
            {{$t('sceanrioBank.groupname')}}
          </label>

          <el-select v-model="isToGroup" @change="selectGroup" size="mini" :placeholder="$store.getters.language === 'zh'?'请选择':'Please select'">
            <el-option
              v-for="item in ToGroupList"
              :key="item.scene_group_id"
              :label="item.scene_group_name"
              :value="item.scene_group_id">
            </el-option>
          </el-select>
        </span>

        <!-- <span style="margin-right:10px">
          <label>当前标签:</label>
          <el-input
            :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'"
            v-model="scene_name"
            size="mini"
            style="width:150px"
            :disabled="true">
            <template slot="append">选择</template>
          </el-input>
        </span> -->

        <span class="sceneBox" style="margin-right:10px">

          <label>
            <!-- 当前标签: -->
            {{$t('sceanrioBank.currentTagging')}}

          </label>

          <input type="text" id="key" @blur="inputfocus('blur',false)" @focus="inputfocus('focus',true,$event)" :value="(($store.getters.language=='zh')?scene_name.name:scene_name.code_name)" class="empty" :placeholder="$store.getters.language === 'zh'?'请选择':'Please select'" autocomplete="off" />
        </span>
      </el-card>
    </div>
    <!-- 场景标注 场景树  -->
    <el-card class="select_tree" @click.native.self="toggleBox(false)" shadow="always" v-show="isSetect">
      <div id="treeDemo" class="ztree"></div>
    </el-card>

    <div class="top-content">
      <el-card class="box-card video-box">
        <videoConent :isStop="isStop" :videoSrc="Video_info.lidar_video" @controlVideo="controlVideo" @getVideoTime="getVideoTime" type='lidar_video' v-if="isSrc"/>
      </el-card>
      <el-card class="box-card label-box">
        <div style="padding-bottom:5px">
          <!-- 触发 -->
          <el-button type="success" size="mini" @click="openDialog()" plain>{{$t('sceanrioBank.trigger2')}}</el-button>
          <!-- <span style="margin-left:20px">
            <label style="font-size:13px">物体 ID:</label>
            <el-select style="width:100px" v-model="ObjId" size="mini" filterable :placeholder="$store.getters.language === 'zh'?'请选择':'Please select'">
              <el-option
                v-for="item in ObjIdList"
                :key="item"
                :label="item"
                :value="item">
              </el-option>
            </el-select>
          </span> -->
        </div>
        <labelingTable :mark_list="mark_list" @deleteList='deleteList' :fileId="fileId" :isFromTrip="isFromTrip" v-if="isSrc" />
      </el-card>
    </div>
    <div class="center-content">
      <el-card class="box-card video-box">
        <videoConent :isStop="isStop" :videoSrc="Video_info.camera_video_front" :controlVideoStatus="controlVideoStatus" :isTimeupdate="timeupdate" type='camera_video_front' v-if="isSrc"/>
      </el-card>
      <el-card class="box-card label-box">
        <!-- <labelingChart /> -->
      </el-card>
    </div>

    <labelingDialog :videoTime="videoTime" :dialogInfo="dialogInfo" @setObjId="getObjId" v-if="dialogInfo.dialogVisible" />

    <el-dialog
      title="提示"
      :visible.sync="repeat.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>{{repeat.info}}</span>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="mini" @click="repeat.dialogVisible = false">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import videoConent from './video/video.vue'
import labelingTable from './components/labelingTable.vue'
import labelingChart from './components/labelingChart.vue'
import labelingDialog from './components/openDialog.vue'
import { mark_trip_list , trip_file_list , scene_group_list,tree_scene_info , mark_scene_list , mark_scene_add } from '@/api/scenario'

import './ztree/js/jquery.ztree.all.min.js'
import './ztree/js/jquery.ztree.exhide.min.js'
import './ztree/demo/js/fuzzysearch.js'
import './ztree/css/zTreeStyle/zTreeStyle.css'
export default {
  components:{
    videoConent,
    labelingTable,
    labelingChart,
    labelingDialog
  },
  data(){
    return{
      repeat:{
        dialogVisible:false
      },
      dialogInfo:{
        dialogVisible: false,
        restaurants:[]
      },
      FromTripList:[

      ],
      ToGroupList:[

      ],
      mark_list:[],
      fileList:[],
      ObjId:'',
      ObjIdList:[],
      isFromTrip:'',
      isToGroup:'',
      fileId:'',
      scene_name:{
        name:"切入",
        scene_node_id:5,
        code_name: "CutIn"
      },
      //场景标签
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
          chkStyle: "radio",
          radioType: "all"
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
      zNodes:[],
      isSetect:false, //当前选中显示开关
      isSrc:false,
      isStop:false,
      videoTime:'',
      timeupdate:0,
      controlVideoStatus:'',
      pagination:{
        limit:999999999,
        offset:0
      },
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    lang(val){
      console.log(val,'val')
      if(val !== 'zh'){
        this.setting.data.key.name = 'code_name'
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
      }else{
        this.setting.data.key.name = 'name'
        let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        treeObj.expandAll(true);
      }
    }
  },
  created(){

    tree_scene_info().then(res=>{
      this.processCharacter(res.message)
      this.zNodes = res.message


      if(this.$store.getters.language !== 'zh'){
        this.setting.data.key.name = 'code_name'

      }else{
        this.setting.data.key.name = 'name'
      }

      let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      treeObj.expandAll(true);
      this.fuzzySearch('treeDemo','#key',null,true);




    }).catch(err=>{
      console.log(err)
    })
    mark_trip_list().then(res=>{
      this.FromTripList = res.message
      this.isFromTrip = res.message[0].trip_id
      trip_file_list(this.isFromTrip).then(file_res=>{
        this.fileList = file_res.message
        this.fileId = file_res.message[0].file_name

        scene_group_list(this.pagination).then(res=>{
          this.ToGroupList = res.results
          this.isToGroup =res.results[0].scene_group_id
          let options = {
            scene_group_id:this.isToGroup,
            trip_id:this.isFromTrip,
            scene_tree_id:this.scene_name.scene_node_id,
            file_name:this.fileId
          }
          mark_scene_list(options).then(res=>{
            this.mark_list = res.message.mark_list
            this.Video_info = res.message.video
            this.isSrc = true
            this.dialogInfo.trip_id = this.isFromTrip
            this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
            this.dialogInfo.file_name = this.fileId
          }).catch(err=>{
            console.log(err)
          })
        }).catch(err=>{
          console.log(err)
        })
      }).catch(err=>{
        console.log(err)
      })
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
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
    controlVideo(e){
      this.controlVideoStatus = e
    },
    getVideoTime(e){
      this.timeupdate = e
      this.videoTime = parseInt(e)
      this.dialogInfo.videoTime = this.videoTime
    },
    selectTrip(){
      trip_file_list(this.isFromTrip).then(file_res=>{
        this.fileList = file_res.message
        this.fileId = file_res.message[0].file_name
        scene_group_list(this.pagination).then(res=>{

          this.ToGroupList = res.results
          this.isToGroup =res.results[0].scene_group_id
          let options = {
            scene_group_id:this.isToGroup,
            trip_id:this.isFromTrip,
            scene_tree_id:this.scene_name.scene_node_id,
            file_name:this.fileId
          }
          mark_scene_list(options).then(res=>{
            this.mark_list = res.message.mark_list
            this.Video_info = res.message.video
            this.isSrc = true
            this.dialogInfo.trip_id = this.isFromTrip
            this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
            this.dialogInfo.file_name = this.fileId
          }).catch(err=>{
            console.log(err)
          })
        }).catch(err=>{
          console.log(err)
        })
      }).catch(err=>{
        console.log(err)
      })
    },
    selectFile(){
      let options = {
        scene_group_id:this.isToGroup,
        trip_id:this.isFromTrip,
        scene_tree_id:this.scene_name.scene_node_id,
        file_name:this.fileId
      }
      mark_scene_list(options).then(res=>{
        this.mark_list = res.message.mark_list
        this.Video_info = res.message.video
        this.isSrc = true
        this.dialogInfo.trip_id = this.isFromTrip
        this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
        this.dialogInfo.file_name = this.fileId
      }).catch(err=>{
        console.log(err)
      })
    },
    selectGroup(){
      let options = {
        scene_group_id:this.isToGroup,
        trip_id:this.isFromTrip,
        scene_tree_id:this.scene_name.scene_node_id,
        file_name:this.fileId
      }
      mark_scene_list(options).then(res=>{
        this.mark_list = res.message.mark_list
        this.Video_info = res.message.video
        this.isSrc = true
        this.dialogInfo.trip_id = this.isFromTrip
        this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
        this.dialogInfo.file_name = this.fileId
      }).catch(err=>{
        console.log(err)
      })
    },
    inputfocus(v,bool,event){
      if(bool){
        let top = event.currentTarget.getBoundingClientRect().top;
        let left = event.currentTarget.getBoundingClientRect().left;
        $('.select_tree').css('left',left)
        $('.select_tree').css('top',top+30)
        this.isSetect = bool
      }
    },
    deleteList(e){
      let options = {
        scene_group_id:this.isToGroup,
        trip_id:this.isFromTrip,
        scene_tree_id:this.scene_name.scene_node_id,
        file_name:this.fileId
      }
      mark_scene_list(options).then(res=>{
        this.mark_list = res.message.mark_list
        this.Video_info = res.message.video
        this.isSrc = true
        this.dialogInfo.trip_id = this.isFromTrip
        this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
        this.dialogInfo.file_name = this.fileId
      }).catch(err=>{
        console.log(err)
      })
    },
    toggleBox(bool){
      console.log(bool,'bool')
      this.isSetect = bool
    },
    openDialog(){
      this.isStop =true
      this.dialogInfo.dialogVisible = true
    },
    handleClose(done) {
      this.repeat.dialogVisible = false
      done();
    },
    getObjId(e){
      if(!e){
        this.$message($store.getters.language === 'zh'?'取消打标':'Cancel marking');
      }else{
        let isRepeat = false
        for(let item of this.ObjIdList){
          if(item == e){
            isRepeat = true
          }
        }
        if(!isRepeat){
          this.ObjIdList.push(e)
          this.ObjId = e
        }else{
          this.ObjId = e
        }

        let options ={
          trip_id:this.isFromTrip,
          scene_group_id:this.isToGroup,
          scene_tree_id:this.scene_name.scene_node_id,
          trigger_time:this.videoTime,
          obj_id:e,
          file_name: this.fileId,
          create_route:'UI'
        }
        mark_scene_add(options).then(res=>{
          console.log(res, 'mark_scene_add')
          let options = {
            scene_group_id: this.isToGroup,
            trip_id: this.isFromTrip,
            scene_tree_id: this.scene_name.scene_node_id,
            file_name: this.fileId
          }
          mark_scene_list(options).then(res => {
            this.mark_list = res.message.mark_list
            this.Video_info = res.message.video
            this.isSrc = true
            this.dialogInfo.trip_id = this.isFromTrip
            this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
            this.dialogInfo.file_name = this.fileId
          }).catch(err => {

            console.log(err)
          })

        }).catch(err => {
          this.repeat.dialogVisible = true
          console.log(err, 'err')
          this.repeat.info = err.error_message;
          //
        })
      }
      this.isStop = false
    },
    freshArea:function(){
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },
    zTreeOnCheck:function(event, treeId, treeNode) {
      console.log(treeNode,treeNode.oldname,'treeNode');
      var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      if(treeNode.isParent){
        zTree.checkNode(treeNode, false, false, false);
        this.scene_name={}
      }else if(!treeNode.isParent){
        if(treeNode.checked){
          if(treeNode.isSearch){
            this.scene_name = {
              name:treeNode.oldname,
              code_name:treeNode.code_name,//增加一个英文
              scene_node_id:treeNode.scene_node_id
            }
          }else{
            this.scene_name = {
              name:treeNode.name,
              code_name:treeNode.code_name,//增加一个英文显示
              scene_node_id:treeNode.scene_node_id
            }
          }
          let options = {
            scene_group_id:this.isToGroup,
            trip_id:this.isFromTrip,
            scene_tree_id:this.scene_name.scene_node_id,
            file_name:this.fileId
          }
          mark_scene_list(options).then(res=>{
            this.mark_list = res.message.mark_list
            this.Video_info = res.message.video
            this.isSrc = true
            this.dialogInfo.trip_id = this.isFromTrip
            this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
            this.dialogInfo.file_name = this.fileId
          }).catch(err=>{
            console.log(err)
          })
          this.isSetect = false
        }else{
          this.scene_name={}
        }
      }
      return false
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
      // aObjsiz.append(
      //   `<div class="scene_total">
      //     <div class="scene_total_item" style="width:150px">
      //       ${treeNode.scene_info_count.scene_count  !== undefined ? treeNode.scene_info_count.scene_count : "" }
      //     </div>
      //     <div class="scene_total_item" style="width:100px">
      //       ${treeNode.scene_info_count.duration  !== undefined ? treeNode.scene_info_count.duration : "" }
      //     </div>
      //     <div class="scene_total_item" style="width:100px">
      //       ${treeNode.scene_info_count.f_per_100  !== undefined ? treeNode.scene_info_count.f_per_100 : "" }
      //     </div>
      //   </div>`
      // );
    },
    beforeClick:function(treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      if(treeNode.isParent){
        this.scene_name={}
      }else if(!treeNode.isParent){
        if(treeNode.checked){
          zTree.checkNode(treeNode, !treeNode.checked, false, false);
          this.scene_name = {}
        }else{
          zTree.checkNode(treeNode, !treeNode.checked, true, true);
          if(treeNode.isSearch){
            this.scene_name = {
              name:treeNode.oldname,
              code_name:treeNode.treeNode,//增加一个英文
              scene_node_id:treeNode.scene_node_id
            }
          }else{
            this.scene_name = {
              name:treeNode.name,
              code_name:treeNode.treeNode,//增加一个英文
              scene_node_id:treeNode.scene_node_id
            }
          }
          let options = {
            scene_group_id:this.isToGroup,
            trip_id:this.isFromTrip,
            scene_tree_id:this.scene_name.scene_node_id,
            file_name:this.fileId
          }
          mark_scene_list(options).then(res=>{
            this.mark_list = res.message.mark_list
            this.Video_info = res.message.video
            this.isSrc = true
            this.dialogInfo.trip_id = this.isFromTrip
            this.dialogInfo.scene_tree_id = this.scene_name.scene_node_id
            this.dialogInfo.file_name = this.fileId
          }).catch(err=>{
            console.log(err)
          })
          this.isSetect = false
        };

      }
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
body{
  padding-right: 0 !important
}
</style>

<style lang="scss">
body{
  padding-right: 0 !important
}
#scenelabeling{
  padding:10px;
  font-size:14px;
  height: 90vh;
  background-color:rgb(240, 242, 245);
  overflow: auto;
  .sceneBox{
    // position: relative;
  }
  .el-dialog__body{
    padding: 15px;
  }
  #key{
    font-size: 12px;
    height: 28px;
    line-height: 28px;
    border-radius: 4px;
    border: 1px solid #DCDFE6;
    padding: 0 15px;
  }
  .select_tree{
    max-height: 70vh;
    overflow: auto;
    position: fixed;
    z-index: 99999;
  }
  .labeling-header{
    .el-card__body{
      padding: 10px;
    }
    margin-bottom: 3px;
  }
  .top-content,.center-content{
    width: 100%;
    display: flex;
    justify-content: space-between;
    .video-box{
      width: 65%;
    }
    .label-box{
      width: calc(35% - 3px);
    }
    .el-card__body{
      height: 100%;
    }
  }
  .center-content{
    margin-top: 3px;
  }
  .el-input-group__append{
    cursor:pointer
  }
  .el-input-group__append:hover{
    color:#5b5b5c;
    border: 1px solid #5b5b5c
  }
}
</style>
