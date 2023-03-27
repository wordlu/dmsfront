<!--
 * @Author: your name
 * @Date: 2021-09-23 09:16:46
 * @LastEditTime: 2021-11-09 15:04:29
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\sceneLabeling\components\openDialog.vue
-->
<template>
  <div class="labeling_dialog">
    <el-dialog
      :title="$store.getters.language === 'zh'?'场景信息选定':'Scene information selection'"
      v-dialogDrag
      :visible.sync="dialogInfo.dialogVisible"
      :before-close="handleClose"
      width="20%">
      <span>
        <label style="font-size:13px;margin-right:10px">{{$store.getters.language === 'zh'?'物体ID':'object ID'}}:</label>
        <el-autocomplete
          class="inline-input"
          v-model="input"
          size="mini"
          :fetch-suggestions="querySearch"
          :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'"
          @select="handleSelect"
        ></el-autocomplete>
        <div v-if="isShowObjArr" style="font-size:12px;color:#5e6d82;margin-top:10px;line-height:20px">
          <span style="color:red">* </span>{{$store.getters.language === 'zh'?'相关物体ID':'Correlative object ID'}}：<span>{{ObjArr}}</span>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="isFalse">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="isTrue">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mark_scene_add , mark_scene_obj } from '@/api/scenario'
export default {
  props:{
    dialogInfo:Object,
    videoTime:Number
  },
  data(){
    return{
      input:'',
      ObjArr:[],
      isShowObjArr:false
    }
  },
  methods:{
    handleClose(){
      console.log('禁止关闭！')
      this.dialogInfo.dialogVisible = false
    },
    isTrue(){
      if(this.input != '' || this.input.length == 0 || this.input.split(" ").join("").length == 0){
        console.log(this.dialogInfo,'this.dialogInfo')
        let options = {
          trip_id:this.dialogInfo.trip_id,
          file_name:this.dialogInfo.file_name,
          trigger_time:this.dialogInfo.videoTime
        }
        mark_scene_obj(options).then(res=>{
          let isTrue = false
          console.log(res,'res')
          res.message.forEach(item => {
            if(item == this.input){
              isTrue = true
            }
          });
          if(isTrue){
            this.$emit('setObjId',this.input)
            this.dialogInfo.restaurants.push({"value":`${this.input}`})
            this.dialogInfo.dialogVisible = false
            this.isShowObjArr = false
          }else{
            this.ObjArr = res.message
            this.$message({
              message: this.$store.getters.language === 'zh'?'当前触发时间点，未找到相应物体ID':'The current trigger time point, the corresponding object ID is not found',
              type: 'warning'
            });
            this.isShowObjArr = true
          }
        }).catch(err=>{
          this.$message({
            message: err,
            type: 'warning'
          });
        })
      }
    },
    isFalse(){
      this.$emit('setObjId',false)
      this.dialogInfo.dialogVisible = false
    },
    querySearch(queryString, cb) {
      var restaurants = this.dialogInfo.restaurants;
      var results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants;
      cb(results);
    },
    createFilter(queryString) {
      return (restaurant) => {
        return (restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
      };
    },
    handleSelect(item) {
      console.log(item);
    }
  }
}
</script>

<style>

</style>
