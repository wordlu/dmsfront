

<template>
  <div>
    <div class="flow-icon-output">
      <el-tooltip :content="data.text" effect="customized">
        <svg-icon icon-class="flowInput" class="flowInput" style="width:44px;height:44px"/>
      </el-tooltip>
    </div>
    <Handle id="Left" :type="data.position_left" :position="Position.Left" />
  </div>
</template>

<script setup>
import { Handle, Position } from '@vue-flow/core'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

</script>
