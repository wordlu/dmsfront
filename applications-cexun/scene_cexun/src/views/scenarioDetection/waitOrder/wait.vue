<template>
  <div id="wait" v-loading="loading" 
    element-loading-text="配置正在处理中，请耐心等待！"
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(0, 0, 0, 0.8)">
  </div>
</template>

<script>
  import { flag_cut_in } from '@/api/scenario'
  export default {
    name: 'wait',
    data() {
      return {
        loading: true,
        timer: '',
        value: 0
      }
    },
    created() {
      this.$notify.info({
        title: '消息',
        message: '配置处理时可操作其余页面，若停留在此页处理完成后会自动跳转至详情页',
        duration:30000
      });
    },
    mounted(){
      this.timer = setInterval(this.getFlag, 1000);
    },
    methods: {
      getFlag() {
        this.value ++;
        let params = {
          no_order:this.$route.query.order
        }
        flag_cut_in(params).then((res)=>{
          if(res.message == '成功'){
            this.$router.push({name:'scenarioData_cutin'})
            this.$notify({
              title: '消息',
              type:'success',
              message: '订单处理成功已跳转至订单列表',
              duration:10000
            });
          }
          
        }).catch((err)=>{
          console.log(err)
        })
        this.$router.push({name:'scenarioData_cutin'})
      }
    },
    beforeDestroy() {
      clearInterval(this.timer);
    }
  }
</script>

<style scoped>
#wait{
  padding: 10px;
  height: 80vh;
}
</style>
