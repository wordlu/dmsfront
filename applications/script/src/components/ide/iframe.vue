<template>
  <div id="iframe-ide">
    <div class="top-bar">
      <div class="top-bar-icon">
        <i class="el-icon-arrow-right"></i> python
      </div>
      <div class="top-bar-title">
        {{ scriptInfo.title }}
      </div>
      <div class="top-bar-bth">
        <el-button type="danger" @click="exitIde" size="mini">exit</el-button>
        <el-button type="success" @click="getCode" size="mini">save</el-button>
        <el-button type="warning" icon="el-icon-refresh" @click="getAlgo()" circle></el-button>
        <el-button type="warning" :disabled="open" @click="createCode" size="mini">open vscode</el-button>
      </div>
    </div>
    <div class="ide-content">
      <iframe id="phcodeditor" src="/idepath/phcodeditor" fromeborder="0" style="width: 99%;height: 100%;" ref="iframeIde"></iframe>
      <!-- <iframe id="phcodeditor" src="http://localhost:8080/phcodeditor" fromeborder="0" style="width: 99%;height: 100%;" ref="iframeIde"></iframe> -->
    </div> 
    <div class="ide-bottom">
      <div class="ide-bottom-info">
        <div class="ide-bottom-info-item">
          language: <span style="color: aqua;">python</span>
        </div>
        <div class="ide-bottom-info-item">
          utf-8
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import jsCookie from 'js-cookie';
import { func_write_algo , post_func_custom_script,func_create_vscode } from '@/api/script'
export default {
  props:{
    scriptId:{
      type:String
    },
    scriptInfo:{
      type:Object
    }
  },
  data(){
    return{
      code:null,
      iframe:null,
      open:false
    }
  },
  created(){
    window.addEventListener("message", this.getScriptCode);
  },
  mounted(){
    this.$nextTick(()=>{
      this.iframe = this.$refs.iframeIde;
      setTimeout(()=>{
        this.iframe.contentWindow.postMessage({
          codeEditorParameters:{
            editorId:'iframeIde',
            viewHeight:this.$refs.iframeIde.offsetHeight+'px',
            language:'python',
            maxLines:500,
            theme:'monokai'
          }
        }, '*');
        this.getAlgo()
      },1000)
    })
  },
  methods:{
    createCode(){
      this.$notify({
        title: this.$t(`script['启动中']`),
        message: `scriptID：${this.scriptId} ${this.$t(`script['正在启动中请稍后']`)}`,
        type: 'success'
      });
      this.open = true
      func_create_vscode({
            scriptid:this.scriptId,
            // code:this.code
          }).then(res=>{
            console.log(res.data.url,'a');
            let url 
            let id =  'vscode'
            if (res.data&&res.data.url) {
              url = res.data.url
            }

            
            var a = document.createElement("a");
            a.setAttribute("href", url);
            a.setAttribute("target", "_blank");
            a.setAttribute("id", id);
            // 防止反复添加
            if(!document.getElementById(id)) document.body.appendChild(a);
            // a.click();
            // window.open(res.data.url, '_blank');

            window.location.href = url;
            
            // this.$router.push({path:`/project/scriptList/${jsCookie.get('projectId')}` })
          }).finally(()=>{
            this.open = false
          })
    },
    getScriptCode(event){
      if(event.data.isCode){
        this.code = event.data.content;
        this.$confirm(this.$t(`script['是否保留修改？']`), this.$t(`common['系统提示']`), {
          confirmButtonText: this.$t(`common['确认']`),
          cancelButtonText: this.$t(`common['取消']`),
          type: 'warning'
        }).then(() => {
          post_func_custom_script({
            scriptid:this.scriptId,
            code:this.code
          }).then(res=>{
            this.$notify({
              title: this.$t(`common['成功']`),
              message: `${this.$t(`common['算法']`)} ${this.scriptInfo.title} ${this.$t(`script['编译成功']`)}`,
              type: 'success'
            });
            this.$router.push({path:`/project/scriptList/${jsCookie.get('projectId')}` })
          })
        });
      }else{
        // 接收到ide的消息后再进行代码填充
        if(!this.reGetCode){
          this.iframe.contentWindow.postMessage({
            codeEditorParameters:{
              editorId:'iframeIde',
              viewHeight:this.$refs.iframeIde.offsetHeight+'px',
              language:'python',
              maxLines:500,
              theme:'monokai'
            }
          }, '*');
          this.getAlgo()
          this.reGetCode = true
        }
      }
    },
    getCode(){
      this.iframe.contentWindow.postMessage({
        getValue:true
      }, '*');
    },
    getAlgo(){
      func_write_algo({scriptid:this.scriptId}).then(res=>{
        this.code = res.data.code;
        this.iframe.contentWindow.postMessage({
          codeValue:this.code
        }, '*');
      }).catch((err)=>{
        this.$notify({
          title: this.$t(`script['算法内容获取失败']`),
          message: err,
          type: 'error'
        });
      })
    },
    exitIde(){
      this.$confirm(this.$t(`script['直接退出编译器将不会保留任何操作，确认退出？']`), this.$t(`common['系统提示']`), {
        confirmButtonText: this.$t(`common['确认']`),
        cancelButtonText: this.$t(`common['取消']`),
        type: 'warning'
      }).then(() => {
        this.$router.push({path:`/project/scriptList/${jsCookie.get('projectId')}` })
      });
    }
  }
}
</script>

<style lang="scss">
#iframe-ide{
  width: 100%;
  height: 99%;
  .top-bar{
    width: 100%;
    height: 30px;
    padding: 0 10px;
    background-color: dimgray;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .el-button{
      padding: 4px 15px;
      size: 12px;
    }
    &-bth,&-icon{
      min-width: 120px;
    }
    &-title,&-icon{
      color: aliceblue;
      font-size: 12px;
    }
  }
  .ide-bottom{
    width: 100%;
    height: 20px;
    background: #2F3129;
    font-size: 10px;
    color: aliceblue;
    line-height: 20px;
    padding: 0 14px;
    display: flex;
    justify-content: right;
    &-info{
      display: flex;
      &-item{
        margin-left: 8px;
      }
    }
  }
  .ide-content{
    height: calc(100% - 50px);
    width: 100%;
    overflow: hidden;
    background: #2F3129;
    #phcodeditor{
      border: none;
    }
  }
}
</style>