<template>
  <div id="uploadFile">
    <el-dialog
      title="人员信息批量导入"
      :visible.sync="uploadFileProps.dialogVisible"
      width="500px"
      :before-close="handleClose">
      <span class="upload">
        <el-upload
          class="upload-demo"
          drag
          accept=".xlsx"
          :limit="1"
          action="/upload"
          :on-error="upError"
          :on-success="uploadFileSuccess">
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
          <div class="el-upload__tip" slot="tip">只能上传xlsx文件</div>
          </el-upload>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="uploadFileProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="uploadFileProps.dialogVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { func_users_import } from '@/api/dailyReport'
export default {
  props:{
    uploadFileProps:{
      type:Object
    }
  },
  data() {
    return {

    };
  },
  methods: {
    uploadFileSuccess(res){
      func_users_import({
        excel:res.files[0]
      }).then(res=>{
        this.$message({
          message: '录入成功',
          type: 'success'
        });
        this.$emit('reList')
        this.uploadFileProps.dialogVisible = false;
      }).catch((err)=>{
        this.$message({
          message: err,
          type: 'warning'
        });
      })
    },
    handleClose(done) {
      done();
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     done();
      //   })
      //   .catch(_ => {});
    },
    upError(){
      this.$message({
        message: '上传失败，请检查数据类型及确保流畅网络环境',
        type: 'warning'
      });
    }
  }
}
</script>

<style lang="scss">
#uploadFile{
  .upload{
    display: flex;
    justify-content: center;
  }
}
</style>
