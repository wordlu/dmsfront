<template>
  <div>
    <div class="flow-icon-input">
      <el-tooltip :content="data.text" effect="customized">
        <svg-icon icon-class="flowInput" class="flowInput" style="width:44px;height:44px"/>
      </el-tooltip>
    </div>
    <Handle id="Right" :type="data.position_right" :position="Position.Right" />
  </div>
</template>

<script setup>
import { Handle, Position } from '@vue-flow/core'
const props = defineProps({
  data: {
    type: Object,
    required: true
  },
})
</script>
