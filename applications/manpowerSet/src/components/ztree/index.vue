<template>
  <div id="group-tree">
    <div class="group-tree-header">
      用户组
      <div>
        <!-- 一级 -->
        <el-button type="success" v-if="!selectedFirstLevel" @click="addFirstLevel" icon="el-icon-plus" size="mini" circle></el-button>
        <!-- 二级 -->
        <el-button type="primary"  v-if="selectedFirstLevel" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
        <el-button type="primary" @click="updataGroups" icon="el-icon-edit" size="mini" circle></el-button>
        <el-button type="danger" @click="deleteLevel" v-if="this.selectedNode" icon="el-icon-delete" size="mini" circle></el-button>

        <!-- <el-button type="success" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
        <el-button type="primary" icon="el-icon-edit" size="mini" circle></el-button>
        <el-button type="danger" icon="el-icon-delete" size="mini" circle></el-button> -->
      </div>
      <!-- 新 -->
      <div>

        
      </div>
      <!-- <el-button @click="addFirstLevel">加一</el-button>
      <el-button @click="addSecondLevel" v-if="selectedFirstLevel">二</el-button> -->
        
        <!-- <el-button @click="deleteLevel" v-if="selectedNode">删</el-button> -->
      <!--  -->
    </div>
    <div class="group-tree-box">
      <!-- show-checkbox="true" -->
      <!-- <el-tree :data="trees" :props="defaultProps" @node-click="handleNodeClick" ></el-tree> -->
      <el-tree :data="trees" :props="treeProps" :lazy="true" :load="loadNode" @node-click="handleNodeClick"></el-tree>
     

    </div>
    
  </div>
</template>

<script>
import {groups_children,label_tasks_groups_remove } from '@/api/label_dms'
export default {
  data() {
    return {
      data: [{
        label: '一级 1',
        children: [{
          label: '二级 1-1',
          children: [{
            label: '三级 1-1-1'
          }]
        }]
      }, {
        label: '一级 2',
        children: [{
          label: '二级 2-1',
          children: [{
            label: '三级 2-1-1'
          }]
        }, {
          label: '二级 2-2',
          children: [{
            label: '三级 2-2-1'
          }]
        }]
      }, {
        label: '一级 3',
        children: [{
          label: '二级 3-1',
          children: [{
            label: '三级 3-1-1'
          }]
        }, {
          label: '二级 3-2',
          children: [{
            label: '三级 3-2-1'
          }]
        }]
      }],
      defaultProps: {
        children: 'children',
        label: 'name'
      },
      users:[],
      // trees:[],
      // new
      trees: [
        {
          label: '一级节点1',
          children: [
            { label: '二级节点1.1' },
            { label: '二级节点1.2' }
          ]
        },
        {
          label: '一级节点2',
          children: [
            { label: '二级节点2.1' },
            { label: '二级节点2.2' }
          ]
        }
      ],
      selectedFirstLevel: null,
      selectedNode: null,
      treeProps: {
        label: 'name',
        children: 'children'
      }
      // 

    };
  },
  created(){
    this.getGroups()
  },
  methods: {
    loadNode(node, resolve) {


      
      
      

      if (node.level === 2) {
        // 根节点
        // 调用 resolve 方法加载子节点数据
        resolve([
        ]);
      } else if (node.level === 1) {
        // 
        console.log(node,'node resolve')
        if (node.data?.id) {
          groups_children({'id':node.data.id}).then(res=>{
            // console.log(res.data,'xxx');
            const transformedArray = res.data.map(item => {
              const { attributes, ...rest } = item;
              return { ...rest, ...attributes };
            });
            resolve(transformedArray);
          })
        }
        // 二级节点
        // 调用 resolve 方法加载子节点数据
        
      }
    },
    getGroups(){
      // index:1,
      this.$labelApi['findAll']('groups',{index:1}).then(res=>{
        // alert(1)
        // console.log(res,'大组es11111111111');
        // console.log(res.data,'大组222222');
        
        // for(let i=0;i<res.data.length;i++){

        //   res.data[i].children =[{id:1,name:'name'},{id:1,name:'name'}] 
        //   // res.data[i].relationships?.children?.data
        // }
        this.trees = res.data;
        
        console.log(this.trees,'this.trees')
      })

      return





      this.$labelApi['findAll']('users')
      .then(res=>{
        console.log(res.data,'user');
        this.users = res.data
        // this.$labelApi['findAll']('groups',).then(res=>{
        //   console.log(res,'iii');
        //   for(let i=0;i<res.data.length;i++){
        //     res.data[i].children = this.setUsers(res.data[i].users)
        //   }
        //   this.trees = res.data;
        //   console.log(this.trees,'this.trees')
        // })
      })
    },
    // setUsers(ids){
    //   console.log(ids,'setUsers');
    //   // return
    //   let users = []
    //   if (!ids?.length) {
    //     return users;
    //   }
    //   for(let i=0;i<ids.length;i++){
    //     for(let j=0;j<this.users.length;j++){
    //       if(ids[i] == this.users[j].id){
    //         users.push(this.users[j])
    //       }
    //     }
    //   }
    //   return users;
    // },
    // handleNodeClick(data) {
    //   console.log(data);
    // },
    addGroup(){
      this.$prompt('请输入小组名称', '新增组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(({ value }) => {
        let params = {
          // data:{
            'type':'group',
            'index':2,
            'name':value,
            // 'cat':this.selectedNode.cat,
            'parent':this.selectedNode.id,

          // }
          
        }
        this.$labelApi['addItem']('groups',params).then(res=>{
          this.getGroups()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });       
      });
    },
    // new
    addFirstLevel() {
      this.$prompt('请输大组名称', '新增组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(({ value }) => {
        // this.trees.push({ 'label': value, children: [] });
        let params = {
          // data:{
            'type':'group',
            'index':1,
            'name':value,
            // 'cat':this.selectedNode.cat,
            // 'parent':this.selectedNode.id,

          // }
          
        }
        this.$labelApi['addItem']('groups',params).then(res=>{
          this.getGroups()
        })
        // this.$labelApi['addItem']('groups',{name:value}).then(res=>{
        //   this.getGroups()
        // })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });       
      });

      
    },
    // addSecondLevel() {
    //   if (this.selectedFirstLevel) {
    //     this.selectedFirstLevel.children.push({ label: '二级节点' });
    //   }
    // },
    deleteLevel() {
      if (this.selectedNode) {
        console.log(this.selectedNode,'deleteLevel');
        this.$confirm(this.selectedNode?.name+'将会永久删除信息，是否删除？')
        .then(_ => {

          label_tasks_groups_remove(this.selectedNode)
          // this.$emit('closeAddDataDom')
          // this.$labelApi['removeitems']('users',row.id)
          .then(res=>{
            this.getGroups()
            this.$message({
              message: '删除组成功',
              type: 'success'
            });
          }).catch(err=>{
            console.log(err);
            this.$message({
              message: '删除用户失败',
              type: 'warning'
            });
          })
          console.log('删除',row);
          
        })
        .catch(_ => {});

        const parent = this.findParentNode(this.trees, this.selectedNode);
        if (parent) {
          parent.children.splice(parent.children.indexOf(this.selectedNode), 1);
          this.selectedNode = null;
        }
      }
    },
    updataGroups() {
      // 
      this.$prompt(this.selectedNode.name+'将更名为', '编辑组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(({ value }) => {
        // let params = {
        //   // data:{
        //     'type':'group',
        //     'index':2,
        //     'name':value,
        //     // 'cat':this.selectedNode.cat,
        //     'parent':this.selectedNode.id,

        //   // }
          
        // }
        this.$labelApi['updateItem']('groups',this.selectedNode.id,{'name':value}).then(res=>{
          this.getGroups()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });       
      });


      // 
      // if (this.selectedNode) {
      //   console.log(this.selectedNode,'deleteLevel');
      //   this.$confirm(this.selectedNode?.name+'将会永久删除信息，是否删除？')
      //   .then(_ => {

      //     label_tasks_groups_remove(this.selectedNode)
      //     // this.$emit('closeAddDataDom')
      //     // this.$labelApi['removeitems']('users',row.id)
      //     .then(res=>{
      //       this.getGroups()
      //       this.$message({
      //         message: '删除组成功',
      //         type: 'success'
      //       });
      //     }).catch(err=>{
      //       console.log(err);
      //       this.$message({
      //         message: '删除用户失败',
      //         type: 'warning'
      //       });
      //     })
      //     console.log('删除',row);
          
      //   })
      //   .catch(_ => {});

      //   const parent = this.findParentNode(this.trees, this.selectedNode);
      //   if (parent) {
      //     parent.children.splice(parent.children.indexOf(this.selectedNode), 1);
      //     this.selectedNode = null;
      //   }
      // }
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
    handleNodeClick(data) {
      console.log(data,'handleNodeClick');

      this.selectedNode = data;
      if (data?.index == 1) {
        console.log('选中了一级');
        this.selectedFirstLevel = data;
      } else {
        console.log('不选中了一级');
        this.selectedFirstLevel = null;
      }
      if (data?.index == 2) {
        this.$emit('child-event', data);
        console.log('选中了2级');
        // this.selectedFirstLevel = data;
      } else {
        // this.selectedFirstLevel = null;
        console.log('不选中了2级');
      }
    },
    handlePageClick(event) {
      // Check if the clicked element is outside the tree component
      if (!this.$refs.tree.$el.contains(event.target)) {
        console.log('User did not click the tree');
      }
    }
    // new over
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