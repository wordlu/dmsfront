<template>
  <div>
    <component :is="currentRole"/>
  </div>
</template>

<script>
import assignTask from './components/assignTask'
import assignUser from './components/assignUser'
export default {
  components:{ assignUser , assignTask },
  data(){
    return{
      currentRole:'',
      transmitData:{

      }
    }
  },
  created(){
    if(this.$route.params.id == 'task'){
      this.currentRole = 'assignTask'
    }else if(this.$route.params.id == 'user'){
      this.currentRole = 'assignUser'
    }

  }
}
</script>
