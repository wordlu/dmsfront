<template>
  <div id="ld-navMenu">
    <el-menu :default-active="defaultActive" :router="true" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose" :collapse="isCollapse">
      <!-- <el-submenu v-for="(item,index) in menuList" :key="index" :index="item.path">
        <template slot="title">
          <i class="el-icon-location"></i>
          <span slot="title">任务管理</span>
        </template>

        <el-menu-item-group>
          <el-menu-item v-for="(sub_item,sub_index) in item.children" :key="sub_index" :index="sub_item.path">{{generateTitle(sub_item.meta.title,sub_item.meta)}}</el-menu-item>
        </el-menu-item-group>
      </el-submenu> -->
      <el-menu-item v-for="(sub_item,sub_index) in subMenu" :key="sub_index" :index="sub_item.path">{{generateTitle(sub_item.meta.title,sub_item.meta)}}</el-menu-item>
    </el-menu>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { generateTitle } from '@/utils/i18n'
export default {
  props:{
    activeRouter:{
      type:String
    }
  },
  data() {
    return {
      isCollapse: false,
      defaultActive:'',
      subMenu: []
    };
  },
  computed: {
    ...mapGetters([
      'menuList'
    ])
  },
  watch:{
    activeRouter(newVal,oldVal){
      console.log(newVal,'newValnewValnewVal')
    }
  },
  created(){
    this.defaultActive = this.activeRouter
    console.log(this.$route,this.activeRouter,'sasasasasaa12121')
    this.getAllMenu()
  },
  methods: {
    getAllMenu() {
      this.subMenu = this.menuList.map(it => it.children).flat()
    },
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
    generateTitle
  }
}
</script>

<style lang="scss">
#ld-navMenu{
  width: 200px;
  min-height: 400px;

  .el-menu-vertical-demo {
    height: 100%;
  }
  
  .el-menu{
    width: 200px;
  }
}
</style>
