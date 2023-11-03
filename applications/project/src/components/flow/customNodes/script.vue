<script setup>
import { ref } from 'vue'
import { Handle, Position } from '@vue-flow/core'

const props = defineProps({
  data: {
    type: Object,
    required: true
  },
  sourcePosition:{
    type: String,
    required: true
  },
})

const isPoint = ref(
  props.data.point?true:false
)

const info = ref(props.data)
console.log(info.value,'info')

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

<template>
  <div class="flow-icon-script">
    
  </div>
  <div>
    {{ sourcePosition }}
  </div>
  <!-- 判断是否有 Point 字段来区别新旧数据 -->
  <Handle id="Left" :type="data.position_left" v-if="data.position_left && !isPoint" :position="Position.Left" />
  
  <Handle id="Right" :type="data.position_right" v-if="data.position_right && !isPoint" :position="Position.Right" />

  <Handle 
    v-if="isPoint"
    v-for="(item,index) in info.point"
    :key="index"
    :id="`${item.param_field}.${item.left?item['left']:item['right']}`"
    :type="item.left?item['left']:item['right']"
    :style="setHandleStyle(item,info.point)"
    :position="item.left?enums['left']:enums['right']"
    ></Handle>
</template>
