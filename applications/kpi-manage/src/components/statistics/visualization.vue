<template>
  <div class="visalization">
    <iframe v-if="datasetPrefix" :src="`/pointcloud/visualization?dataset=datasets${datasetPrefix}&app_name=kpi&kpi=${runid}`" frameborder="0" style="width: 100%;height: 100%;"></iframe>
  </div>
</template>

<script>
export default {
  // props:{
  //   runid:{
  //     type:String
  //   },
  //   sceneInfo:{
  //     type:Object
  //   }
  // },
  data(){
    return{
      // iframeUrl:'/bevfront/visualization'
      iframeUrl:'/pointcloud/visualization',
    }
  },
  created(){
    // this.iframeUrl += `?dataset=datasets${datasetPrefix}&app_name=kpi&client_name=${window.server.client_name}&kpi=${this.runid}`
  }
}
</script>
<script setup>
import { useRoute } from 'vue-router'
import { ref, getCurrentInstance, defineProps, onMounted} from 'vue'
const { query, params } = useRoute()
const { proxy } = getCurrentInstance()
const datasetPrefix = ref('')
const props = defineProps({
  sceneInfo: {
    type: Object,
    required: true
  },
  runid:{
    type:String
  },
})

const getDatasetPrefix = async () => {
  proxy.$api['findItem']('datasets', props.sceneInfo?.dut_dataset).then(res=>{
    datasetPrefix.value = res.attributes.prefix
  })
}

onMounted(() => {
  getDatasetPrefix()
})

</script>

<style>
.visalization{
  height: calc(100vh - 430px);
}
</style>