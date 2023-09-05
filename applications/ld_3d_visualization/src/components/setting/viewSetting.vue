<template>
  <div id="viewSetting">
    <el-collapse v-model="activeName" accordion>
      <el-collapse-item v-for="(val,key,index) in settings" :key="index" :title="val.label" :name="index">
        <div class="attr-item" v-for="(attrVal,attrKey,attrIndex) in val.attr" :key="attrIndex">
          <label class="label_attr">{{ attrKey }}:</label>
          <span v-if="attrVal.type == 'Checkbox'">
            <el-checkbox-group v-model="attrVal.checks" v-if="typeof attrVal.value !== 'boolean'">
              <el-checkbox v-for="(item,idx) in attrVal.value" :key="idx" :label="item"></el-checkbox>
            </el-checkbox-group>
            <el-checkbox v-model="attrVal.value" v-else></el-checkbox>
          </span>
          <el-color-picker v-model="attrVal.value" size="mini" v-if="attrVal.type == 'ColorPicker'"></el-color-picker>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>

export default {
  computed:{
    view_setting:{
      get() {
        return this.$store.getters.view_setting
      },
      set(val) {
        this.$store.commit('setting/SET_VIEW_SETTING', val);
      }
    },
    arrt_setting:{
      get() {
        return this.$store.getters.arrt_setting
      },
      set(val) {
        this.$store.commit('setting/SET_DATA_SETTING', val);
      }
    },
    obj_attr_active() {
      return this.$store.getters.obj_attr_active
    }
  },
  created(){
    if(this.obj_attr_active.type == 'attr'){
      this.settings = this.arrt_setting
    }else{
      this.settings = this.view_setting
    }
  },
  data(){
    return{
      activeName: '1',
      settings:null
    }
  }
}
</script>

<style lang="scss">
#viewSetting{
  padding: 5px;
  height: 100%;
  .el-collapse{
    --el-collapse-header-height:30px;
    background: #08080A!important;
    height: 100%;
    overflow: auto;
    .el-collapse-item__header{
      background: #08080A!important;
      color: aliceblue;
      font-size: 12px!important;
    }
    .el-collapse-item__content{
      color: aliceblue;
      background: #08080A!important;
      .attr-item{
        display: flex;
        align-items: center;
        .label_attr{
          height: 100%;
          padding:3px 10px 3px 0;
          // width: 40px;
          text-align: right;
        }
      }
    }
  }
}
</style>