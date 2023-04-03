<template>
  <div id="importCSV">
    <el-dialog
      title="导出CSV"
      :visible.sync="ImportCSVPorps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <div>
        <div class="fileRadioItem">
          <el-radio v-model="radio" label="1">默认地址：</el-radio>
          <!-- <el-input size="mini" v-model="input" :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'"></el-input> -->
          {{default_path}}
        </div>

        <div class="fileRadioItem">
          <el-radio v-model="radio" label="2">目标目录地址：</el-radio>
          <el-input size="mini" v-model="export_path" :disabled="radio == '1'?true:false" :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'"></el-input>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="ImportCSVPorps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="ImportCSV">提 交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getFIledefPath , exportCSV } from '@/api/scenario'
export default {
  props:{
    ImportCSVPorps:{
      type:Object
    }
  },
  data(){
    return{
      radio: '1',
      export_path:'',
      default_path:''
    }
  },
  created(){
    getFIledefPath({id:this.ImportCSVPorps.group_id,type:'csv'}).then(res=>{
      console.log(res)
      this.default_path = res.results
    }).catch(err=>{
      console.log(err)
    })
  },
  methods: {
    ImportCSV(){
      exportCSV({
        group_id:this.ImportCSVPorps.group_id,
        export_path:this.radio=='1'?this.default_path:this.export_path,
        scene_ids:this.ImportCSVPorps.scene_ids
      }).then(res=>{
        this.ImportCSVPorps.dialogVisible = false
        this.$message({
          message:this.$store.getters.language === 'zh'?'导出成功。':'Export successfully.' ,
          type: 'success'
        });
      }).catch(err=>{
        this.$message({
          message: '导出失败',
          type: 'success'
        });
      })
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
#importCSV{
  .fileRadioItem{
    display: flex;
    padding: 5px;
    align-items: center;
    .el-radio{
      margin: 0;
      width: 130px;
    }
  }
}

</style>
