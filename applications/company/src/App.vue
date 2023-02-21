<template>
  <div class="app">
    <el-row>
      <el-col :span="6">
        <div id="logo">
          <img src="./assets/logo.png">
        </div>
      </el-col>
      <el-col class="gohome" :span="12">
        <el-row>
          <el-col :span="12" class="gohome_btn">

            <el-link class="links" href="https://www.liangdao.ai/" target="_blank">{{$ls.get('language')=='en'?'HOME':'主页'}}</el-link>
            <!-- <span v-bind:class="{ 'hover-class': isHovering }" v-on:mouseover="isHovering = true" v-on:mouseout="isHovering = false">主页</span> -->
          </el-col>
          <el-col :span="12" class="gohome_btn">
            <span id="dataset">{{$ls.get('language')=='en'?'Public data set':'公开数据集'}}</span>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="6"><div class="lang" @click="refreshPage">
        <span @click="$ls.set('language', 'zh')"><img src="./assets/zh.png" alt="" srcset=""></span>
        <span @click="$ls.set('language', 'en')"><img src="./assets/en.png" alt="" srcset=""></span>
      </div></el-col>

    </el-row>
    <!-- 路由页面 -->
    <router-view />
  </div>
</template>

<script>
export default {
  methods: {
    refreshPage() {
      location.reload();
    }
  },
  name: 'App'
}
</script>

<style>
.app {
  background: rgb(13, 25, 45);
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* margin-top: 60px; */
  min-height: 100vh;
}
.lang{
  position: relative;
  top: 20px;
}

#logo {
  text-align: left;
  padding-left: 50px;
  /* width: 100%; */
  /* background: red; */
  padding-top: 20px;
  height: 48px;
}
#logo img{
  height: 38px;
}


.gohome{
  margin-top:15px ;
  /* background: red; */

}
.gohome_btn{
  background-color: rgba(19, 42, 69, 1);
  /* background-color: red; */
  /* border: 1px solid black; */
  /* transform: scale(0.5); */
  /* background-color: yellow; */
  cursor: pointer;
}

.gohome span,.links {

  width: 50%;
  height: 48px;
  line-height: 48px;
  /* background-color: rgba(19, 42, 69, 1); */
  color: rgba(255, 255, 255, 1);
  font-size: 16px;
  text-align: center;
  font-family: PingFang SC;


  /* padding-left: 20px;
  padding-top: 20px; */

}
#dataset {

color: #EE771C;

}


</style>
