<template>
  <div id="jupyter">
    <iframe id='rightframe' name='rightframe' width="100%" :height="heightH" src='/hub/login?next=%2Fhub%2F'></iframe>
  </div>
</template>

<script>
export default {
  data(){
    return{
      isOk:false,
      cutPath:{
        de:'/user/ld/notebooks/jupyterhub/LiangDao.ipynb',
        zh:'/user/ld/notebooks/Liangdao.ipynb?token=497d6190bc08492983abad3bf4c55756'
      }
    }
  },
  computed:{
    heightH: function() {
      const windowH = document.documentElement.clientHeight - 88 + 'px'
      return windowH
    }
  },
  mounted(){
    this.$nextTick(()=>{
      const iframe = document.getElementById('rightframe')
      const handleLoad = () => {
        const Do = (iframe.contentWindow || iframe.contentDocument)
        Do.document.getElementById('ipython_notebook').style.display="none"
        Do.document.getElementById('login_widget').style.display="none"
      }
      iframe.addEventListener('load', handleLoad, true)
    })
  }
}
</script>

<style lang="scss">
#jupyter{
  width: 100%;
  height: 100%;
}
#ipython_notebook{
  display: none;
}
</style>
