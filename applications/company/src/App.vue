<template>
  <div id="app">
    <el-row>
      <el-col :span="6">
        <div id="logo">
          <img src="./assets/logo.png">
        </div>
      </el-col>
      <el-col class="gohome" :span="12">
        <el-row>
        <el-col :span="12">
          <span>首页</span>
        </el-col>
        <el-col :span="12">
          <span id="dataset">公开数据集</span>
        </el-col>
      </el-row>
      </el-col>
      <el-col :span="6"></el-col>

    </el-row>

    <router-view />
</div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  background: rgb(13, 25, 45);
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* margin-top: 60px; */
  height: 100vh;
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
.gohome{

}
.gohome span {

  width: 50%;
  height: 48px;
  line-height: 48px;
  background-color: rgba(19, 42, 69, 1);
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
