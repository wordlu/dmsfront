<template>
  <div id="resourceManagement">
    <el-card class="box-card" v-if="ShowHide">
      <div slot="header" class="clearfix">
        <span>{{$t('Resourcemanagement.Resource_management')}}</span>
      </div>
      <div class="ManagementClass" >
        <el-card shadow="always">
          <span>
            <svg-icon icon-class="car" style="width:40px;height:40px;margin-right:5px"/>
            {{$t('Resourcemanagement.Acquisition_vehicle_management')}}
          </span>
          <el-button type="text" @click="goVehicle">{{$t('Resourcemanagement.Management')}}</el-button>
        </el-card>
        <el-card shadow="always">
          <span>
            <svg-icon icon-class="sonser" style="width:40px;height:40px;margin-right:5px"/>
            {{$t('Resourcemanagement.Device_management')}}
          </span>
          <el-button type="text" @click="goSensor">{{$t('Resourcemanagement.Management')}}</el-button>
        </el-card>
        <el-card shadow="always">
          <span>
            <svg-icon icon-class="path" style="width:40px;height:40px;margin-right:5px"/>
            {{$t('Resourcemanagement.Route_management')}}
          </span>
          <el-button type="text" @click="goRoute">{{$t('Resourcemanagement.Management')}}</el-button>
        </el-card>
      </div>
    </el-card>
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  data(){
    return{
        ShowHide:true
    }
  },
  created(){
    if(this.$route.name != 'resourceManagement'){
      this.ShowHide=false
    }
  },
  mounted(){
    console.log()
  },
  methods:{
    goVehicle(){
      this.$router.push({name:'vehicle'})
      this.ShowHide=false
    },
    goSensor(){
      this.$router.push({name:'sensor'})
      this.ShowHide=false
    },
    goRoute(){
      this.$router.push({name:'route'})
      this.ShowHide=false
    }
  }
}
</script>

<style lang="scss">
#resourceManagement{
  padding:10px;
  font-size: 14px;
  .el-card__header{
    padding: 10px;
  }
  .ManagementClass{
    width: 100%;
    display: flex;
    .el-card{
      width: 400px;
      margin-right: 20px;
      .el-card__body{
        display: flex;
        justify-content: space-between;
        align-items: center;
        span{
          display: flex;
          align-items: center;
        }
      }
    }
  }
}
</style>