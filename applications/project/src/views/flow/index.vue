<template>
  <div id="flow">
    <params></params>
  </div>
</template>

<script>
import params from '@/components/flow/params.vue'
export default {
  components: {
    params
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