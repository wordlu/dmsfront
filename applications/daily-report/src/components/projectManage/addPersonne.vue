<template>
  <div id="addPersonne">
    <el-dialog
      title="人员录入"
      :visible.sync="addPersonneProps.dialogVisible"
      width="30%"
      v-dialogDrag
      :before-close="handleClose">
      <span>

      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="addPersonneProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="addPersonneProps.dialogVisible = false">录 入</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    addPersonneProps:{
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
          this.addPersonneProps.dialogVisible = false
        })
        .catch(_ => {});
    }
  }
}
</script>

<style>

</style>