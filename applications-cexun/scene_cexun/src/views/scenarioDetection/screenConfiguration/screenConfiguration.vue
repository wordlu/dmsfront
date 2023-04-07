<template>
  <div id="screenConfiguration">
    <component :is="currentComponent" />
  </div>
</template>

<script>
  import {scenarioConfig} from '@/api/scenario'
  import cutin from './cutin/cutin'
  export default {
    components:{ cutin },
    name: 'screenConfiguration',
    data() {
      return {
        currentComponent:'cutin'
      }
    },
    created() {

    },
    methods: {

    }
  }
</script>

<style lang="scss">
#screenConfiguration{
  height:84vh;
  overflow:auto;
  position: relative;
}
</style>
