<script setup>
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

</script>

<template>
  <div class="flow-icon-script">
    
  </div>
  <div>
    {{ sourcePosition }}
  </div>
  <Handle id="Left" :type="data.position_left" v-if="data.position_left" :position="Position.Left" />
  
  <Handle id="Right" :type="data.position_right" v-if="data.position_right" :position="Position.Right" />
</template>
