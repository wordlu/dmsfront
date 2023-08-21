<template>
  <div class="tags">
    <el-tooltip class="item" v-for="(item,index) in selIcons" :key="index" effect="dark" :content="item.name" placement="top">
      <span :class="`icon-item ${item.show?'icon-item-show':''}`" :style="{'background':item.color}">
        <span class="icon-item-Clearday" @click="clickTag(item,index)" >
          <img v-if="item.sub != 'custom'" :src="'/'+item.pattern" alt="" style="width:32px;height:32px">
          <span v-if="item.sub == 'custom'" class="icon-item-Clearday-custom">
            {{ item.name }}
          </span>
        </span>
        <div class="clearTag" v-if="item.show" @click="clearTag(item.name)">
          <svg-icon icon-class="dataSetListClear" class="dataSetListClear" style="width:16px;height:16px"/>
        </div>
      </span>
    </el-tooltip>
  </div>
</template>

<script>
import { ref, watch } from 'vue'

export default {
  props: {
    icons: Array
  },
  data() {
    return {
      selIcons: []
    }
  },
  watch: {
    icons: {
      handler(newVal) {
        this.selIcons = JSON.parse(JSON.stringify(newVal))
      },
      deep: true
    }
  },
  methods: {
    clickTag(row){
      row.show = !row.show
    },
    clearTag(name) {
      this.$emit('clear-tag', name)
    }
  }
}
</script>

<style lang="scss">
.tags{
  display: flex;
  flex-wrap: wrap;
  .icon-item{
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 4px;
    cursor:pointer;
    height: 32px;
    margin-top: 4px;
    .icon-item-Clearday{
      height: 32px;
      display: flex;
      padding-left: 3px;
      padding-right: 3px;
      align-items: center;
    }
    .clearTag{
      width: 24px;
      position: relative;
      .dataSetListClear{
        position: absolute;
        right: 6px;
        top: 50%;
        margin-top: -8px;
      }
    }
  }
  .icon-item-show{
    border-radius: 8px 24px 24px 8px;
  }
}
</style>