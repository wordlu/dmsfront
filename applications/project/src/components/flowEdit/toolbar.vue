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
      res.data[i].title = res.data[i].name
      outputData.value.push(res.data[i])
    }
  })
}

const inputData = ref({
  name:'input',
  title:'输入'
})

const outputData = ref([])

const searchNodes = () =>{
  console.log(search.value,scripts.value,'搜索')
}

const isHidden = (title) =>{
  if(!search.value){
    return true
  }else{
    return title.includes(search.value)
  }
  
}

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
        :placeholder="$t(`common['搜索节点']`)"
        :suffix-icon="Search"
        @change="searchNodes"
      />
    </div>
    <div class="demo-collapse">
      <el-collapse v-model="activeNames" @change="handleChange">
        <el-collapse-item :title="$t(`common['输入']`)" name="1">
          <nodeBox :type="'input'" :text="inputData.title" :data="inputData" v-if="isHidden(inputData.title)" />
        </el-collapse-item>
        <el-collapse-item :title="$t(`common['输出']`)" name="2">  
          <span v-for="(item,index) in outputData" :key="index">
            <nodeBox :type="'output'" :text="item.name" :data="item" v-if="isHidden(item.name)" />
          </span>
          
          <!-- <nodeBox :type="'output'" :text="'KPI'" />
          <nodeBox :type="'output'" :text="'Scene'" /> -->
        </el-collapse-item>
        <el-collapse-item :title="$t(`common['算法']`)" name="3">
          <span v-for="(item,index) in scripts" :key="index">
            <nodeBox :type="'task'" :text="item.title" :data="item" v-if="isHidden(item.title)" />
          </span>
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