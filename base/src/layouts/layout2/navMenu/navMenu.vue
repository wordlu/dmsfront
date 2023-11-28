<template>
  <div id="ld-navMenu" >
    <el-menu :default-active="defaultActive" :router="true" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose" :collapse="isCollapse">
      <el-menu-item  v-for="(sub_item,sub_index) in subMenu" :key="sub_index" :index="sub_item.path" @click="setPath(sub_item)">{{generateTitle(sub_item.meta.title,sub_item.meta)}}</el-menu-item>
    </el-menu>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { generateTitle } from '@/utils/i18n'
import Cookies from 'js-cookie'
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
  created(){
    this.defaultActive = this.$route.path
    this.getAllMenu()
  },
  methods: {
    setPath(item){
      console.log(this.defaultActive,'this.defaultActive')
    },
    duplicateRemovalSort(oldArr,key){
      oldArr.sort((a,b)=>{
        return a['meta'][key]-b['meta'][key];
      })
      return oldArr;
    },
    getAllMenu() {
      const frontendArray = Cookies.get('frontendArray').split(',')
      // this.subMenu = this.menuList.map(it => it.children).flat()
      this.menuList = this.duplicateRemovalSort(this.menuList,'index')
      this.subMenu = this.menuList.filter(it => frontendArray.includes(it.meta.policy)).map(it => it.children).flat()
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
  /* 修改悬浮时的背景颜色和文字颜色 */
  .el-menu-item {
      //styleName: General/text-md/CN-Medium;
      font-family: PingFang SC;
      font-size: 14px;
      font-weight: 500;
      // line-height: 22px;
      // // letter-spacing: 0em;
      text-align: left;
      vertical-align: middle;
      margin-left:20px ;

  }
  /* 修改悬浮时的背景颜色和文字颜色 */
  .el-menu-item:hover {
    background-color: rgba(255, 241, 229, 1); /* 修改为你想要的背景颜色 */
    color:rgba(255, 121, 0, 1); /* 修改为你想要的文字颜色 */
    border-radius: 15px;
  }
  /* 修改已选中时的背景颜色和文字颜色 */
  .el-menu-item.is-active {
    background-color: rgba(255, 241, 229, 1); /* 修改为你想要的背景颜色 */
    color:rgba(255, 121, 0, 1); /* 修改为你想要的文字颜色 */
    border-radius: 8px;
  }




}
</style>
