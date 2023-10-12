<script setup>
import toolBarVue from "./components/toolBar.vue";
import topBarVue from "./components/topBar.vue";
import videoBarVue from "./components/videoBar.vue";

</script>

<template>
  <div id="visualization">
    <topBarVue />
    <div class="view">
      <toolBarVue />
      <div>
        <div class="">

        </div>
        <videoBarVue />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
#visualization{
  width: 100%;
  height: 100%;
}
</style>