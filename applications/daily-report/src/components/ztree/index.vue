<template>
  <div id="group-tree">
    <div class="group-tree-header">
    组织架构
    </div>
    <div class="group-tree-box">
      <el-tree 
        :data="trees" 
        node-key="departmentid"
        :props="treeProps" 
        :lazy="false" 
        @node-click="handleNodeClick" 
        highlight-current
        :expand-on-click-node="false"
        ref="tree"
        >
      </el-tree>
    </div>
    <!-- dialog -->
    <addPTempGroupVue :addPTempGroupProps="addPTempGroupProps" @reList="getUserList()" v-if="addPTempGroupProps.dialogVisible"/>
  </div>
</template>

<script>
// import {groups_children,label_tasks_groups_remove } from '@/api/label_dms'
import addPTempGroupVue from '@/components/projectManage/addPTempGroup.vue'
import { func_structures_tree } from '@/api/dailyReport'
import Cookies from 'js-cookie'

export default {
  components:{
    addPTempGroupVue
  },
  data() {
    return {
      currentNode: null,
      addPTempGroupProps:{
        dialogVisible:false
      },
      users:[],
      trees: [],
      selectedFirstLevel: null,
      selectedNode: null,
      treeProps: {
        label: 'name',
        children: 'children'
      },
      level2groupid:'',
      level1groupid:'',
      currentNodeKey: ''
    };
  },
  created(){
    this.getGroups()
  },
  methods: {
    getUserList(){
      this.$emit('getUserList')
      console.log('编辑更新用户列表');
    },
    reList(){
      this.getGroups()
    },
    //  新建
    // addPTempGroupProps:{
    //   dialogVisible:false
    // },
    // 编辑
    editPersonne(row){
      this.addPTempGroupProps.type = 'edit'
      this.addPTempGroupProps.row = this.selectedNode
      this.addPTempGroupProps.dialogVisible = true
    },
    // 组织架构一级
    getGroups(){
      func_structures_tree({account: Cookies.get('account')}).then(res=>{
        this.trees = [res.data];
        this.$nextTick(() => {
          this.expandInitialNodes()
        })
      })
    },
    expandInitialNodes() {
      const nodesMap = this.$refs.tree.store.nodesMap;
      const firstLevelNodes = this.getSecondLevelNodes(nodesMap, 1);
      firstLevelNodes[0].expanded = true;
      const secondLevelNodes = this.getSecondLevelNodes(nodesMap, 2);
      if (secondLevelNodes.length === 1) {
        // 展开全部数据
        Object.values(nodesMap).forEach(node => {
          node.expanded = true;
        });
      } else if (secondLevelNodes.length > 1) {
        // 默认展开第一个二级节点
        secondLevelNodes[0].expanded = true;
      }
      const firstChildNodes = secondLevelNodes[0].childNodes
      if (firstChildNodes.length > 0) {
        this.$refs.tree.setCurrentKey(firstChildNodes[0].data.departmentid);
        this.$emit('child-event', firstChildNodes[0].data);
      }
    },
    getSecondLevelNodes(nodesMap, num) {
      return Object.values(nodesMap).filter(n => n.level === num);
    },
    // filterTree (tree, arr = []) {
    //   if (!tree.length) return []
    //   for (let item of tree) {
    //     if (item.name === "车端智能感知解决方案" || item.name === "企划部门") continue
    //     let node = {...item, children: []}
    //     arr.push(node)
    //     if (item.children && item.children.length) {
    //       this.filterTree(item.children, node.children)
    //     }
    //   }
    //   return arr
    // },
    handleNodeClick( node, nodedata, tree ) {
      // if (node.isLeaf) {
      //   this.currentNode = data.departmentid;
      //   this.$refs.tree.setCurrentKey(this.currentNode);
      //   if (node.level === 3) {
      //     let departmentid  = node.departmentid
      //     let data= {
      //       "departmentid":departmentid
      //     }
      //     this.$emit('child-event', data);
      //   }
      // }
      // // 展开或收起非叶子节点
      // else {
      //   node.expanded = !node.expanded;
      // }
      if (node.level === 3) {
        this.currentNodeKey = node.departmentid
        let departmentid  = node.departmentid
        let data= {
          "departmentid":departmentid
        }
        this.$emit('child-event', data);
      } else {
        this.$nextTick(() => {
          this.$refs.tree.setCurrentKey(this.currentNodeKey);
          const nodesMap = this.$refs.tree.store.nodesMap;
          const secondLevelNodes = this.getSecondLevelNodes(nodesMap, 2);
          if (secondLevelNodes.length > 1) {
            // 收起其他二级节点，展开当前点击的节点
            secondLevelNodes.forEach(n => {
              if (n !== nodedata) {
                nodesMap[n.key].expanded = false;
              }
            });
            nodedata.expanded = true;
          }
        });
        
        
      }
    },
    handlePageClick(event) {
      if (!this.$refs.tree.$el.contains(event.target)) {
        console.log('User did not click the tree');
      }
    }
  }
}
</script>

<style lang="scss">
#group-tree{
  width: 245px;
  height: 100%;
  margin-right: 4px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .el-tree--highlight-current .el-tree-node.is-current>.el-tree-node__content {
    background-color: #FFF1E5;
    color: #ff7900;
  }

  .group-tree-header{
    width: 100%;
    height: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .group-tree-box{
    flex: 1;
    width: 100%;
    overflow: auto;
  }
}
</style>
