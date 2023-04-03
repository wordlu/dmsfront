<template>
  <div id="labelContent">
    <el-dialog
      :title="$t('aware.Please_select_label_content')"
      :visible.sync="labelContentProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <!-- {{labelContentProps.label_content_list}} -->
        <el-checkbox-group v-model="checkList" @change="getcheckList">
          <div style="margin-bottom:5px" v-for="(item,index) in labelContentProps.label_content_list" :key="index" >
            <el-checkbox :label="item.id">{{$store.getters.language === 'zh'?item.name:item.code_name}}</el-checkbox>
          </div>
        </el-checkbox-group>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="labelContentProps.dialogVisible = false">{{this.$t('table.cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="savetags">{{this.$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    labelContentProps:{
      type:Object
    }
  },
  data() {
    return {
      checkList: []
    };
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    if(this.labelContentProps.label_content_ids){
      this.checkList = this.labelContentProps.label_content_ids
    }
  },
  methods: {
    handleClose(done) {
      this.$confirm(this.$t('aware.close'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    getcheckList(){

    },
    savetags(){
      this.$emit('setlabel',this.checkList)
      this.labelContentProps.dialogVisible = false
    }
  }
}
</script>

<style>

</style>
