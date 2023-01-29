<template>
  <div id="planTopSearch">
    <!-- <el-select v-model="area.value" size="small" placeholder="">
      <el-option
        v-for="item in area.options"
        :key="item.value"
        :label="item.label"
        :value="item.value">
      </el-option>
    </el-select> -->
    <div style="height:30px"></div>

    <el-button class="createdBtn" size="mini" style="margin-left:15px" type="primary" @click="openCreatedModel" round>Created Plan</el-button>
  </div>
</template>

<script>
export default {
  props:{
    porpsCreated_plan:{
      type:Object
    }
  },
  data(){
    return{
      area:{
        options:[],
        value:''
      }
    }
  },
  methods:{
    openCreatedModel(){
      let self = this
      self.porpsCreated_plan.dialogVisible = true
    }
  }
}
</script>

<style lang="scss">
#planTopSearch{
  position: relative;
  .createdBtn{
    position:absolute;
    right: 10px;
    top: 2px;
  }
}
</style>
