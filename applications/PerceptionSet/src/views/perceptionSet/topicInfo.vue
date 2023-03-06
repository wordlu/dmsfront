<template>
  <div id="tripTopiceInfo">
    <el-dialog
      title="文件内容主题"
      :visible.sync="topicInfoProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <el-table
          :data="topicInfoProps.row.topic_info"
          border
          :header-cell-style="getRowClass"
          style="width: 100%">
          <el-table-column
            prop="id"
            align="center"
            label="内容ID">
          </el-table-column>
          <el-table-column
            prop="topic"
            align="center"
            label="内容名称">
          </el-table-column>
          <el-table-column
            prop="frames"
            align="center"
            :label="topicInfoProps.datauri.indexOf('.csv') == -1?'帧数':'行数'">
          </el-table-column>
        </el-table>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="topicInfoProps.dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    topicInfoProps:{
      type:Object
    }
  },
  methods:{
    handleClose(){
      this.topicInfoProps.dialogVisible = false
    },
    getRowClass({ rowIndex }) {
      return "background:#b3aeae;color:#1a1919 ";
    }
  }
}
</script>

<style>

</style>