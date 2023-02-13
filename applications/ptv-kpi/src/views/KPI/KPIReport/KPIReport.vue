<template>
  <div id="KPIReport">
    <div id="pdfDisplay">

    </div>
  </div>
</template>

<script>
import pdf from 'pdfobject'
export default {
  name: 'Pdf',
  data(){
    return {
      pdfUrl:this.$route.params.id
    }
  },
  created(){
    
  },
  mounted(){
    this.$nextTick(()=>{
      pdf.embed(this.pdfUrl, "#pdfDisplay");
    })
  }
}
</script>

<style lang="scss">
#KPIReport{
  display: flex;
  padding: 5px;
  justify-content: center;
  height: calc(100vh - 95px);
  overflow: hidden;
  #pdfDisplay{
    width: 100%;
  }
}
</style>