<template>
  <div id="trainingParameterRegistry">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{this.$t("route.trainingParameterRegistry")}}</span>
      </div>
      <div class="content">
        <!-- yarm 文件选择 -->
        <el-radio-group v-model="tabPosition.param" style="margin-bottom: 30px;" size="small">
          <el-radio-button style="margin-top:5px" v-for="(item,index) in yarmList" :label="item.param" :key="index" @click.native="setTabPosition($event,item)"><b>{{item.param}}</b></el-radio-button>
        </el-radio-group>
        <!-- 调参内容显示 -->
        <div>
          <!-- 接口中adjustable 跟这里有什么关系 -->
          <el-checkbox v-model="checked">{{$t('Perception_training.Only_display_the_contents_of_adjustable_parameters')}}</el-checkbox>
        </div>
        <!-- yarm 树 -->
        <div class="yarmTree">
          <!-- <yarmTreeVue :yarmTreeVueProps="yarmTreeVueProps"  /> -->
          <yarmTreeVue :yarmTreeVueProps="yarmTreeVueProps" v-if="yarmTreeVueProps" />
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import yarmTreeVue from '@/components/perceptionTraining/yarmTree.vue'

import {
  training_params , training_params_arg
} from '@/api/perception_training'
export default {
  components:{
    yarmTreeVue
  },
  data(){
    return{
      tabPosition:{
        param:null
      },
      checked: true,
      yarmList:[],
      yarmTreeVueProps:1
    }
  },
  watch:{
    checked(newV){
      this.getYarmTree(this.tabPosition);
    }
  },
  created(){
    this.$nextTick(()=>{
      training_params().then(res=>{
        this.yarmList = res;
        this.tabPosition = JSON.parse(JSON.stringify(res[0]));
        this.getYarmTree(this.tabPosition);
      })
    })
  },
  methods:{
    getYarmTree(params){
      let param ={
        id:params.id,
        adjustable:this.checked?true:''
      }
      training_params_arg(param).then(res=>{
        if (res) {
          this.yarmTreeVueProps = res
        }

      })
    },
    setTabPosition(e,row){
      e.preventDefault();
      this.tabPosition = row
      this.getYarmTree(row)
    }
  }
}
</script>

<style lang="scss">
#trainingParameterRegistry{
  box-sizing: border-box;
  height: calc(100vh - 90px);
  padding: 7px;
  .el-card{
    height: 100%;
    .el-card__body{
      height: calc(100% - 56px);
      overflow: auto;
      .content{
        height: 100%;
        .yarmTree{
          height: calc(100% - 75px);
        }
      }
    }
  }
}
</style>
