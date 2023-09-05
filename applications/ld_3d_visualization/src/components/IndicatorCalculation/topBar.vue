<template>
  <div id="topBar">
    <img class="logo" :src="logoUrl" alt="">
    <div class="title">
      LD KPI View
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
      logoUrl:require('@/assets/logo.png')
    }
  }
}
</script>

<style lang="scss">
#topBar{
  width: 100%;
  height: 50px;
  padding: 10px 15px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  border-bottom:1px solid #000000;
  .logo{
    height: 30px;
    width: auto;
    cursor:pointer;
  }
  .title{
    color: aliceblue;
    font-size: 12px;
    margin-left: 7px;
    cursor:pointer;
  }
}
</style>