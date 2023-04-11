<template>
  <div>
    <el-dialog
      :title="HILSetPageProps.row.name+' 设备设置'"
      :visible.sync="HILSetPageProps.dialogVisible"
      width="60%"
      v-dialogDrag
      :before-close="handleClose">
      <span>

      </span>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="HILSetPageProps.dialogVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    HILSetPageProps:{
      type:Object
    }
  },
  data() {
    return {

    };
  },
  methods: {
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

<style>

</style>
