<template>
  <div id="disk">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>文件目录树</span> -->
        <span>{{$t('new.fireDirTreeList')}}</span>

      </div>
      <!-- 筛选 -->
      <el-radio-group v-model="radioGroup1" @change="handleChange">
        <el-radio-button label='' key="0">{{ $t('new.all')}}</el-radio-button>
        <el-radio-button v-for="city in data_source_list" :label="city.name" :key="city.id">{{ (city.name ===
          'RECORDER') ? $t('new.RECORDER') : null
          || (city.name === "PRE_PROCESS") ? $t('new.PRE_PROCESS') : null || (city.name === "EDITER") ? $t('new.EDITER') : null ||
          (city.name
          === "SCENARIO") ? $t('new.SCENARIO') : null || (city.name === "SCENARIO_EXPORT") ? $t('new.SCENARIO_EXPORT') : null
          }}
        </el-radio-button>
      </el-radio-group>
      <div class="tripFiletreeInfo">
        <!-- 文件树 -->
        <!-- element tree -->
        <el-input :placeholder="$t('new.filtering')" v-model="filterText" style="width:700px">
        <template slot="prepend">
          <!-- 关键字(Trip、File、Topic) -->
          {{$t('new.keyword')}}
        </template>
        <el-button slot="append" icon="el-icon-search"></el-button>
        </el-input>

        <el-tree class="filter-tree" :data="data" :props="defaultProps" :filter-node-method="filterNode" ref="tree" lazy
          :load="loadNode" :highlight-current="true" :render-content="renderContent" @node-click="handleNodeClick"
          :expand-on-click-node="false">
        </el-tree>

      </div>
    </el-card>

  </div>
</template>

<script>
import { trip, file, topic } from '@/api/fileDirTree'
import '@/views/documentRetrieval/ztree/js/jquery.ztree.all.min.js'
import '@/views/documentRetrieval/ztree/js/jquery.ztree.exhide.min.js'
import '@/views/documentRetrieval/ztree/demo/js/fuzzysearch.js'
import '@/views/documentRetrieval/ztree/css/zTreeStyle/zTreeStyle.css'
import { data_source_system } from '@/api/trip'
export default {
  data() {
    return {
      label:'',
      // etree 数据
      filterText: '',
      data: [{
        id: 1,
        label: '一级 1',
        children: [{
          id: 4,
          label: '二级 1-1',
          children: [{
            id: 9,
            label: '三级 1-1-1'
          }, {
            id: 10,
            label: '三级 1-1-2'
          }]
        }]
      }, {
        id: 2,
        label: '一级 2',
        children: [{
          id: 5,
          label: '二级 2-1'
        }, {
          id: 6,
          label: '二级 2-2'
        }]
      }, {
        id: 3,
        label: '一级 3',
        children: [{
          id: 7,
          label: '二级 3-1'
        }, {
          id: 8,
          label: '二级 3-2'
        }]
      }],
      defaultProps: {
        children: 'children',
        label: 'label',
        isLeaf: 'leaf'
      },
      // etree 数据
      radioGroup1:'',
      data_source_list:[],//源系统列表
    }
  },
  created() {
    this.getTripFiletreeInfo() //获取数据并且渲染ztree

    data_source_system().then(res => {//获取源系统列表
      this.data_source_list = res.results
    })
  },
  methods: {
    handleNodeClick(data) {
      this.label = data.label
      // console.log(data,'dddddd');
    },
    // 剪切板
    copyToClip(ns,tips) {
      let _this = this
      // 等待数据写入label
      setTimeout(() => {
        _this.$copyText(_this.label).then(function (e) {
          // alert('Copied')
          _this.$message({
            message: '复制成功',
            type: 'success'
          });
          console.log(e)
        }, function (e) {
          // alert('Can not copy')
          console.log(e)
        })
      }, 0);

    },

    // 自定义 etree
    renderContent(h, { node, data, store }) {
      if (node.level !==2) {
        return (<span class="custom-tree-node">
          <span>{node.label}</span>
        </span>)
      }
      console.log(node, data,'nds');
      return (
        <span class="custom-tree-node">
          <span>{node.label}</span>
          <span>
            <el-button size="mini" type="text"
              v-clipboard:copy="label"
              v-clipboard:success="onCopy"
              v-clipboard:error="onError"
              on-click={(nl) => this.copyToClip(nl)}><i class="el-icon-document-copy"></i></el-button>
          </span>
        </span>);
    },
    onCopy() {
      alert('copy')
    },
    // 切换条件
    handleChange(e) {
      console.log('选择',e);
      console.log(this.radioGroup1,'radioGroup1')
      this.getTripFiletreeInfo()
    },
    // etree 过滤
    filterNode(value, data) {
      // console.log(value, data, '过滤');
      if (!value) return true;
      if (!data.label) {
        return  false
      }
      return data.label.indexOf(value) !== -1;

    },
    // etree 懒加载
    loadNode(node, resolve) {
      // console.log(node, resolve,'node leave');
      // if (node.level === 0) {
      //   return resolve([{ name: 'region' }]);
      // }
      if (node.level === 1) { //一级节点 获取trip下文件
        file(node.data.id,this.radioGroup1).then(res => {
          console.log(res);
          res.results.map((item, index) => {
            item.label = item.datauri //url重命名
            item.id = item.data_id
            // item.isParent = true
            return item
          })
          return resolve([...res.results]);
        }).catch(err => {
          console.log(err)
        })
      }

      // 二级节点 回去文件下topic topic
      if (node.level === 2) {
        topic(node.data.id).then(res => {
          console.log(res);
          res.results.map((item, index) => {
            item.label = item.topic //url重命名
            item.id = item.data_id
            item.leaf= true
            // item.isParent = true
            return item
          })
          return resolve([...res.results]);
        }).catch(err => {
          console.log(err)
        })
      }

      // this.label = node.data.label
      //
      // if (node.level > 1) return resolve([{ //三级
      //   label: '1zone1'
      // }]);

      return
      setTimeout(() => {
        const data = [{
          name: 'leaf',
          leaf: true
        }, {
          name: 'zone'
        }];

        resolve(data);
      }, 500);
    },
    // 获取层级信息
    getTripFiletreeInfo() {

      let _this = this
      trip(this.radioGroup1).then(res => {
        res.results.map((item, index) => {
          item.id = item.trip_id;
          item.label = item.trip__trip_name

          //item.isParent = true //默认设置为父节点
          return item
        })

        this.data = res.results;
        // console.log(res.results);

        // console.log(res.results, 'TRIP_info------------------')
        // // this.tripFiletreeInfo = res
        // var zTreeObj;
        // $(document).ready(function () {
        //   zTreeObj = $.fn.zTree.init($("#treeDemo"), _this.setting, res.results); //构建树
        // });

      }).catch(err => {
        console.log(err)
      })
    },
    // 获取trip下的文件
    getFiletreeInfo(treeNode) {
      let _this = this
      if (!(treeNode && treeNode.trip_id)) {
        return
      }
      file(treeNode.trip_id,this.radioGroup1).then(res => {
        res.results.map((item, index) => {
          item.label = item.datauri //url重命名
          // item.isParent = true
          return item
        })

        var zTree = $.fn.zTree.getZTreeObj("treeDemo");
        console.log(treeNode, '获取trip下的文件------------');
        // treeNode.children = []

         //清空子节点
        console.log(treeNode.children, '获取trip下的文件清空');
        // 添加过子节点不再添加，没有添加子节点则添加
        if (!treeNode.children) {
          zTree.addNodes(treeNode, res.results); //{ trip__trip_name: "添加的子节点" }
        }


        // var nodeList = treeNode.ChlidNode; //这里是由于后台创建递归时，每个节点都会有一个childrennode，页面上会展示可展开+ ，以下操作是移除子节点，不展示+
        // if (nodeList.length > 0) {
        //   for (var i = 0; i < nodeList.length; i++) {
        //     if (nodeList[i].memberCount == "0") { //这里是根据后台数据库取出的值判断有没有子节点，如果memberCount =0是没有子节点， =1 是有子节点。
        //       zTree.removeChildNodes(nodeList[i]);
        //     }
        //     //nodeList[i].isParent = nodeList[i].memberCount == "1" ? true : false;
        //   }
        // }

      }).catch(err => {
        console.log(err)
      })
    },
    // 获取文件下的topic
    getTopicetreeInfo(treeNode) {
      let _this = this
      topic(treeNode.data_id).then(res => {
        res.results.map((item, index) => {
          item.trip__trip_name = item.topic
          // item.isParent = true
          return item
        })
        var zTree = $.fn.zTree.getZTreeObj("treeDemo");
        console.log(treeNode, 'ztree---------getTopicetreeInfo');
        // treeNode.children = [] //清空子节点

        if (!treeNode.children) {
          zTree.addNodes(treeNode, res.results); //{ trip__trip_name: "添加的子节点" }
        }
        // var nodeList = treeNode.ChlidNode; //这里是由于后台创建递归时，每个节点都会有一个childrennode，页面上会展示可展开+ ，以下操作是移除子节点，不展示+
        // if (nodeList.length > 0) {
        //   for (var i = 0; i < nodeList.length; i++) {
        //     if (nodeList[i].memberCount == "0") { //这里是根据后台数据库取出的值判断有没有子节点，如果memberCount =0是没有子节点， =1 是有子节点。
        //       zTree.removeChildNodes(nodeList[i]);
        //     }
        //     //nodeList[i].isParent = nodeList[i].memberCount == "1" ? true : false;
        //   }
        // }

      }).catch(err => {
        console.log(err)
      })
    },
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    }
  },
}
</script>

<style lang="scss">
  #disk{
      width: 100%;
      max-height: calc(100vh - 84px);
      font-size: 14px;
      overflow: auto;
      padding: 10px;
      .clear_selectItem{
        display: flex;
        align-items: center;
        margin: 10px 0;
      }
      .el-radio-group{
        margin-bottom: 0px!important;
    }
    .el-form-item{
      margin-bottom: 0;

    }
    .tripFiletreeInfo{
      margin-top: 10px;
      .tripFiletreeInfo_item{
          width: 100%;
          padding: 10px 0;
          display: flex;
          align-items: center;
          .el-progress-bar__outer{
              min-width: 500px;
          }
          .el-progress-bar__innerText{
              font-weight:bold
          }
          .labelItem{
              width: 150px!important;
              display: inline-block;
              text-align: right;
              margin-right: 15px;
          }
      }
    }
  }
</style>
