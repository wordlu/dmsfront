<script setup>
import { ref } from 'vue';
import { Post } from './api/api'
import {
  Bottom
} from '@element-plus/icons-vue'

const jsonData = ref()
const isImprot = ref(false)
let paths = {
  langDir:null,
  excel:null
}

const openDialog=()=>{
  window.electron.ipcRenderer.send('openDialog',{
    title:'请选择语言包文件夹',
    properties:['createDirectory','openDirectory']
  });
  // 每次打开弹框时进行监听
  onDialogInfo('langDir');
};

const importExcel=()=>{
  window.electron.ipcRenderer.send('openDialog',{
    title:'请选择需要导入的翻译表格文件',
    properties:['openFile']
  });
  // 每次打开弹框时进行监听
  onDialogInfo('excel');
}

const exprotLangs=()=>{
  window.electron.ipcRenderer.send('openDialog',{
    title:'请选择导出目录',
    properties:['createDirectory','openDirectory']
  });
  // 每次打开弹框时进行监听
  onDialogInfo('export');
}

async function onDialogInfo(key){
  // 监听目录路径
  await window.electron.ipcRenderer.once('dialogInfo',(_e,_m)=>{
    paths[key] = _m.filePaths[0]
    if(key == 'excel'){
      Post('/langs/export/excel',{path:paths.excel}).then(res=>{
        jsonData.value = res.data.result
        isImprot.value = true
      }).catch(err=>{
        console.log(err,'err')
      })
    }else if(key == 'export'){
      Post('/langs/export/langs',{
        path:paths[key],
        json:jsonData.value
      }).then(res=>{

      }).catch(err=>{
        console.log(err,'err')
      })
    }
  });
}

</script>

<template>
  <div id="main">
    <div class="tools">
      <el-button color="#626aef" @click="importExcel">导入翻译文件</el-button>
      <el-button color="#F56C6C" style="color: #ffffff;" @click="exprotLangs" v-if="isImprot"> 
        <el-icon style="margin-right: 4px;"><Bottom /></el-icon>
        导出翻译
      </el-button>
      <el-button color="#626aef" plain @click="openDialog">批处理翻译文件</el-button>
    </div>

    <div class="jsonDom">
      <json-viewer
      :value="jsonData"
      :expand-depth=100
      copyable
      sort></json-viewer>
    </div>
  </div>
</template>

<style lang="less">
@import './assets/css/styles.less';
.jsonDom{
  width: 90%;
  margin: 10px 5%;
  padding: 15px;
  height: 90vh;
  overflow: auto;
  background: #ffffff;
  border-radius: 20px;
}
.tools{
  width: 90%;
  margin: 10px 5%;
}
</style>
