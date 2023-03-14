<!--
 * @Author: your name
 * @Date: 2022-03-02 11:22:26
 * @LastEditTime: 2022-03-02 11:29:38
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \WEB_FrontEnd\data-management-system\src\views\KPI-new\display\displayPdf.vue
-->
<template>
  <div>
    <pdf :src="pdfPath"></pdf>
  </div>
</template>

<script>
import pdf from 'vue-pdf'
export default {
  components: {
    pdf
  },
  data(){
    return{
      pdfPath:''
    }
  },
  created(){
    this.pdfPath = this.$route.query.path
    console.log(this.$route.query.path)
  },
  mounted() {

  }
}
</script>

<style>

</style>
