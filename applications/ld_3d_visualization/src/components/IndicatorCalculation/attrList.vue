<template>
  <div id="attrList">
    <div class="attrList-top-bar">
      <b>{{ obj_attr_active.attrName }}</b>
    </div>
    <div class="attrList-content">
      <ul class="attrList-ul" v-if="obj_attr_active.type == 'info'">
        <li v-for="(item,key,index) in obj_attr_active.attrOptions" :key="index" :class="(index%2)===0?'attrList-li attrList-li-even':'attrList-li attrList-li-base'">
          <span v-if="typeof item == 'string' || typeof item == 'number'">
            <b>{{ key }}</b> <b>{{ item }}</b>
          </span>
          <span v-else>
            <b>{{ key }}</b>
            <b>
              <i v-for="(subItem,subKey,subIdx) in item" :key="subIdx">
                {{ subKey }} : {{ subItem }} 
              </i>
            </b>
          </span>
        </li>
      </ul>
      <viewSetting v-if="obj_attr_active.type == 'setting' || obj_attr_active.type == 'attr'"/>
    </div>
  </div>
</template>

<script>
import viewSetting from '../setting/viewSetting.vue';
export default {
  components:{ viewSetting },
  computed:{
    obj_attr_active() {
      return this.$store.getters.obj_attr_active
    }
  }
}
</script>

<style lang="scss">
#attrList{
  width: 100%;
  height: 100%;
  .attrList-top-bar{
    width: 100%;
    height: 25px;
    color: #f47a20;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
  }
  .attrList-content{
    height: calc(100% - 30px);
    font-size: 14px;
    .attrList-ul{
      .attrList-li{
        font-size: 12px;
        padding: 2px 10px;
        color: #c4c1c1;
        display: flex;
        span{
          width: 100%;
          display: flex;
        }
        b{
          width: 50%;
        }
      }
      .attrList-li:hover{
        background: rgba($color: #5ebce7, $alpha: .3);
      }
      .attrList-li-base{
        
      }

      .attrList-li-even{
        background: rgba($color: #5ebce7, $alpha: .5);
      }
    }
  }
}
</style>