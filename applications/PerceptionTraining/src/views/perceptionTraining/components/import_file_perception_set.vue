<template>
  <div id="import_file_perception_set_data">
    <el-dialog
      :title="$t('KPI_management.Import_file_perception_set')"
      :visible.sync="import_file_perception_set_data.dialogVisible"
      width="40%"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      {{$store.getters.language === 'zh'?' 感知集合名称：':'Perception set name：'}}

      <el-select v-model="params_data.value">
        <el-option
              v-for="item in tagging"
              :key="item.id"
              :label="$store.getters.language == 'zh'?item.name:item.type"
              :value="item.id">
            </el-option>
      </el-select><br/>
      <el-radio class="mt5" v-model="params_data.radio" label="1">{{this.$store.getters.language === 'zh'?'仅已选中感知场景':'Only the awareness scenario is selected'}}</el-radio><br/>
      <el-radio class="mt5" v-model="params_data.radio" label="2">{{this.$store.getters.language === 'zh'?'全部筛选后的感知场景':'All filtered perceptual set'}}</el-radio><br/>

      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="handle_export_to_perception_set()">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
// import { key_indicators , verify_file_path } from '@/api/kpi'
import {simple_perception_set ,export_to_perception_set} from '@/api/kpi_perception.js' //kpi感知
import { emit } from 'process';
export default {
  props:{
    import_file_perception_set_data:{
      type:Object
    },
    expands_sub_tasks_file:{
      type:Object
    },
    currentRow:{
      type:Object
    },
  },
  data(){
    return{
      params_data:{
        value:'',
        radio:'1'
      },
      //  后端zhuxuanyu没有中文 暂时没用 tagging
      tagging:[
        {
          name:'测试集',
          type:'test'
        },
        {
          name:'训练集',
          type:'train'
        }
      ],
      // tabPosition:'alls',
      ulWidth:0,
      // isShow:false
    }
  },
  watch:{
    import_file_perception_set_data(newV,oldV){
      console.log(newV,oldV);
    }
  },
  created(){
    // alert(1)
    simple_perception_set().then(res=>{
      console.log(res.results,'shuju ');


      res.results.forEach(function(item) {
        if (item.purpose =="train") {
          item.name = item.set_name+'-训练集'
          item.type =  item.set_name+'-'+item.purpose
        }else if(item.purpose =="test"){
          item.name = item.set_name+'-测试集'
          item.type =  item.set_name+'-'+item.purpose
        }

      });
      this.tagging = res.results
      if ( res.results.length) {
        this.params_data.value = res.results[0].id
      }

      console.log( this.tagging,'tagging data');
    })

  },
  mounted(){

    this.$nextTick(()=>{

    })
  },
  methods: {

    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    // 文件注册感知集合
    handle_export_to_perception_set(){
      let perception_scene_idsList =[]
      if (!this.params_data.value) {
        alert('请选择集合')
        return
      }

      if (this.params_data.radio=='2') {//全部筛选后的感知集合
        this.expands_sub_tasks_file.forEach(item => {
          perception_scene_idsList.push(item.perception_scene_id)
        });
        console.log(this.expands_sub_tasks_file,'传进来的文件列表');
      }else if (this.params_data.radio=='1') {//仅已选中感知场景

          perception_scene_idsList[0] = this.currentRow.perception_scene_id

        console.log(this.expands_sub_tasks_file,'传进来的文件列表');
      }

      let params={
        perception_set_id:this.params_data.value,
        perception_scene_ids:perception_scene_idsList
      }

      export_to_perception_set(params)
        .then(res => {
          // console.log(res);
          this.$message({
            message: (this.$store.getters.language === 'zh') ? '操作成功' : 'Operation succeeded',
            type: 'success'
          });

          this.$emit('close_i')
        }).catch(err=>{
          this.$message({
            message: (this.$store.getters.language === 'zh') ? err.error_message_cn :  err.error_message,
            type: 'error'
          });
        })
    }
  }
}
</script>

<style lang="scss">
.mt5{
  padding-top:10px;
}
</style>
