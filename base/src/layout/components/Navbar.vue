<template>
  <div class="layout1-navbar">
    <div class="right-menu" id="topBar">
      <!-- <template v-if="device!=='mobile' && $keycloak.client_name !== 'daily-report'"> -->
        <!-- <search id="header-search" class="right-menu-item" />
        <screenfull id="screenfull" class="right-menu-item hover-effect" />
        <lang-select class="right-menu-item hover-effect" /> -->
        <div class="logos">
          <img class="login" :src="require('@/assets/images/Union.png')" alt="">
        </div>
      <!-- </template> -->
      <h4 class="tips" title="员工上报的工时仅作为项目管理参考，员工的实际出勤时长及加班情况均以北森考勤管理系统的数据为准。">员工上报的工时仅作为项目管理参考，员工的实际出勤时长及加班情况均以北森考勤管理系统的数据为准。</h4>
      <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
        <div class="avatar-wrapper userSet">
          <img class="userImg" :src="require('@/assets/images/Ellipse 1.png')" alt="">
          <span class="account">{{cookieValue}}</span>
          <!-- <img  style="width:25px;height:auto;margin-top:7px" :src="require('@/assets/images/title.png')" class="user-avatar"> -->
          <i class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown">
          <router-link to="/">
            <el-dropdown-item>
              {{ $t('navbar.dashboard') }}
            </el-dropdown-item>
          </router-link>
          <el-dropdown-item divided @click.native="changePassword">
            <span style="display:block;">修改密码</span>
          </el-dropdown-item>
          <el-dropdown-item divided @click.native="logout">
            <span style="display:block;">{{ $t('navbar.logOut') }}</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <updatePassWordProps :updatePassWordProps="updatePassWordProps" @logoutSubmit="logout" v-if="updatePassWordProps.dialogVisible"/>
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
import updatePassWordProps from './updatePassWord.vue'
import Cookies from 'js-cookie'


export default {
  components: {
    Breadcrumb,
    Hamburger,
    ErrorLog,
    Screenfull,
    SizeSelect,
    LangSelect,
    Search,
    updatePassWordProps
  },
  data() {
    return {
      cookieValue: '',
      updatePassWordProps:{
        dialogVisible:false
      },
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
    // const currentUrl = window.location.href;

    // 判断地址是否包含特定子串
    // const containsSubstring1 = currentUrl.includes("http://daily-report.dms.liangdao.ai.10.86.14.200.nip.io/");
    // const containsSubstring2 = currentUrl.includes("http://localhost:1024/");

    // // 输出结果
    // console.log("Contains substring 1:", containsSubstring1);
    // console.log("Contains substring 2:", containsSubstring2);

    // // 如果你需要在代码中根据结果执行不同的操作，可以使用条件语句
    // if (containsSubstring1) {
    //   // 处理第一个地址的逻辑
    //   this.showname =true
    // } else if (containsSubstring2) {
    //   // 处理第二个地址的逻辑
    //   this.showname =true
    // } else {
    //   // 处理其他情况的逻辑
    //   this.showname =false
    // }
    Cookies.remove('account_cn');
    document.cookie = 'account_cn=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';

    this.getCookieValue();
  },
  mounted() {

    // 在组件挂载后获取cookie值

  },
  destroyed(){
    Cookies.remove('account_cn');
    document.cookie = 'account_cn=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  },

  methods: {
    getCookieValue() {

      // const allCookies = document.cookie;
      // const cookiesArray = allCookies.split(';');
      // const cookies = {};

      // for (let i = 0; i < cookiesArray.length; i++) {
      //   const cookie = cookiesArray[i].trim();
      //   const [name, value] = cookie.split('=');
      //   cookies[name] = value;
      // }

      // // 获取你需要的cookie的值
      // const account = cookies['account'];
      // this.cookieValue = account;
      this.cookieValue = Cookies.get('account_cn')
      if (this.cookieValue) {
        return
      }else{
        setTimeout(() => {
          this.getCookieValue();
        // 在这里可以执行你想要的操作
      }, 50);
      }



      // const params = {
      //   'account': this.cookieValue
      // }
      // alert(2)
      // this.$api['findAll']('users',params).then(res=>{
      //   console.log(res.data,'acc');
      //   // this.usernamesArray = res.data
      //   alert(1)
      // })
      // alert(3)


    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    // 退出登录
    async logout() {
      Cookies.remove('account_cn');
      Cookies.remove('account');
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

    },
    changePassword() {
      this.updatePassWordProps.account = Cookies.get('account')
      this.updatePassWordProps.dialogVisible = true
    },
  }
}
</script>

<style lang="scss" scoped>
.layout1-navbar {
  height: 80px;
  min-height: 80px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0,21,41,.08);
  flex: 1;
  display: flex;

  #topBar{
    width: 100%;
    height: 80px;
    padding: 24px;
    display: flex;
    justify-content: space-between;
    position: relative;
    .login{
      width: 123px;
      height: 32px;
    }
    .Dropdown{
      position: absolute;
      left: 163px;
      top: 28px;
      display: flex;
      align-items: center;
      cursor:pointer;
    }
    .userSet{
      position: relative;
      cursor: pointer;
      .userImg{
        width: 32px;
        height: 32px;
      }
      display: flex;
      align-items: center;
      .account{
        margin-left: 8px;
        /* General/text-md/I-EL-Medium */

        font-family: 'Poppins';
        font-style: normal;
        font-weight: 600;
        font-size: 14px;
        line-height: 22px;
        /* identical to box height, or 157% */

        text-align: center;

        /* 01 Netural/N700 */

        color: #2D2F39;
      }
      .dropdown{
        position: absolute;
        right: 0;
        top: 38px;
        width: 100px;
        background: #ffffff;
        border-radius: 8px;
        border: 0.5px solid #F3F4F7;
        /* Light/Depth-Z300 */
        box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 8px 16px rgba(0, 0, 0, 0.08);

        /* General/text-md/CN-Regular */
        font-family: 'PingFang SC';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        /* identical to box height, or 157% */

        /* 01 Netural/N700 */
        color: #2D2F39;
        .dropdown-item{
          padding: 8px 0;
          text-align: center;
        }
        .dropdown-item:hover{
          background: #F9F9FB;
        }
      }
    }
  }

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

    .logos {
      display: flex;
      align-items: center;
      margin-right: 20px;
      
    }

    .tips {
        color: red;
        width: 800px;
        overflow: hidden;
        text-overflow: ellipsis;
        text-wrap: nowrap;
        height: 48px;
        padding-bottom: 6px;
      }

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
      cursor: pointer;

      &.hover-effect {
        cursor: pointer;
        transition: background .3s;

        // &:hover {
        //   background: rgba(0, 0, 0, .025)
        // }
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
          top: 12px;
          font-size: 12px;
        }
      }
    }
  }
}
</style>
