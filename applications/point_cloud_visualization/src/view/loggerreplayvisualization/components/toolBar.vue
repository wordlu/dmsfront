<script setup lang="ts">
import { dataSetStore } from '@/pinia/dataSet.js';
import { setCameraPosition, setPointSize } from '../../../components/visualization/lib/replayInitThree'
import { changeCamera } from '../../../components/socket/replaysocket';
import { watch, ref, onMounted } from 'vue';
import { findAll, addItem } from '@/api/jsonApi'
import gostore from '@/services/governance-store'
import tagConfigs from './tagConfigs.vue'
import { ElMessage } from 'element-plus';



function getQueryString(name) {
  var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
  var r = window.location.search.substr(1).match(reg);
  if (r != null) {
    return unescape(r[2]);
  }
  return null;
}

const dataSet = dataSetStore();
const cameraDevices = ref(dataSet.cameraDevices)
const num = ref(dataSet.pointSizeInit)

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

const dialogVisible = ref(false)
const addTaskTags = () => {
  dialogVisible.value = true
}

const handleClose = (done: () => void) => {
  dialogVisible.value = false
}

const tagDataProp = ref([])
const confirmAddTags = () => {
  dialogVisible.value = false
  tagDataProp.value = tagData.value.filter(it => transferDataValue.value.includes(it.id))
}

const handleSelectTag = (tagData: any) => {
  if (!dataSet.activeTimestamp) {
    ElMessage({
      message: "请先选择数据集时间点！",
      type: 'error',
    })
    return;
  }
  const currentTime = Math.floor(dataSet.activeTimestamp * 1000)
  const datasetId = getQueryString('dataset')
  const params = {
    "tagid": tagData.id,
    "tagname": tagData.name,
    "tagtype": tagData.type,
    "tagcategory": tagData.category,
    "starttime": currentTime,
    "endtime": currentTime,
    "triggertime": currentTime
  }
  addItem(`/api/tagging/${datasetId}`, params).then((res: any) => {
    ElMessage({
      message: "打标签成功",
      type: 'success',
    })
  }).catch((err: any) => {
    console.error(err, 'err')
    ElMessage({
      message: "打标签失败",
      type: 'error',
    })
  })
}

const transferData = ref<Option[]>()
const transferDataValue = ref([])

//获取标签列表
const tagData = ref([])
const getTags = (lidarname: string) => {
  try {
    findAll('http://loggertrash/api/logger/models/tags', {}).then((res: any) => {
      gostore.reset()
      gostore.sync(res.data)
      const datavalue = gostore.findAll('tags')
      tagData.value = datavalue
      transferData.value = datavalue.map((item: any) => {
        return {
          key: item.id,
          label: item.name,
          data: item
        }
      })
    }).catch((err: any) => {
      console.error(err, 'err')
    })
  } catch (error) {
    console.error(error)
  }
}

onMounted(()=>{
  getTags()
})

</script>

<template>
  <div id="toolBar">
    <div class="view-btns" v-show="cameraDevices.length>0">
      <!-- <div>摄像头：</div> -->
      <div class="camreas" v-for="camera in cameraDevices" :key="camera">
        <el-button class="camera-btn" :class="{ active: dataSet.currentCamera === camera }" size="small" @click="setCamera(camera)">
          {{ camera }}
        </el-button>
      </div>
    </div>
    <div class="view-btns">
      <!-- <div style="margin-right: 10px;">视角：</div> -->
      <el-button circle @click="viewChange('xy')">XY</el-button>
      <el-button circle @click="viewChange('xz')">XZ</el-button>
      <el-button circle @click="viewChange('yz')">YZ</el-button>
    </div>
    <div class="view-btns">
      <!-- <div style="margin-right: 10px;">点云大小：</div> -->
      <el-input-number size="small" v-model="num" :step="0.01" :min="0.01" :max="10" @change="handleChange" />
    </div>
    <div class="view-btns">
      <div class="camreas" v-for="camera in cameraDevices" :key="camera">
        <el-button size="small" class="camera-btn" @click="addTaskTags" >添加作业标签
        </el-button>
      </div>
    </div>
    <div class="tags">
      <tagConfigs :tagData="tagDataProp" @selectTag="handleSelectTag"/>
    </div>
    <el-dialog
      v-model="dialogVisible"
      title="添加作业标签"
      width="680"
      :before-close="handleClose"
    >
      <el-transfer
        class="tags-transfer"
        v-model="transferDataValue"
        :titles="['全部标签', '作业标签']"
        filter-placeholder="搜索标签名称"
        :data="transferData"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmAddTags">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>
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
      // margin-right: 6px;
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