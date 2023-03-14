<!--
 * @Author: your name
 * @Date: 2021-07-09 14:49:01
 * @LastEditTime: 2022-02-14 15:31:08
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \WEB_FrontEnd\data-management-system\src\views\datamap\index.vue
-->
<template>
  <div id="map">
    <component :is="currentRole" />
  </div>
</template>

<script>
  import Cookies from 'js-cookie'
  import mapBox from './mapBox'
  export default {
    components:{ mapBox },
    name: 'datamap',
    data() {
      return {
        currentRole: 'mapBox',
        language:Cookies.get('language')
      }
    },
    computed:{
      lang() {
        return this.$store.getters.language
      },
    },
    watch:{
      lang(newVal){
        if(newVal == 'zh'){
          this.currentRole = 'mapBox'
        }else{
          this.currentRole = 'mapBox'
        }
      }
    },
    created() {
      if(this.lang == 'zh'){
        this.currentRole = 'mapBox'
      }else{
        this.currentRole = 'mapBox'
      }
    },
    mounted(){

    },
    methods: {

    }
  }
</script>
