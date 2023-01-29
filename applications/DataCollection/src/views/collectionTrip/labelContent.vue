<template>
  <div id="labelContent">
    <el-dialog
      :title="$t('new.Please_select_label_content')"
      :visible.sync="labelContentProps.dialogVisible"
      width="30%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-checkbox-group v-model="checkList" @change="getcheckList">
          <div style="margin-bottom:5px" v-for="(item,index) in label_content_ids" :key="index" >
            <el-checkbox :label="item.id">{{lang=='zh'? item.name:item.code_name}}</el-checkbox>
          </div>
        </el-checkbox-group>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="labelContentProps.dialogVisible = false">{{$t('new.Cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="savetags">{{$t('new.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { get_label_content } from '@/api/trip'
export default {
  props:{
    labelContentProps:{
      type:Object
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  data() {
    return {
      checkList: [],
      label_content_ids:[],
      lebel_labels:[]
    };
  },
  created(){
    get_label_content().then(res=>{
      this.label_content_ids = res.results
      if(this.labelContentProps.label_content_ids){
        this.checkList = this.labelContentProps.label_content_ids
      }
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
    getcheckList(e){
      this.lebel_labels = [];
      for(let i=0;i<e.length;i++){
        for(let j=0;j<this.label_content_ids.length;j++){
          if(e[i] == this.label_content_ids[j].id){
            this.lebel_labels.push(this.lang == 'zh'?this.label_content_ids[j].name:this.label_content_ids[j].code_name)
          }
        }
      }
      console.log(this.lebel_labels,'this.lebel_labels')
    },
    savetags(){
      this.$emit('setlabel',this.checkList,this.lebel_labels)
      this.labelContentProps.dialogVisible = false
    }
  }
}
</script>

<style>

</style>