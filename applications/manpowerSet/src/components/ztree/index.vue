<template>
  <div id="group-tree">
    <div class="group-tree-header">
      {{ $t('overview["用户组"]') }}
      <div style="padding-right: 8px;">
        <el-tooltip :content="$t(`overview['新增组']`)" placement="bottom" effect="light">
          <svg-icon icon-class="add" class="add" style="width:12px;height:12px;cursor: pointer;" @click="addFirstLevel"/>
        </el-tooltip>
        <!-- 一级 -->
        <!-- <el-button type="success" v-if="!selectedFirstLevel" @click="addFirstLevel" icon="el-icon-plus" size="mini" circle></el-button> -->
        <!-- 二级 -->
        <!-- <el-button type="primary" v-if="selectedFirstLevel" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
        <el-button :disabled="outside" type="primary" @click="updateGroup" icon="el-icon-edit" size="mini" circle></el-button>
        <el-button :disabled="outside" type="danger" @click="deleteLevel"  icon="el-icon-delete" size="mini" circle></el-button> -->
      </div>
    </div>
    <div class="group-tree-box">
      <el-tree :data="trees" :props="treeProps" :lazy="true" :load="loadNode" @current-change="handleNodeClick">
        <span class="custom-tree-node" slot-scope="{ node,data }"  @mouseenter="mouseenter(data)" @mouseleave="mouseleave(data)">
          <span class="node-label">
            {{ node.label }}
            <el-tooltip :content="$t(`common['编辑']`)" placement="bottom" effect="light" v-if="data.show">
              <svg-icon icon-class="edit" class="edit" style="width:10px;height:10px;cursor: pointer;margin-left: 3px;" @click="updateGroup(node)"/>
            </el-tooltip>
          </span>
          <span style="padding-right: 8px;" v-if="data.show">
            <el-tooltip :content="$t(`common['删除']`)" placement="bottom" effect="light">
              <svg-icon icon-class="delete" class="delete" style="width:12px;height:12px;cursor: pointer;" @click="deleteLevel(node)"/>
            </el-tooltip>
            <el-tooltip :content="$t(`common['新增']`)" placement="bottom" effect="light" v-if="node.level == 1" style="margin-left: 12px;">
              <svg-icon icon-class="add" class="add" style="width:12px;height:12px;cursor: pointer;" @click="addGroup(node)"/>
            </el-tooltip>
          </span>
        </span>
      </el-tree>
    </div>
    <addGropVue :addGropProps="addGropProps" @getGroups="getGroups" @reData="reData" v-if="addGropProps.dialogVisible" />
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
    mouseenter(data){
      this.$set(data, 'show', true)
    },
    mouseleave(data){
      this.$set(data, 'show', false)
    },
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
    addGroup(node){
      this.addGropProps.parentId = node.data.id
      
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
        confirmButtonText: this.$t('common["确认"]'),
        cancelButtonText: this.$t('common["取消"]'),
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: this.$t('overview["名称不能为空"]')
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
        // this.$message({
        //   type: 'info',
        //   message: this.$t('common["取消输入"]')
        // });       
      });
    },
    deleteLevel(node) {
      if (node.data) {
        this.$confirm(node.data.name+this.$t(`overview['将会永久删除信息，是否删除？']`),this.$t(`common['系统提示']`), {
            confirmButtonText: this.$t(`common['确认']`),
            cancelButtonText: this.$t(`common['取消']`)
        })
        .then(_ => {
          label_tasks_groups_remove(node.data)
          .then(res=>{
            // 大组删除附带删除小组
            if (node.data.index ==1) {
              // label_tasks_groups_remove({id:'LD77b99d03'}) //删除组 用id
              node.data.relationships.children.data.forEach(function (element, index, array) {
                // 回调函数会对数组中的每个元素执行一次
                // console.log(`Element: ${element}, Index: ${index}`);
                label_tasks_groups_remove(element) 

              });
            }
            this.getGroups()
            this.$emit('reData')
            this.$message({
              message: this.$t(`common['删除成功']`),
              type: 'success'
            });
            
            this.$emit('child-event', res);
          }).catch(_ => {})
        })
        .catch(_ => {});
        const parent = this.findParentNode(this.trees, node.data);
        if (parent) {
          parent.children.splice(parent.children.indexOf(node.data), 1);
        }
      }
    },
    updateGroup(node) {
      this.addGropProps.parentId = node.data.id
      this.addGropProps.type = 'edit'
      this.addGropProps.row = node.data

      if (node.data.index == 1) {
        this.$prompt(node.data.name+this.$t(`overview['将更名为']`), this.$t(`overview['编辑组']`), {
        confirmButtonText: this.$t(`common['确定']`),
        cancelButtonText: this.$t(`common['取消']`),
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: this.$t('overview["名称不能为空"]')
      }).then(({ value }) => {
        this.$labelApi['updateItem']('groups',node.data.id,{'name':value}).then(res=>{
          this.getGroups()
          this.$emit('reData')
        })
        delete this.addGropProps.type
      }).catch(() => {
        delete this.addGropProps.type
        // this.$message({
        //   type: 'info',
        //   message: this.$t('common["取消输入"]')
        // });       
      });
      }else{
        this.addGropProps.dialogVisible = true
      }
    },
    findParentNode(nodes, targetNode) {
      for (const node of nodes) {
        if (node?.children.includes(targetNode)) {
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
  
  .el-tree-node__expand-icon{
    color: #303030;
  }

  .node-label{
    display: flex;
    align-items: center;
  }

  .custom-tree-node{
    flex: 1;
    display: flex;
    justify-content: space-between;
  }
  
  
  .group-tree-header{
    width: 100%;
    height: 30px;
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    color: var(--01-netural-n-700, #2D2F39);
    text-align: right;
    /* General/text-md/CN-Medium */
    font-family: PingFang SC;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 22px; /* 157.143% */
  }
  .group-tree-box{
    flex: 1;
    width: 100%;
    overflow: auto;
  }
}
</style>