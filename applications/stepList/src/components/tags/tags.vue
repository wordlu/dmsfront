<template>
  <div class="tags">
    <el-tooltip class="item" v-for="(item,index) in icons" :key="index" effect="dark" :content="item.name" placement="top">
      <span :class="`icon-item ${item.show?'icon-item-show':''}`" :style="{'background':item.color}">
        <span class="icon-item-Clearday" @click="clickTag(item,index)" >
          <!-- <svg-icon
            icon-class="scriptListClear_day" 
            class="scriptListClear_day" 
            style="width:20px;height:20px"/> -->
            <img :src="'/'+item.pattern" alt="" style="width:32px;height:32px">
        </span>
        <div class="clearTag" v-if="item.show  && hasClear" @click="clearTag(index,item)">
          <svg-icon icon-class="scriptListClear" class="scriptListClear" style="width:16px;height:16px"/>
        </div>
      </span>
    </el-tooltip>
  </div>
</template>

<script>
import $ from 'jquery'

export default {
  props:{
    icons:Array,
    hasClear:Boolean

  },
  mounted(){
    
  },
  methods:{
    clickTag(row,index){
      if(this.hasClear) {
        if(row.show){
          this.$set(row,'show',false)
        }else{
          this.$set(row,'show',true)
          this.hideClearTag(index)
        }
      }
    },
    hideClearTag(idx){
      this.icons.forEach((item,index) => {
        if(index !== idx){
          this.$set(item,'show',false)
        }
      });
    },
    clearTag(index,item){
      this.icons.splice(index,1)
      this.$emit('clearTag',item)
    }
  }
}
</script>

<style lang="scss">
.tags{
  display: flex;
  justify-content: center;
  align-items: center;
  .icon-item{
    // border-radius: 8px;
    // display: flex;
    // justify-content: center;
    // align-items: center;
    // margin-left: 4px;
    // cursor:pointer;
    // height: 32px;
    border-radius: 8px;
    justify-content: center;
    margin-left: 4px;
    cursor: pointer;
    margin-bottom: 1.5px;
    .icon-item-Clearday{
      // padding: 6px;
      display: flex;
      align-items: center;
      height: 32px;
    }
    .clearTag{
      width: 24px;
      position: relative;
      .scriptListClear{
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