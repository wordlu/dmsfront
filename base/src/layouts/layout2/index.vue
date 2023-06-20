<template>
  <div id="Layout2">
    <div id="topBar">
      <img class="login" :src="require('@/assets/images/Union.png')" alt="">
      <Dropdown v-if="activeRouter !== '/project/projectlist'"/>
      <div class="userSet">
        <img class="userImg" :src="require('@/assets/images/Ellipse 1.png')" alt="">
        <span class="account">
          {{ account }}
        </span>
      </div>
    </div>
    
    <div class="breadcrumb">
      <Breadcrumb id="breadcrumb-container" class="breadcrumb-container" v-show="activeRouter !== '/project/projectlist'"/>
    </div>
    
    <section id="Appmicro"></section>
    <router-view />
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import Breadcrumb from '@/components/Breadcrumb'
import Dropdown from '@/components/Dropdown/Dropdown.vue'
export default {
  components:{
    Breadcrumb , Dropdown
  },
  data(){
    return{
      account:'',
      activeRouter:null
    }
  },
  watch:{
    $route(to,from){
      this.activeRouter = to.path
    }
  },
  created(){
    this.activeRouter = this.$route.path;
    this.account = Cookies.get('account')
  }
}
</script>

<style lang="scss">
#Layout2{
  width: 100%;
  height: 100%;
  .breadcrumb{
    height: 50px;
  }
  .breadcrumb-container{
    margin-left: 24px;
  }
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
    }
  }
  #Appmicro,#__qiankun_microapp_wrapper_for_project__,#__qiankun_microapp_wrapper_for_scene_library__{
    width: 100%;
    height: calc(100% - 130px);
  }
}

</style>