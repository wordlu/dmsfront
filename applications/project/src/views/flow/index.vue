<template>
  <div id="flow">
    <flowView />
    <params></params>
  </div>
</template>

<script>
import params from '@/components/flow/params.vue'
import flowView from '@/components/flow/flowView.vue';
export default {
  components: {
    params , flowView
  }
}
</script>

<style scoped lang="scss">
#flow {
  position: relative;
  background-color: #f3f4f7;
  height: 100%;
  
}
</style>