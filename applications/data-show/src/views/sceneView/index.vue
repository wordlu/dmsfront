<template>
  <div id="sceneView">
    <leftBar />
    <sceneContainer />
  </div>
</template>

<script>
import leftBar from '@/components/sceneView/leftBar.vue';
import sceneContainer from '@/components/sceneView/sceneContainer.vue';
export default {
  components:{
    leftBar , sceneContainer
  },
  data(){
    return{
     
    }
  },
  methods:{
   
  }
}
</script>

<style lang="scss">
#sceneView{
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  display: flex;
}
</style>