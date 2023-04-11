<template>
  <div>
    <!-- datas modal box -->
    <el-dialog v-if="tree_scene_infos_params.code_name =='carRoads'" :title="$t('sceanrioBank.Searchcriteriasetting')"
      :visible.sync="transmit.dialogVisiblenew" width="300px" top="10px" :cell-style="changeCellStyle"
      append-to-body
      :before-close="handleClose">

      <!-- ztree -->
      <div class="tree_container" v-if="transmit.dialogVisiblenew">
        <div v-if="tree_scene_infos_params.code_name =='carRoads'">
          <!-- 20个格子 -->
          <div v-for="(itmes,i) in jggList" :key="i">
            <el-row>
              <el-col :span="3">
                <div class="grid-content ">
                  {{(i-12)*-1}}
                </div>
              </el-col>


              <el-col :span="18">
                <div class="grid-content">
                  <el-col :span="8" v-for="(item,j) in itmes" class="jgg" :key="j">
                    <div :class="{ active: item.checked,ego: (item.x == item.y && item.x == 0)}" @click="clickLi(i,j)">
                      {{ (item.x == item.y && item.x==0)?'EGO':''}}
                    </div>
                  </el-col>
                </div>
              </el-col>


            </el-row>

          </div>
          <el-row>
            <el-col :span="3">
              .
            </el-col>
            <el-col :span="18">
              <el-col :span="8" v-for="(item,i) in 3" class="jggdiv" :key="i">
                {{i-1}}
              </el-col>
            </el-col>
          </el-row>
        </div>
        <div v-else id="treeDemo" class="ztree"></div>

      </div>
      <!-- ztree -->

      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="transmit.dialogVisiblenew = false">{{ $t('sceanrioBank.cancel') }}</el-button>
        <el-button size="mini" type="primary" @click="submitHandle()">{{ $t('sceanrioBank.confirm') }}</el-button>
      </span>
    </el-dialog>
    <el-dialog v-else :title="$t('sceanrioBank.Searchcriteriasetting')" :visible.sync="transmit.dialogVisiblenew"
      max-width="800px" top="10px" :cell-style="changeCellStyle" :before-close="handleClose">

      <!-- ztree -->
      <div class="tree_container" v-if="transmit.dialogVisiblenew">
        <div v-if="tree_scene_infos_params.code_name =='carRoads'">
          <!-- 20个格子 -->
          <div v-for="(itmes,i) in jggList" :key="i">
            <el-row>
              <el-col :span="1">
                <div class="grid-content ">
                  {{(i-12)*-1}}
                </div>
              </el-col>


              <el-col :span="4">
                <div class="grid-content">
                  <el-col :span="8" v-for="(item,j) in itmes" class="jgg" :key="j">
                    <div :class="{ active: item.checked,ego: (item.x == item.y && item.x == 0)}" @click="clickLi(i,j)">
                      {{ (item.x == item.y && item.x==0)?'EGO':''}}
                    </div>
                  </el-col>
                </div>
              </el-col>


            </el-row>

          </div>
          <el-row>
            <el-col :span="1">
              .
            </el-col>
            <el-col :span="4">
              <el-col :span="8" v-for="(item,i) in 3" class="jggdiv" :key="i">
                {{i-1}}
              </el-col>
            </el-col>
          </el-row>
        </div>
        <div v-else id="treeDemo" class="ztree"></div>

      </div>
      <!-- ztree -->

      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="transmit.dialogVisiblenew = false">{{ $t('sceanrioBank.cancel') }}</el-button>
        <el-button size="mini" type="primary" @click="submitHandle()">{{ $t('sceanrioBank.confirm') }}</el-button>
      </span>
    </el-dialog>


  </div>
</template>

<script>
import { tree_scene_infos } from '@/api/scenario'
// tree
import '@/views/scenario/ztree/js/jquery.ztree.all.min.js'
import '@/views/scenario/ztree/js/jquery.ztree.exhide.min.js'
import '@/views/scenario/ztree/demo/js/fuzzysearch.js'
import '@/views/scenario/ztree/css/zTreeStyle/zTreeStyle.css'

export default {
  props: {
    // dialog显示状态
    transmit: {

    },
    // 场景搜索条件 请求参数 （{}）
    tree_scene_infos_params: {

    },
    // 环境、物体、主车搜索
    tree_scene_infos_params_parents: '',
    //回显 对应节点id
    echoCheckedID:[],
  },
  data() {
    return {
       // 九宫格
      // items: ['内容1', '内容2', '内容3'],

      // 列表
      jggList: [[{ checked: true }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }], [{ checked: false }]],

      // 九宫格结束
      checkedIds:[],//当前选中id
      checkedNames: [], //当前选中名称
      checkedValues:[],//当前选中英文名
      // ztree
      filterText: '',
      data: [],
      treeNodeId: '',
      treeNode: [],
      searchInput: '',
      hiddenNodes: [],
      chengeArr: [],//选中的列表
      scenarioFileMatchingData: {
        dialogVisiblenew: false,
        data: []
      },
      setting: {
        check: {
            enable: true,
            chkStyle: 'radio',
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
      datas: {},
      zNodes: [
        {
          name: '亮道跟节点',
          path: 'c:\\liangdao\\scene',
          isParent: true,
          children: [
            {
              name: '单车行为',
              path: 'c:\\liangdao\\scene',
              total: 40,
              isParent: true,
              children: [
                {
                  name: '物体换道',
                  path: 'c:\\liangdao\\scene',
                  isParent: false,
                  total: 25,
                  type: 'folder'
                }, {
                  name: '前方无车',
                  path: 'c:\\liangdao\\scene',
                  isParent: false,
                  total: 115,
                  type: 'folder'
                }
              ]
            }, {
              name: '多车被动交互',
              path: 'c:\\liangdao\\scene',
              isParent: true,
              children: [

              ]
            }, {
              name: '环境大类',
              path: 'c:\\liangdao\\scene',
              isParent: true,
              children: [
                {
                  name: '周围物体密度',
                  path: 'c:\\liangdao\\scene',
                  isParent: true,
                  children: [
                    {
                      name: '15.[0,5]',
                      path: 'c:\\liangdao\\scene',
                      isParent: false,
                      type: 'folder',
                      icon: require('../ztree/css/zTreeStyle/img/diy/3.png')
                    }, {
                      name: '16.[0-10]',
                      path: 'c:\\liangdao\\scene',
                      isParent: false,
                      type: 'folder',
                      icon: require('../ztree/css/zTreeStyle/img/diy/3.png')
                    }
                  ]
                }, {
                  name: '行人密度',
                  path: 'c:\\liangdao\\scene',
                  isParent: true,
                  children: [
                    {
                      name: '17.[0,5]',
                      path: 'c:\\liangdao\\scene',
                      isParent: false,
                      type: 'folder',
                      icon: require('../ztree/css/zTreeStyle/img/diy/3.png')
                    }, {
                      name: '18.[0-10]',
                      path: 'c:\\liangdao\\scene',
                      isParent: false,
                      type: 'folder',
                      icon: require('../ztree/css/zTreeStyle/img/diy/3.png')
                    }
                  ]
                },
              ]
            },
          ]
        }
      ],
      // ztree end
      // tree 选项
      defaultProps: {
        children: 'children',
        // label: ((this.$store.getters.language =='zh')?'code_name':'code_name')
        label:'name'
      },
      // tree

      event: [
        { value: 'obj' }
      ],
      semanticsValue: '',
      eventValue: '',
      tableData: [],
      param: [],
      stat: [],
      labelShow: false,
      datas: []
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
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
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  created() {
    for (let i = 0; i < 20; i++) { //20行
      for (let j = 0; j < 3; j++) { //3列
        let y = (i - 12) * -1
        let x = j - 1
        this.jggList[i][j] = {}
        this.jggList[i][j] = { 'x': x, 'y': y, 'checked': false }
      }
    }
    console.log(this.jggList,'九宫格数据');

    let tree_scene_infos_params = this.tree_scene_infos_params;
    // 获取道路情况等~
    tree_scene_infos(tree_scene_infos_params).then(res => {
      this.setNocheck(res.results.children)
      if(this.lang !== 'zh'){
        this.setting.data.key.name = 'code_name'
      }
      // 亮道 场景树
      $.fn.zTree.init($("#treeDemo"), this.setting, res.results.children);
      //获取ztree对象 回显使用
      var treeObj = $.fn.zTree.getZTreeObj("treeDemo")
      // if (undefined !== treeObj && undefined !== name) { //获取回显数据 是否回显
        for (let i = 0; i < this.echoCheckedID.length; i++) {
          const treeId = this.echoCheckedID[i];
          var node = treeObj.getNodesByParam("scene_node_id", treeId, null)[0];//根据id获取节点
          // console.log(node);
          treeObj.checkNode(node, true, true,true);//选中节点  第四个参数触发oncheck
          treeObj.expandNode(node, true, true, true);//展开选中节点
        }
      // }
    }).catch(err => {
      console.log(err)
    })
    return


    console.log('ceeate');
    let res = {};
    res.message = this.dialogdata.children
    this.processCharacter(res.message)
    this.zNodes = res.message
    let treeObj = $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes)
    treeObj.expandAll(true);
    console.log(res, 'ceeated');
    console.log(this.dialogdata, 'dialogdata');
  },
  mounted() {

  },
  methods: {
    setNocheck(arg) {
      arg.forEach((item, index) => {
        if (item.isParent) {
          item.nocheck = true
          this.setNocheck(item.children)
        }
      })
    },
    clickLi(i, j) {
      console.log(this.jggList[i][j], '点击');

      let y = (i - 12) * -1
      let x = j - 1
      if (x==y&&x==0) {
        return
      }

      this.jggList[i][j].checked = !this.jggList[i][j].checked
      // this.$set(this.jggList[i][j], 'checked', this.jggList[i][j].checked)

      // this.jggList[i][j] = { 'x': x, 'y': y, 'checked': state }
      this.$forceUpdate() //强制刷新

    },
    // ztree
    processCharacter(obj) {
      for (var i in obj) {
        if (obj['node_type'] == "valueE") {
          obj['icon'] = require('../ztree/css/zTreeStyle/img/diy/3.png')
        }
        for (let j = 0; j < obj['children'].length; j++) {
          this.processCharacter(obj['children'][j])
        }
      }
    },
    freshArea: function () {
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },

    zTreeOnCheck: function (event, treeId, treeNode) {
      console.log(treeNode);

      // console.log('选中', event,'event', treeId, 'trddid',treeNode,'treenode');
      var zTree = $.fn.zTree.getZTreeObj("treeDemo"),
        checkCount = zTree.getCheckedNodes(true).length,
        nocheckCount = zTree.getCheckedNodes(false).length,
        chengeNode = zTree.getCheckedNodes(true),
        changeCount = zTree.getChangeCheckedNodes().length;

      var checkedNames = [], checkedIds = [], checkedValues = [];
      for (var i = 0; i <= zTree.getCheckedNodes(true).length - 1; i++) {
        // 物体类型要使用code_name 其他使用scene_node_id--------need to do
        // if (this.tree_scene_infos_params.code_name == 'Object') { //物体类型特殊处理 不要id 要name
        //   // alert('物体类型')
        //   checkedIds.push(zTree.getCheckedNodes(true)[i].code_name);
        // } else {
        //   checkedIds.push(zTree.getCheckedNodes(true)[i].scene_node_id);
        // }
        checkedIds.push(zTree.getCheckedNodes(true)[i].scene_node_id);//选中ID
        checkedNames.push(zTree.getCheckedNodes(true)[i].name); //中文显示
        checkedValues.push(zTree.getCheckedNodes(true)[i].code_name); //英文名-


      };

      this.chengeArr = []


      // chengeNode.forEach(item => {
      //   if (item.type == 'file') {
      //     this.chengeArr.push(item.path)
      //   }
      // })
      console.log(checkedIds, checkedNames,checkedValues, 'id&code_name---display_name');
      // 将选中数据用全局变量接收
      this.checkedIds = checkedIds
      this.checkedNames = checkedNames
      this.checkedValues = checkedValues

      // console.log(this.chengeArr, '选中数组');

    },
    zTreeBeforeExpand(treeId, treeNode) {
      if (treeNode.path != '/mnt/nas_data' && treeNode.children == undefined) {
        let path = treeNode.path
        datadir(path).then(res => {
          let newZNodes = []
          if (res.dir.length != 0) {
            res.dir.forEach((item, index) => {
              newZNodes.push({
                name: item,
                path: treeNode.path + '/' + item,
                isParent: true,
                type: 'folder',
                index: index
              })
            })
          }
          if (res.file.length != 0) {
            res.file.forEach((item, index) => {
              newZNodes.push({
                name: item.name,
                path: treeNode.path + '/' + item.name,
                isParent: false,
                size: item.size,
                type: 'file',
                modified_time: item.modified_time,
                index: index
              })
            })
          }
          if (res.dir.length == 0 && res.file.length == 0) {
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
    onRightClick: function (event, treeId, treeNode) {
      $("#rMenu").show()
      if (!treeNode && event.target.tagName.toLowerCase() != "button" && $(event.target).parents("a").length == 0) {
        this.showRMenu("root", event.clientX, event.clientY);
      } else if (treeNode && !treeNode.noR) {
        this.showRMenu("node", event.clientX, event.clientY);
      }
      this.treeNodeId = treeNode.tId
      this.treeNode = treeNode
    },
    showRMenu: function (type, x, y) {
      $("#rMenu ul").show();
      const isToken = Cookies.get('sidebarStatus')
      if (isToken == 1 || isToken == null) {
        $("#rMenu").css({ "top": y - 80 + "px", "left": x - 205 + "px", "visibility": "visible" });
      } else {
        $("#rMenu").css({ "top": y - 80 + "px", "left": x - 40 + "px", "visibility": "visible" });
      }
      $("body").bind("mousedown", this.onBodyMouseDown);
    },
    hideRMenu: function () {
      if ($("#rMenu")) $("#rMenu").css({ "visibility": "hidden" });
      $("body").unbind("mousedown", this.onBodyMouseDown);
    },
    onBodyMouseDown: function (event) {
      if (!(event.target.id == "rMenu" || $(event.target).parents("#rMenu").length > 0)) {
        $("#rMenu").css({ "visibility": "hidden" });
      }
    },
    addDiyDom: function (treeId, treeNode) {
      return
      var aObjsiz = $("#" + treeNode.tId + " ");
      aObjsiz.append(
        `<div class="scene_total">
          <div class="scene_total_item" style="width:150px">
            ${treeNode.scene_info_count.scene_count !== undefined ? treeNode.scene_info_count.scene_count : ""}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.duration == undefined ? '' : treeNode.scene_info_count.duration == null ? '' : treeNode.scene_info_count.duration}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.f_per_100 !== undefined ? treeNode.scene_info_count.f_per_100 : ""}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.version == undefined ? '' : treeNode.scene_info_count.version == null ? '' : treeNode.scene_info_count.version}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.accuracy == undefined ? '' : treeNode.scene_info_count.accuracy == null ? "" : parseFloat(treeNode.scene_info_count.accuracy * 100).toFixed(2) + '%'}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.recall == undefined ? '' : treeNode.scene_info_count.recall == null ? "" : parseFloat(treeNode.scene_info_count.recall * 100).toFixed(2) + ' %'}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.far == undefined ? '' : treeNode.scene_info_count.far == null ? "" : parseFloat(treeNode.scene_info_count.far * 100).toFixed(2) + ' %'}
          </div>
          <div class="scene_total_item" style="width:100px">
            ${treeNode.scene_info_count.fnr == undefined ? '' : treeNode.scene_info_count.fnr == null ? "" : parseFloat(treeNode.scene_info_count.fnr * 100).toFixed(2) + ' %'}
          </div>
        </div>`
      );
    },
    beforeClick: function (treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      zTree.checkNode(treeNode, !treeNode.checked, true, true);

      return false;
    },
    addHoverDomrMenu: function (treeNode, treeNodeId) {
      var sObj = $("#" + treeNodeId)
      var zTree = $.fn.zTree.getZTreeObj("treeDemo");
      zTree.addNodes(treeNode, { id: (100), pId: treeNodeId, name: "新建节点" });
      $("#rMenu").hide()
    },
    addHoverDom: function (treeId, treeNode) {
      if (treeNode.isParent == false) {

      }
      //console.log(treeNode, 'treeNode')
    },
    removeHoverDom: function (treeId, treeNode) {
      $("#addBtn_" + treeNode.tId).unbind().remove();
    },
    setRemoveTitle: function (treeId, treeNode) {
      return treeNode.isParent ? "删除父节点" : "删除叶子节点";
    },
    setRenameTitle: function (treeId, treeNode) {
      return treeNode.isParent ? "编辑父节点名称" : "编辑叶子节点名称";
    },
    deleteNodeBefore: function (treeId, treeNode) {
      var zTree = $.fn.zTree.getZTreeObj(treeId);
      this.$confirm('此操作将永久删除该文件22, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message({
          type: 'success',
          message: '删除成功!'
        });
        zTree.removeNode(treeNode)
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
        return false
      });
      return false
    },
    //自定义业务逻辑 暂定
    zTreeBeforeEditName: function (treeId, treeNode) {

    },
    filter(searchInput) {
      $.fn.zTree.init($("#treeDemo"), this.setting, this.zNodes);
    },
    getScenarioFileMatchingData(v) {

    },
    zTreeBeforeCheck(treeId, treeNode) {
      return !treeNode.isParent;//当是父节点 返回false 不让选取
    },
    // ztree end

    //tree 单选
    handleCheckChange(data, checked, tree) {

      console.log(data, checked,tree,'111');
      if (checked) {
        this.currentNodeData.scene_node_id = data.scene_node_id
        this.$refs.treeList.setCheckedNodes([data.scene_node_id])
      }
    },
    handleNodeClick(data) {
      console.log(data);
    },
    handleClose(done) {
      this.transmit.dialogVisiblenew = false
    },
    changeCellStyle(row, column, rowIndex, columnIndex) {
      console.log(column)
    },

    // 确定选择当前
    submitHandle(val) {
      console.log('确定提交', 'submitHandle');
      // let from = this.tree_scene_infos_params.code_name.toLowerCase() //Road->road
      let from = this.tree_scene_infos_params.code_name //Road->road
      let parents = this.tree_scene_infos_params_parents
      // if (from == 'objdensity') { //与后端字段对应
      //   from = 'density'
      // }
      console.log(from, 'from----------------code_name--------------');
      // 获取数据并显示
      this.$emit('checkedValue', this.checkedIds, this.checkedNames, from, parents, this.checkedValues);
      console.log(this.checkedIds, this.checkedNames, from, parents, this.checkedValues);

      // 隐藏dialog
      this.transmit.dialogVisiblenew = false

      return
    }
  }
}
</script>

<style>
.el-tree .el-tree-node .is-leaf+.el-checkbox .el-checkbox__inner {
  display: inline-block;
}

.el-tree .el-tree-node .el-checkbox .el-checkbox__inner {
  display: none;
}


</style>

<style lang="scss">
#sceneTree{
  padding:10px;
  font-size:14px;
  height: calc(100vh - 50px - 35px);
  background-color:rgb(240, 242, 245);
  overflow: auto;
  .el-card{
    height: 100%;
    .el-card__body{
      height: 100%;
      .tree_container{
        height: 100%;
        overflow: auto;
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
<style scoped lang="scss">

  .bg-purple-dark {
    background: #99a9bf;
  }
  .bg-purple {
    background: #d3dce6;
  }
  .bg-purple-light {
    background: #e5e9f2;
  }
  .grid-content {
    border-radius: 4px;
    min-height: 33px;
    line-height: 26px;
    text-align: right;
    vertical-align: center;
  }
  .row-bg {
    padding: 0 0;
    background-color: #f9fafc;
  }

    .active {
      /* color: red; */
      background: #3366FF
    }
    .ego {
      /* color: red; */
      background: red
    }
    .jgg div{
      width: 100%;
      min-height: 33px;
      /* height: 100%; */
      border: solid;
      text-align: center;
      vertical-align: middle;

    }
    .jggdiv{
      text-align: center;
        vertical-align: middle;
    }
</style>

