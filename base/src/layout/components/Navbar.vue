<template>
  <div class="navbar">
    <hamburger id="hamburger-container" :is-active="sidebar.opened" class="hamburger-container" @toggleClick="toggleSideBar" />
    <breadcrumb id="breadcrumb-container" class="breadcrumb-container" />
    <div class="right-menu">
      <template v-if="device!=='mobile' && $keycloak.client_name !== 'daily-report'">
        <search id="header-search" class="right-menu-item" />
        <screenfull id="screenfull" class="right-menu-item hover-effect" />
        <lang-select class="right-menu-item hover-effect" />
      </template>
      <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
        <div class="avatar-wrapper">
          <span v-if="showname">{{cookieValue}}</span>
          <img  style="width:25px;height:auto;margin-top:7px" :src="require('@/assets/images/title.png')" class="user-avatar">
          <i class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown">
          <router-link to="/">
            <el-dropdown-item>
              {{ $t('navbar.dashboard') }}
            </el-dropdown-item>
          </router-link>
          <el-dropdown-item divided @click.native="logout">
            <span style="display:block;">{{ $t('navbar.logOut') }}</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Breadcrumb from '@/components/Breadcrumb'
import Hamburger from '@/components/Hamburger'
import ErrorLog from '@/components/ErrorLog'
import Screenfull from '@/components/Screenfull'
import SizeSelect from '@/components/SizeSelect'
import LangSelect from '@/components/LangSelect'
import Search from '@/components/HeaderSearch'
export default {
  components: {
    Breadcrumb,
    Hamburger,
    ErrorLog,
    Screenfull,
    SizeSelect,
    LangSelect,
    Search
  },
  data() {
    return {
      cookieValue: ''
    };
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'avatar',
      'device'
    ])
  },

  created(){
    // 获取当前地址
    const currentUrl = window.location.href;

    // 判断地址是否包含特定子串
    const containsSubstring1 = currentUrl.includes("http://daily-report.dms.liangdao.ai.10.86.14.200.nip.io/");
    const containsSubstring2 = currentUrl.includes("http://localhost:1024/");

    // 输出结果
    console.log("Contains substring 1:", containsSubstring1);
    console.log("Contains substring 2:", containsSubstring2);

    // 如果你需要在代码中根据结果执行不同的操作，可以使用条件语句
    if (containsSubstring1) {
      // 处理第一个地址的逻辑
      this.showname =true
    } else if (containsSubstring2) {
      // 处理第二个地址的逻辑
      this.showname =true
    } else {
      // 处理其他情况的逻辑
      this.showname =false
    }

  },
  mounted() {

    // 在组件挂载后获取cookie值
    this.getCookieValue();
  },

  methods: {
    getCookieValue() {
      const allCookies = document.cookie;
      const cookiesArray = allCookies.split(';');
      const cookies = {};

      for (let i = 0; i < cookiesArray.length; i++) {
        const cookie = cookiesArray[i].trim();
        const [name, value] = cookie.split('=');
        cookies[name] = value;
      }

      // 获取你需要的cookie的值
      const account = cookies['account'];
      this.cookieValue = account;
    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    // 退出登录
    async logout() {
      await this.$store.dispatch('operation/logout')
      if(process.env.NODE_ENV !== "development"){
        location.href = this.$keycloak.logout
      }else{
        this.$router.push({path:'/login'})
      }
      if (window.location.href.includes("http://localhost")) {
        location.reload(); //本地刷新
      }else{
      }

    }
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0,21,41,.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background .3s;
    -webkit-tap-highlight-color:transparent;

    &:hover {
      background: rgba(0, 0, 0, .025)
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background .3s;

        &:hover {
          background: rgba(0, 0, 0, .025)
        }
      }
    }

    .avatar-container {
      margin-right: 30px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
</style>
