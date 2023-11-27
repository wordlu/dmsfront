<template>
  <div id="group-tree">
    <div class="group-tree-header">
      {{ $t('overview["用户组"]') }}
      <div>
        <!-- 一级 -->
        <el-button type="success" v-if="!selectedFirstLevel" @click="addFirstLevel" icon="el-icon-plus" size="mini" circle></el-button>
        <!-- 二级 -->
        <el-button type="primary" v-if="selectedFirstLevel" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
        <el-button  :disabled="outside" type="primary" @click="updateGroup" icon="el-icon-edit" size="mini" circle></el-button>
        <el-button  :disabled="outside" type="danger" @click="deleteLevel"  icon="el-icon-delete" size="mini" circle></el-button>
      </div>
    </div>
    <div class="group-tree-box">
      <el-tree :data="trees" :props="treeProps" :lazy="true" :load="loadNode"  @current-change="handleNodeClick"></el-tree>
    </div>
    <addGropVue :addGropProps="addGropProps"  @getGroups="getGroups" @reData="reData" v-if="addGropProps.dialogVisible" />
  </div>
</template>

<script>
import { groups_children , label_tasks_groups_remove } from '@/api/label_dms'
import addGropVue from './components/addGroup.vue'
export default {
  components:{
    addGropVue
  },
  data() {
    return {
      outside:true,
      users:[],
      trees: [],
      selectedFirstLevel: null,
      selectedNode: null,
      treeProps: {
        label: 'name',
        children: 'children'
      },
      addGropProps:{
        dialogVisible:false
      }
    };
  },
  created(){
    this.getGroups()
  },
  mounted() {
    // 添加全局点击事件监听器
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    // 在组件销毁前移除点击事件监听器，以防止内存泄漏
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    handleClickOutside(event) {
      // 获取点击事件的目标元素
      const target = event.target;

      // 获取 el-tree 元素
      const treeElement = document.querySelector('.el-tree');

      // 判断目标元素是否在 el-tree 之外
      const isOutside = !treeElement.contains(target);
      

      // 如果点击在 el-tree 之外，执行相应的操作
      if (isOutside) {
        // 用户点击了 el-tree 之外，你可以在这里执行相应的逻辑
        // console.log('用户点击了 el-tree 之外');
        this.selectedFirstLevel = null;
        this.outside = true
        
      }else{
        // console.log('用户点击了 el-tree');

      }
    },
    loadNode(node, resolve) {
      if (node.level === 2) {
        resolve([]);
      } else if (node.level === 1) {
        if (node.data?.id) {
          groups_children({'id':node.data.id}).then(res=>{
            const transformedArray = res.data.map(item => {
              const { attributes , ...rest } = item;
              return { ...rest , ...attributes };
            });
            resolve(transformedArray);
          })
        }
      }
    },
    getGroups(){
      this.$labelApi['findAll']('groups',{index:1}).then(res=>{
        this.trees = res.data;
      })
    },
    reData(){
      // console.log("this.$emit('reData')index");
      this.$emit('reData')
    },
    addGroup(){
      this.addGropProps.parentId = this.selectedNode.id
      
      this.addGropProps.dialogVisible = true
      // this.$prompt('请输入小组名称', '新增组', {
      //   confirmButtonText: '确定',
      //   cancelButtonText: '取消',
      //   inputPattern: /^[^\s]+[\s]*.*$/,
      //   inputErrorMessage: '名称不能为空'
      // }).then(({ value }) => {
      //   let params = {
      //     'type':'group',
      //     'index':2,
      //     'name':value,
      //     'parent':this.selectedNode.id
      //   }
      //   this.$labelApi['addItem']('groups',params).then(res=>{
      //     this.getGroups()
      //     this.$emit('reData')
      //   })
      // }).catch(() => {
      //   this.$message({
      //     type: 'info',
      //     message: '取消输入'
      //   });
      // });
    },
    // new
    addFirstLevel() {
      this.$prompt(this.$t('overview["请输大组名称"]'), this.$t('overview["新增组"]'), {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: '名称不能为空'
      }).then(({ value }) => {
        let params = {
          'type':'group',
          'index':1,
          'name':value,
        }
        this.$labelApi['addItem']('groups',params).then(res=>{
          this.getGroups()
          this.$emit('reData')
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });       
      });
    },
    deleteLevel() {
      console.log(this.selectedNode,'selectedNode');
      
      if (this.selectedNode) {
        this.$confirm(this.selectedNode?.name+'将会永久删除信息，是否删除？')
        .then(_ => {
          label_tasks_groups_remove(this.selectedNode)
          .then(res=>{
            // 大组删除附带删除小组
            if (this.selectedNode.index ==1) {
              // label_tasks_groups_remove({id:'LD77b99d03'}) //删除组 用id
              this.selectedNode.relationships.children.data.forEach(function (element, index, array) {
                // 回调函数会对数组中的每个元素执行一次
                // console.log(`Element: ${element}, Index: ${index}`);
                label_tasks_groups_remove(element) 

              });
            }
            this.getGroups()
            this.$emit('reData')
            this.$message({
              message: '删除组成功',
              type: 'success'
            });
            
            this.$emit('child-event', res);
          }).catch(_ => {})
        })
        .catch(_ => {});
        const parent = this.findParentNode(this.trees, this.selectedNode);
        if (parent) {
          parent.children.splice(parent.children.indexOf(this.selectedNode), 1);
          this.selectedNode = null;
        }
      }
    },
    updateGroup() {
      this.addGropProps.parentId = this.selectedNode.id
      this.addGropProps.type = 'edit'
      this.addGropProps.row = this.selectedNode

      if (this.selectedFirstLevel) {
        this.$prompt(this.selectedNode.name+'将更名为', this.$t(`overview['编辑组']`), {
        confirmButtonText: this.$t(`common['确定']`),
        cancelButtonText: this.$t(`common['取消']`),
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: '名称不能为空'
      }).then(({ value }) => {
        this.$labelApi['updateItem']('groups',this.selectedNode.id,{'name':value}).then(res=>{
          this.getGroups()
          this.$emit('reData')
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });       
      });
      }else{
        this.addGropProps.dialogVisible = true
      }
      
      
    },
    findParentNode(nodes, targetNode) {
      for (const node of nodes) {
        if (node.children.includes(targetNode)) {
          return node;
        }
        const parent = this.findParentNode(node.children, targetNode);
        if (parent) {
          return parent;
        }
      }
      return null;
    },
    handleNodeClick(data,element) {
      this.outside = false
      // console.log(data,element,'handleNodeClick');
      this.selectedNode = data;
      if (data?.index == 1) {
        this.selectedFirstLevel = data;
      } else {
        this.selectedFirstLevel = null;
      }
      if (data?.index == 2) {
        this.$emit('child-event', data);
      }
    },
    handlePageClick(event) {
      // Check if the clicked element is outside the tree component
      if (!this.$refs.tree.$el.contains(event.target)) {
        console.log('User did not click the tree');
      }
    }
  }
}
</script>

<style lang="scss">
#group-tree{
  width: 200px;
  height: 100%;
  margin-right: 4px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  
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