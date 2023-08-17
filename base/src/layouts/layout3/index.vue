<template>
  <div id="Layout3">
    <navMenuVue />
    <div class="ld-main-container">
      <navBarVue />
      <div>
        <section id="Appmicro"></section>
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
import navMenuVue from './navMenu/navMenu.vue'
import navBarVue from './navBar/index.vue'
export default {
  components:{
    navMenuVue , navBarVue
  }
}
</script>

<style lang="scss">
#Layout3{
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  position: relative;
  .ld-main-container{
    width: calc(100% - 200px);
    height: 100%;
    overflow: hidden;
    position: absolute;
    margin-left: 200px;
  }
}
</style>