<script setup>
import { Handle , Position , computed } from '@vue-flow/core'
import { ref } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  },
})

const info = ref(props.data)

const enums = ref({
  left:Position.Left,
  right:Position.Right
})

// 设置点样式
function setHandleStyle(item,points){
  let type;
  if(item.left){
    type = 'left'
  }else if(item.right){
    type = 'right'
  }
  // 获取度数
  const degree = setDegree(item,points,type)
  // 计算圆周 x y
  const x = 36 + Math.cos(Math.PI * 2 / 360 * degree) * 36 - 5;
  const y = 36 + Math.sin(Math.PI * 2 / 360 * degree) * 36;

  return { filter: 'invert(100%)',background:type == 'left'?'red':'green' , top: y +'px' , left: x +'px' , width:'10px' ,height:'10px' }
} 

function setDegree(item,points,type){
  // 指定点最大渲染半径
  const range = 180;
  let arr = points.filter((item)=>{
    return item[type]
  });
  // 获取len and idx
  const len = arr.length;
  const idx = setIdx(arr,item);
  // script = 比例 * 索引
  let script = (range / ( len+1 )) * (idx +1)
  
  return changeDegree( type == 'left'? script + range : script) 
}

// 获取当前pint索引
function setIdx(arr,item){
  for(let i=0;i<arr.length;i++){
    if(arr[i].param_field == item.param_field){
      return i;
    }
  }
}

// 0° 正右方，坐标转换至12刻钟
function changeDegree(degree){
  return degree - 90
}

</script>
<style>
.el-popper{
  font-size: 18px!important;
}
</style>

<template>
  <div class="flow-icon-script"></div>
  <div></div>
  <el-tooltip
  v-for="(item,index) in info.point"
  :key="index"
  class="item HandleItem" effect="dark" :content="item.param_field" :placement="item.left?'left':'right'">
    <Handle 
    :id="`${item.param_field}.${item.left?item['left']:item['right']}`"
    :type="item.left?item['left']:item['right']"
    :style="setHandleStyle(item,info.point)"
    :position="item.left?enums['left']:enums['right']"
    />
  </el-tooltip>
</template>


