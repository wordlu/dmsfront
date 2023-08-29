<template>
  <div id="group-tree">
    <div class="group-tree-header">
      用户组
      <div>
        <el-button type="success" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
        <el-button type="primary" icon="el-icon-edit" size="mini" circle></el-button>
        <el-button type="danger" icon="el-icon-delete" size="mini" circle></el-button>
      </div>
    </div>
    <div class="group-tree-box">
      <el-tree :data="trees" :props="defaultProps" @node-click="handleNodeClick"></el-tree>
    </div>
  </div>
</template>

<script>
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
      trees:[]
    };
  },
  created(){
    this.getGroups()
  },
  methods: {
    getGroups(){
      this.$labelApi['findAll']('users')
      .then(res=>{
        this.users = res.data
        this.$labelApi['findAll']('groups').then(res=>{
          for(let i=0;i<res.data.length;i++){
            res.data[i].children = this.setUsers(res.data[i].users)
          }
          this.trees = res.data;
          console.log(this.trees,'this.trees')
        })
      })
    },
    setUsers(ids){
      let users = []
      for(let i=0;i<ids.length;i++){
        for(let j=0;j<this.users.length;j++){
          if(ids[i] == this.users[j].id){
            users.push(this.users[j])
          }
        }
      }
      return users;
    },
    handleNodeClick(data) {
      console.log(data);
    },
    addGroup(){
      this.$prompt('请输入组名称', '新增组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(({ value }) => {
        this.$labelApi['addItem']('groups',{name:value}).then(res=>{
          this.getGroups()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '取消输入'
        });       
      });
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