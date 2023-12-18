<template>
  <div id="stepListBody">
    <router-view/>
  </div>
</template>

<script>
export default {
  created(){
    let params = this.getQueryVariable()
    if(params.lang){
      this.$i18n.locale = params.lang
    }
  },
  methods:{
    getQueryVariable() {
      let href = window.location.href
      let query = href.substring(href.indexOf('?')+1);
      let vars = query.split("&");
      let obj = {}
      for (var i = 0; i < vars.length; i++) {
        let pair = vars[i].split("=");
        obj[pair[0]] = pair[1]
      }
      return obj;
    }
  }
}
</script>

<style lang="scss">
*{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
html,body{
  width: 100%;
  height: 100%;
}
#stepListBody {
  width: 100%;
  height: 100%;
  overflow: auto;
}

/* 初始状态 */
::-webkit-scrollbar-thumb {
  background: #99a9bf;
  border-radius: 20px;
}

/* 鼠标悬浮状态 */
::-webkit-scrollbar-thumb:hover {
  background: #b9bf99; /* 或者设置为其他颜色或透明，以保持滚动条不变大 */
  width: 12px;
  height: 12px;
}

/* 其他样式 */
::-webkit-scrollbar-track-piece {
  background: #d3dce6;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.el-dialog__body{
  .el-button--primary{
    color:#FF7900;
    border-color: #FF7900;
    background: #ffffff;
  }
  .el-button--primary:hover{
    background-color: rgba($color: #FF7900, $alpha: .1);
  }
}

.el-dialog__title{
  font-family: 'PingFang SC';
  font-style: normal;
  font-weight: 600;
  font-size: 18px;
  color: #313235;
}
.el-form-item__label{
  color: #8D91A5;
  font-family: 'Noto Sans SC';
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
}
.dialog-footer{
  .el-button--primary{
    background-color:#FF7900;
    border-color: #FF7900;
  }
}
.el-dialog{
  border-radius: 12px!important;
}
</style>
