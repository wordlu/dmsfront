<script setup>
import { Handle, Position } from '@vue-flow/core'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

</script>

<template>
  <div></div>
  <Handle id="Left" :type="data.left" :position="Position.Left" />

  <Handle id="Right" :type="data.right" :position="Position.Right" />
</template>
