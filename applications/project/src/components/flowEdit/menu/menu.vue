<script setup>
import { watch } from 'vue'
const props = defineProps({
  openMenu:{
    type:Object
  }
})

watch(()=>props.openMenu,(newValue)=>{
  console.log(newValue,'newValue')
  let box = document.getElementById('flowEdit-menu');
  box.style.left = newValue.offsetX + 'px';
  box.style.top = newValue.offsetY + 'px';
},{ deep: true })

</script>
<template>
  <div id="flowEdit-menu">
    菜单栏
  </div>
</template>

<style lang="scss">
  #flowEdit-menu{
    position: absolute;
  }
</style>