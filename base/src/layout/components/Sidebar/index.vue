<template>
  <div :class="{'has-logo':showLogo}">
    <!-- <logo v-if="showLogo" :collapse="isCollapse" /> -->
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        class="layout1-menu"
        :router="false"
        ref="menus"
        @close="handleClose"
        :default-openeds="defaultOpeneds"
        :default-active="activeMenu"
        :collapse="false"
        :background-color="variables.menuBg"
        :text-color="variables.menuText"
        :unique-opened="false"
        :active-text-color="variables.menuActiveText"
        :collapse-transition="false"
        mode="vertical"
      >
      <sidebar-item v-for="route in permission_routes" :key="route.path" :item="route" :base-path="route.path" />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Logo from './Logo'
import SidebarItem from './SidebarItem'
import variables from '@/styles/variables.scss'

export default {
  components: { SidebarItem, Logo },
  computed: {
    ...mapGetters([
      'permission_routes',
      'sidebar'
    ]),
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      //计数器
      // let ruleForm = {
      //   pageName:route.name,
      //   pageUrl:path
      // }
      // this.$store.dispatch('operation/pageCounter', ruleForm)
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    variables() {
      return variables
    },
    isCollapse() {
      return !this.sidebar.opened
    },
    defaultOpeneds() {
      return this.permission_routes.map(it => it.path)
    }
  },
  methods: {
    handleClose(key, keyPath) {
      this.$refs.menus.open(keyPath);
    },
  }
}
</script>

<style lang="scss" scoped>
  .layout1-menu {
    background-color: #fff;
    min-width: 100px;
    /deep/.el-submenu__title {
      background-color: #fff;
      color: #2D2F39;
      font-weight: bold;
    }

    /deep/.el-submenu__title i {
      color: transparent !important;
    }
  }
</style>