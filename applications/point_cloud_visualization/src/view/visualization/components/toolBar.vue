<script setup lang="ts">
import { dataSetStore } from '@/pinia/dataSet.js';
import { setCameraPosition, setPointSize, setFontSize } from '@/components/visualization/lib/initThree'
import { changeCamera } from '@/components/socket/socket';
import { watch, ref } from 'vue';

const dataSet = dataSetStore();
const cameraDevices = ref(dataSet.cameraDevices)
const num = ref(0.04)
const fontsize = ref(150)

watch(()=>dataSet.cameraDevices,(newVal)=>{
  cameraDevices.value = newVal
},{deep:true})

const viewChange = (view: string) => {
  setCameraPosition(view)
}

const setCamera = (camera: any) => {
  dataSet.currentCamera = camera
  changeCamera(camera)
}

const handleChange = (value: number) => {
  setPointSize(value)
}

const handleFontChange = (value: number) => {
  setFontSize(value)
}
</script>

<template>
  <div id="toolBar">
    <div class="view-btns" v-show="cameraDevices.length>0">
      <div>Camera：</div>
      <div class="camreas" v-for="camera in cameraDevices" :key="camera">
        <el-button class="camera-btn" :class="{ active: dataSet.currentCamera === camera }" size="small" @click="setCamera(camera)">
          {{ camera }}
        </el-button>
      </div>
    </div>
    <div class="view-btns">
      <div style="margin-right: 10px;">Perspective：</div>
      <el-button circle @click="viewChange('xy')">XY</el-button>
      <el-button circle @click="viewChange('xz')">XZ</el-button>
      <el-button circle @click="viewChange('yz')">YZ</el-button>
    </div>
    <div class="view-btns">
      <div style="margin-right: 10px;">Point cloud size：</div>
      <el-input-number size="small" v-model="num" :step="0.01" :min="0.01" :max="10" @change="handleChange" />
    </div>
    <div class="view-btns">
      <div style="margin-right: 10px;">Font size：</div>
      <el-input-number size="small" v-model="fontsize" :step="1" :min="1" :max="1000" @change="handleFontChange" />
    </div>
  </div>
</template>

<style scoped lang="scss">

#toolBar {
  position: absolute;
  right: 10px;
  top: 10px;

  .view-btns {
    color: #fff;
    font-size: 14px;
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    justify-content: flex-end;

    .camera-btn {
      margin-right: 6px;
    }

    .active {
      background: #ff7900;
      border-color: #ff7900;
      color: #fff;
    }
    
    .el-button.is-circle {
      border-radius: 50%;
      padding: 8px;
      width: 32px;
      background: rgba(255, 255, 255, 0.1);
      border: 2px solid #fff;
      color: #fff;
    }
  }
}

</style>