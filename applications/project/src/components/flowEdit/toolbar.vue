<script setup>
import { ref , getCurrentInstance } from 'vue'
import { Search } from '@element-plus/icons-vue'
import nodeBox from './nodes/index.vue'
import jsCookie from 'js-cookie';
const { proxy } = getCurrentInstance()
const search = ref('')
const scripts = ref()
const activeNames = ref(['1','2','3'])
const handleChange = (val) => {
  console.log(val)
}

const getScript = () =>{
  proxy.$api['findAll']('scripts', { sort:'-created' , "filter[created][min]":'2000-01-01 00:00:00' , project: jsCookie.get('projectId')}).then(res=>{
    scripts.value = res.data
  })
}

const getApplications = () =>{
  proxy.$api['findAll']('applications', { project: jsCookie.get('projectId') }).then(res=>{
    for(let i=0;i<res.data.length;i++){
      outputData.value.push(res.data[i])
    }
  })
}

const inputData = ref({
  name:'input',
  title:'输入'
})

const outputData = ref([])

getScript()
getApplications()
</script>
<template>
  <div id="flowEdit-toolbar">
    <div class="search">
      <el-input
        v-model="search"
        class="w-50 m-2"
        size="small"
        placeholder="Search nodes"
        :suffix-icon="Search"
      />
    </div>
    <div class="demo-collapse">
      <el-collapse v-model="activeNames" @change="handleChange">
        <el-collapse-item title="输入" name="1">
          <nodeBox :type="'input'" :text="'input'" :data="inputData" />
        </el-collapse-item>
        <el-collapse-item title="输出" name="2">  
          <nodeBox v-for="(item,index) in outputData" :key="index" :type="'output'" :text="item.name" :data="item" />
          <!-- <nodeBox :type="'output'" :text="'KPI'" />
          <nodeBox :type="'output'" :text="'Scene'" /> -->
        </el-collapse-item>
        <el-collapse-item title="算法" name="3">
          <nodeBox v-for="(item,index) in scripts" :key="index" :type="'task'" :text="item.title" :data="item" />
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<style lang="scss">
  #flowEdit-toolbar{
    width: 250px;
    height: 100%;
    overflow: hidden;
    text-transform: uppercase;
    position: relative;
    // background: #ffffff;
    border-right:1px solid #d8d8da;
    display: flex;
    flex-direction: column;
    .demo-collapse{
      flex: 1;
      overflow: auto;
    }
    .el-collapse-item__header{
      padding-left: 15px;
      height: 37px;
      border-bottom: 1px solid #edf1f5;
      background: #fafafa;
    }
    .el-collapse-item__content{
      display: flex;
      flex-wrap: wrap;
    }
    .search{
      padding: 15px;
      border-top: 1px solid #edf1f5;
    }
  }
</style>