<template>
  <div id="SystemSelection">
    <!-- <img class="SystemSelection-background" src="@/assets/b_5d7f4e3651282.png" alt=""> -->
    <el-card shadow="hover">
      <div class="SystemHeader">
        车端系统
      </div>
      <!-- backSystem. -->
      <div class="backSystem" @click="openSystem(1)">
        <svg-icon class-name="international-icon" icon-class="backSystem" style="font-size:36px"/>
      </div>
    </el-card>

    <el-card shadow="hover" style="margin-left:20px">
      <div class="SystemHeader">
        场端系统
      </div>
      <div class="backSystem" @click="openSystem(2)">
        <svg-icon class-name="international-icon" icon-class="backSystem" style="font-size:36px"/>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {

    methods:{
        openSystem(System_id){
            console.log(System_id)
            this.$router.push({path:'/home'})
        }
    }
}
</script>

<style lang="scss">
#SystemSelection{
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    .SystemSelection-background{
        position: absolute;
        top: 50%;
        left: 50%;
        margin-left: -1080px;
        margin-top: -624px;
    }
    .el-card{
        width: 15%;
        height: 40%;
        z-index: 999;
        background: rgba($color: #ffffff, $alpha: .5);
        .el-card__body{
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
    }
    .el-card:hover{
        background: rgba($color: #eb5e24, $alpha: 0.6);
        .SystemHeader{
            font-size: 36px;
            color: #ffffff;
            font-weight: 100;
        }
    }
    .SystemHeader{
        width: 100%;
        font-size: 24px;
        text-align: center;
    }
    .backSystem{
        text-align: center;
        padding: 12px;
        cursor:pointer;
    }
    .international-icon:hover{
        // color: red;
        font-size: 40px!important;
    }
}
</style>
