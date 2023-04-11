<template>
  <div id="scenarioData">
    <div class="scenarioSelect">
      <el-card class="box-card scenarioSelect-card" v-for="(item,index) in scenarioType" :key="index">
        <div slot="header" class="clearfix">
          <span>{{item.name}}</span>
          <el-button style="float: right; padding: 3px 0" type="text" @click="geoToList(item)">{{$t('cutIn.details')}}</el-button>
        </div>
        <div style="font-size:12px;">
          <div style="margin-bottom:5px">
            Processed：NAN
          </div>
          <div style="margin-bottom:5px">
            Processing：NAN
          </div>
          <div>
            Total：NAN
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      scenarioType:[
        {
          name:'Cut in',
          path:'/cutIn',
          isclick:true
        },
        {
          name:'Cut out',
          path:'/cutOut',
          isclick:false
        },
        {
          name:'Change lanes',
          path:'/changeLanes',
          isclick:false
        },
        {
          name:'Car following',
          path:'/cutFollowIn',
          isclick:false
        }
      ]
    }
  },
  methods:{
    geoToList(el){
      if(el.isclick){
        this.$router.push({path:'/dataManagement'+el.path})
      }else{
        this.$notify({
          title: '警告',
          message: `暂无 ${ el.name } 场景的处理数据`,
          type: 'warning'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
#scenarioData{
  padding:10px;
  font-size:14px;
  height: 90vh;
  background-color:rgb(240, 242, 245);
  .scenarioSelect{
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    .box-card{
      width: 340px;
      margin-right: 20px;
      margin-bottom: 20px;
    }
  }
}

@media (max-width:1000px) {
  .scenarioSelect-card{
    width: 100%!important;
    margin-bottom: 20px!important;
  }
}
</style>