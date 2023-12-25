<template>
  <div id="group-tree">
    <div class="group-tree-header">
    组织架构
      <div>
        <!-- 一级二级 -->
        <!-- <el-button type="success" v-if="!selectedFirstLevel" @click="addFirstLevel" icon="el-icon-plus" size="mini" circle></el-button> -->
        <el-button type="primary" v-if="level1groupid"  @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>

        <el-button type="primary"  v-if="level2groupid" @click="updataGroups" icon="el-icon-edit" size="mini"  circle></el-button>
        <!-- <el-button type="danger" @click="deleteLevel" v-if="level2groupid" icon="el-icon-delete" size="mini" circle></el-button> -->
      </div>
    </div>
    <div class="group-tree-box">
      <el-tree :data="trees" :props="treeProps" :lazy="false" @node-click="handleNodeClick"></el-tree>
    </div>
    <!-- dialog -->
    <addPTempGroupVue :addPTempGroupProps="addPTempGroupProps" @reList="getUserList()" v-if="addPTempGroupProps.dialogVisible"/>
  </div>
</template>

<script>
// import {groups_children,label_tasks_groups_remove } from '@/api/label_dms'
import addPTempGroupVue from '@/components/projectManage/addPTempGroup.vue'
import { func_users_tree } from '@/api/dailyReport'

export default {
  components:{
    addPTempGroupVue
  },
  data() {
    return {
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
      level1groupid:''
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
    addPTempGroupProps:{
      dialogVisible:false
    },
    // 编辑
    editPersonne(row){
      this.addPTempGroupProps.type = 'edit'
      this.addPTempGroupProps.row = this.selectedNode
      this.addPTempGroupProps.dialogVisible = true
    },
    // 组织架构一级
    getGroups(){

      // this.$api['findAll']('structures',{level:1,}).then(res=>{

      //   this.trees = res.data;
      //   console.log(res.data,'老接口');
      //   // console.log(this.trees, "tttttt");
      // })
      // return
      func_users_tree().then(res=>{
        // console.log(res.data,'新接口');

        this.trees = res.data;
        // console.log(this.trees, "tttttt");
      })
    },
    addGroup(){
      this.$prompt('请输入临时组名称', '新增临时组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: '名称不能为空'
      }).then(({ value }) => {
        let params = {
          'cat':'temp',
          'users':[],
          'participants':[],
          'name':value,
          // 'parent':this.selectedNode.id
        }
        this.$api['addItem']('groups',params).then(res=>{

          let data = JSON.parse(JSON.stringify(res))
          console.log(data,'创建groups回调');
          //   插入
          this.$api['addItem']('structures',{
            'name':value,
            'group':res._jv.id,
            // 'group':'LD771fe42f',
            'level':2,
            "cat":'groups',
            // 'parent':this.selectedNode.id
            'parent':'LDd8a9f5da' //临时组的id
          }).then(res=>{
            this.getGroups()
            this.$emit('getUserList');

          })

          // this.getGroups()
          // this.$emit('reData')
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
        cancelButtonText: '取消',
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: '名称不能为空'
      }).then(({ value }) => {
        let params = {
          'type':'group',
          'index':1,
          'name':value,
        }
        this.$api['addItem']('groups',params).then(res=>{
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
      if (this.selectedNode) {

        this.$confirm('此操作将永久删除该文件, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$message({
            type: 'success',
            message: '删除成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });
        });

        // this.$confirm(this.selectedNode?.name+'将会永久删除信息，是否删除？')
        // .then(_ => {
        //   label_tasks_groups_remove(this.selectedNode)
        //   .then(res=>{
        //     this.getGroups()
        //     this.$message({
        //       message: '删除组成功',
        //       type: 'success'
        //     });
        //   }).catch(err=>{
        //     console.log(err);
        //     this.$message({
        //       message: '删除用户失败',
        //       type: 'warning'
        //     });
        //   })
        // })
        // .catch(_ => {});
        // const parent = this.findParentNode(this.trees, this.selectedNode);
        // if (parent) {
        //   parent.children.splice(parent.children.indexOf(this.selectedNode), 1);
        //   this.selectedNode = null;
        // }
      }
    },
    updataGroups() {
      this.editPersonne()
      return
      this.$prompt(this.selectedNode.name+'将更名为', '编辑组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /^[^\s]+[\s]*.*$/,
        inputErrorMessage: '名称不能为空'
      }).then(({ value }) => {
        this.$api['updateItem']('groups',this.selectedNode.relationships.group.data.id,{
          'name':value
        }).then(res=>{

          this.getGroups()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });
      });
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
    handleNodeClick(node) {


      //
      if (node.level === 2) {
        console.log(node,'2');
        let departmentid  = node.departmentid
          let data= {
            "departmentid":departmentid
          }
          console.log(data,'data');
          this.$emit('child-event', data);

      }
      return
      //
      this.selectedNode = node;

      this.level2groupid = null
      this.level1groupid = null

      console.log(node,'handleNodeClick',);


      if (node.level === 2) {
        console.log(node,'2');
        if (node.cat == "departments") {
          console.log('departments',node);
          let departmentid  = node.relationships.department.data.id
          let data= {
            "departmentid":departmentid
          }
          this.$emit('child-event', data);
        }else if(node.cat == "groups") {
          //显示编辑按钮

          console.log('groups',node);
          let group  = node.relationships.group.data.id
          this.level2groupid = group
          let data= {
            "groups":group
          }
          this.level2groupid = group
          this.$emit('child-event', data);
          this.selectedNode.level2groupid = this.level2groupid;
        }
        // resolve([]);
      }else{
        if(node.cat == "groups"){
          // console.log(node,'level1groupid');
          let group  = node.id
          this.level1groupid = group

        }
      }



      // if (data?.index == 1) {
      //   this.selectedFirstLevel = data;
      // } else {
      //   this.selectedFirstLevel = null;
      // }
      // if (data?.index == 2) {
      //   this.$emit('child-event', data);
      // }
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
  width: 245px;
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
